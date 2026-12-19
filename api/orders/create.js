const { sendTelegramMessage, sendTelegramMediaGroup, sendTelegramPhoto, sendTelegramDocument } = require('../_lib/telegram');
const { applyPromoToOrderPayload } = require('../_lib/promo-utils');
const { sendOrderConfirmationSms } = require('../_lib/sms');
const { saveOrder, claimOrderForSms, markSmsSent, releaseSmsClaim } = require('../_lib/order-store');
const {
    generateOrderId,
    parseOrderPayload,
    buildInvoiceOrderMessage,
    buildWorldwideOrderMessage,
    extractCustomPreviewItems,
    extractCustomSourceImages,
    buildConstructorMediaBundle,
    extractAdminPreviewItems
} = require('../_lib/order-utils');

let waitUntil = null;
try {
    ({ waitUntil } = require('@vercel/functions'));
} catch (_) {}

function parseRequestBody(req) {
    if (!req || req.body === undefined || req.body === null) return {};
    if (typeof req.body === 'object') return req.body;
    if (typeof req.body !== 'string') return {};

    try {
        return JSON.parse(req.body);
    } catch (_) {
        return {};
    }
}

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withRetry(label, action, options = {}) {
    const attempts = Math.max(1, Number(options.attempts || 3));
    const baseDelayMs = Math.max(0, Number(options.baseDelayMs || 700));
    let lastError = null;

    for (let attempt = 1; attempt <= attempts; attempt += 1) {
        try {
            return await action();
        } catch (error) {
            lastError = error;
            if (attempt >= attempts) break;

            const delayMs = baseDelayMs * attempt;
            console.warn(`[telegram] ${label} failed on attempt ${attempt}/${attempts}. Retrying in ${delayMs}ms...`, error?.message || error);
            await sleep(delayMs);
        }
    }

    throw lastError;
}

function toAbsoluteMediaReference(value, siteOrigin) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    if (/^data:/i.test(raw) || /^https?:\/\//i.test(raw)) return raw;
    if (!siteOrigin) return raw;

    const normalizedPath = raw.replace(/^\.?\/+/, '');
    return `${siteOrigin}/${normalizedPath}`;
}

function normalizeMediaReferences(values, siteOrigin) {
    return (Array.isArray(values) ? values : [])
        .map((value) => toAbsoluteMediaReference(value, siteOrigin))
        .map((value) => String(value || '').trim())
        .filter(Boolean);
}

async function sendOrderNotifications({ order, body, orderId, text, siteOrigin }) {
    const constructorBundle = buildConstructorMediaBundle(order.items);
    const constructorMediaFiles = normalizeMediaReferences(constructorBundle.files, siteOrigin);
    const adminPreviews = extractAdminPreviewItems(order.items);
    const adminMediaFiles = normalizeMediaReferences(
        adminPreviews.map((item) => item.image).filter(Boolean),
        siteOrigin
    );

    if (order.receiptImage) {
        const captionLimit = 1024;
        const isPdf = String(order.receiptImage).startsWith('data:application/pdf');
        const sendMethod = isPdf ? sendTelegramDocument : sendTelegramPhoto;
        const receiptFilename = body.receiptName || null;

        if (text.length <= captionLimit) {
            await withRetry('send receipt with caption', () => sendMethod(order.receiptImage, text, receiptFilename), {
                attempts: 3,
                baseDelayMs: 800
            });
        } else {
            await withRetry(
                'send receipt fallback caption',
                () => sendMethod(order.receiptImage, `🧾 Квитанція до замовлення ${orderId}`, receiptFilename),
                {
                    attempts: 3,
                    baseDelayMs: 800
                }
            );
            await withRetry('send invoice order message', () => sendTelegramMessage(text), {
                attempts: 3,
                baseDelayMs: 800
            });
        }
    } else {
        await withRetry('send invoice order message', () => sendTelegramMessage(text), {
            attempts: 3,
            baseDelayMs: 800
        });
    }

    if (constructorMediaFiles.length) {
        const caption = `🖼 Кастомний макет до замовлення ${orderId}\n${constructorBundle.titleSummary}\n📎 Усі файли без стиснення (${constructorMediaFiles.length} шт.)`.slice(0, 1024);
        try {
            await withRetry('send constructor media', () => sendTelegramMediaGroup(constructorMediaFiles, caption), {
                attempts: 3,
                baseDelayMs: 1200
            });
        } catch (previewError) {
            console.warn('Failed to send constructor media group to Telegram.', previewError);
            const publicLinks = constructorMediaFiles
                .filter((ref) => /^https?:\/\//i.test(String(ref || '').trim()))
                .map((ref, idx) => `${idx + 1}. ${ref}`);
            const fallbackWarning = publicLinks.length
                ? `⚠️ Не вдалося прикріпити файли макету до замовлення ${orderId}, але ось прямі посилання:\n${publicLinks.join('\n')}`
                : `⚠️ Не вдалося надіслати файли макету до замовлення ${orderId}.`;
            try {
                await withRetry(
                    'send constructor media warning',
                    () => sendTelegramMessage(fallbackWarning),
                    {
                        attempts: 2,
                        baseDelayMs: 600
                    }
                );
            } catch (_) {}
        }
    }

    if (adminMediaFiles.length) {
        const firstAdminTitle = adminPreviews[0]?.title || 'Адмін товар';
        const adminCaption = `🖼 Адмін макет до замовлення ${orderId}\n${firstAdminTitle}\n📎 Прев'ю товару з каталогу`;
        try {
            await withRetry('send admin media', () => sendTelegramMediaGroup(adminMediaFiles, adminCaption), {
                attempts: 3,
                baseDelayMs: 1200
            });
        } catch (adminPreviewError) {
            console.warn('Failed to send admin product media group to Telegram.', adminPreviewError);
        }
    }

    // Invoice orders are treated as confirmed immediately once submitted with a receipt;
    // send SMS confirmation only to Ukrainian (+380) numbers.
    if (order.orderType !== 'worldwide') {
        let claimedInStore = false;
        try {
            const saved = await saveOrder({
                orderId,
                phone: order.phone,
                email: order.email,
                status: 'success'
            }).catch(() => null);
            if (saved) {
                const claimed = await claimOrderForSms(orderId).catch(() => null);
                claimedInStore = Boolean(claimed);
            }

            const smsResult = await sendOrderConfirmationSms({
                orderId,
                phone: order.phone,
                orderType: order.orderType
            });
            if (smsResult?.sent && claimedInStore) {
                await markSmsSent(orderId).catch(() => null);
            } else if (!smsResult?.sent && claimedInStore) {
                await releaseSmsClaim(orderId).catch(() => null);
            }
        } catch (smsError) {
            if (claimedInStore) {
                await releaseSmsClaim(orderId).catch(() => null);
            }
            console.warn('Failed to send invoice order confirmation SMS:', smsError?.message || smsError);
        }
    }
}

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        res.status(405).json({ error: 'Method not allowed' });
        return;
    }

    const body = parseRequestBody(req);
    const parsedOrder = parseOrderPayload(body);
    const protocol = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || '';
    const siteOrigin = host ? `${protocol}://${host}` : '';

    if (!Number.isFinite(parsedOrder.total) || parsedOrder.total <= 0) {
        res.status(400).json({ error: 'Order total must be greater than zero.' });
        return;
    }

    if (!parsedOrder.items.length) {
        res.status(400).json({ error: 'Cart is empty.' });
        return;
    }

    if (!parsedOrder.receiptImage) {
        res.status(400).json({ error: 'Будь ласка, оновіть сторінку (Ctrl+F5) та прикріпіть скріншот оплати / Please refresh the page and attach the payment screenshot.' });
        return;
    }

    if (parsedOrder.orderType === 'worldwide') {
        if (!parsedOrder.country || !parsedOrder.stateRegion || !parsedOrder.postalCode || !parsedOrder.city || !parsedOrder.phone || !parsedOrder.name || !parsedOrder.email || !parsedOrder.telegram || !parsedOrder.postOffice || !parsedOrder.residentialAddress) {
            res.status(400).json({ error: 'Будь ласка, оновіть сторінку та заповніть усі обов\'язкові поля доставки WORLDWIDE / Please refresh the page and fill in all required WORLDWIDE shipping fields.' });
            return;
        }
    }

    const promoResult = await applyPromoToOrderPayload(parsedOrder);
    if (!promoResult.ok) {
        res.status(promoResult.status || 400).json({ error: promoResult.error });
        return;
    }
    const order = promoResult.order;

    const orderId = generateOrderId();
    const text = order.orderType === 'worldwide'
        ? buildWorldwideOrderMessage({
            ...order,
            orderId,
            paymentMethod: order.paymentMethod || 'worldwide'
        })
        : buildInvoiceOrderMessage({
            ...order,
            orderId,
            paymentMethod: order.paymentMethod || 'invoice'
        });

    const notificationsPromise = sendOrderNotifications({ order, body, orderId, text, siteOrigin });

    res.status(200).json({
        ok: true,
        orderId
    });

    if (typeof waitUntil === 'function') {
        waitUntil(
            notificationsPromise.catch((error) => {
                console.error('Background Telegram notification failed.', error);
            })
        );
        return;
    }

    try {
        await notificationsPromise;
    } catch (error) {
        console.error('Background Telegram notification failed (no waitUntil).', error);
    }
};
