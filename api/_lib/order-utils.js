const crypto = require('crypto');

const ORDER_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const KYIV_TIMEZONE = 'Europe/Kyiv';

function generateOrderId() {
    let letters = '';
    for (let i = 0; i < 5; i += 1) {
        letters += ORDER_LETTERS[crypto.randomInt(0, ORDER_LETTERS.length)];
    }

    let digits = '';
    for (let i = 0; i < 2; i += 1) {
        digits += String(crypto.randomInt(0, 10));
    }

    return `${letters}${digits}`;
}

function parseOrderItems(items) {
    if (!Array.isArray(items)) return [];
    return items
        .map((item) => ({
            title: String(item?.title || '').trim(),
            category: String(item?.category || '').trim(),
            source: String(item?.source || '').trim().toLowerCase(),
            color: String(item?.color || '').trim(),
            size: String(item?.size || '').trim(),
            price: Number(item?.price || 0),
            quantity: Number(item?.quantity || 0),
            image: String(item?.image || '').trim(),
            telegramPreview: String(item?.telegramPreview || '').trim(),
            customKey: String(item?.customKey || '').trim(),
            zonesDetail: String(item?.zonesDetail || '').trim(),
            sourceImages: Array.isArray(item?.sourceImages)
                ? item.sourceImages.map((value) => String(value || '').trim()).filter(Boolean)
                : []
        }))
        .filter((item) => item.title && Number.isFinite(item.quantity) && item.quantity > 0)
        .map((item) => ({
            ...item,
            quantity: Math.max(1, Math.floor(item.quantity)),
            price: Number.isFinite(item.price) ? item.price : 0
        }));
}

function parseOrderPayload(body) {
    const items = parseOrderItems(body?.items);
    const total = Number(body?.total || 0);
    const itemTotal = Number(body?.itemTotal || 0);
    const shippingPrice = Number(body?.shippingPrice || 0);
    const subtotalUah = Number(body?.subtotalUah || 0);
    const originalTotal = Number(body?.originalTotal || 0);
    const originalItemTotal = Number(body?.originalItemTotal || 0);
    const discountUah = Number(body?.discountUah || 0);
    const discountAmount = Number(body?.discountAmount || 0);
    const discountPercent = Number(body?.discountPercent || 0);

    return {
        name: String(body?.name || '').trim(),
        country: String(body?.country || '').trim(),
        stateRegion: String(body?.stateRegion || '').trim(),
        postalCode: String(body?.postalCode || '').trim(),
        city: String(body?.city || '').trim(),
        shipping: String(body?.shipping || '').trim(),
        telegram: String(body?.telegram || '').trim(),
        phone: String(body?.phone || '').trim(),
        email: String(body?.email || '').trim(),
        postOffice: String(body?.postOffice || '').trim(),
        residentialAddress: String(body?.residentialAddress || '').trim(),
        comment: String(body?.comment || '').trim(),
        receiptImage: String(body?.receiptImage || '').trim(),
        receiptName: String(body?.receiptName || '').trim(),
        items,
        currency: String(body?.currency || '').trim().toUpperCase(),
        itemTotal: Number.isFinite(itemTotal) ? itemTotal : 0,
        shippingPrice: Number.isFinite(shippingPrice) ? shippingPrice : 0,
        total: Number.isFinite(total) ? total : 0,
        subtotalUah: Number.isFinite(subtotalUah) ? subtotalUah : 0,
        originalTotal: Number.isFinite(originalTotal) ? originalTotal : 0,
        originalItemTotal: Number.isFinite(originalItemTotal) ? originalItemTotal : 0,
        discountUah: Number.isFinite(discountUah) ? discountUah : 0,
        discountAmount: Number.isFinite(discountAmount) ? discountAmount : 0,
        discountPercent: Number.isFinite(discountPercent) ? discountPercent : 0,
        promoCode: String(body?.promoCode || '').trim().toUpperCase(),
        paymentMethod: String(body?.paymentMethod || '').trim(),
        orderType: String(body?.orderType || '').trim().toLowerCase()
    };
}

function formatCurrency(value, currency = 'UAH') {
    const amount = Number(value || 0);
    const symbol = String(currency || '').toUpperCase() === 'EUR' ? '\u20AC' : '\u20B4';
    if (!Number.isFinite(amount)) return `0${symbol}`;
    return `${Math.round(amount)}${symbol}`;
}

function mapPaymentMethodLabel(method) {
    const normalized = String(method || '').trim().toLowerCase();
    if (normalized === 'invoice') return '\u041e\u043f\u043b\u0430\u0442\u0430 \u0437\u0430 \u0440\u0435\u043a\u0432\u0456\u0437\u0438\u0442\u0430\u043c\u0438';
    if (normalized === 'wallet') return 'Google Pay / Apple Pay (LiqPay)';
    if (normalized === 'liqpay') return 'LiqPay';
    if (normalized === 'worldwide') return 'WORLDWIDE (\u0437\u0430 \u0440\u0435\u043a\u0432\u0456\u0437\u0438\u0442\u0430\u043c\u0438)';
    if (normalized === 'worldwide_euro') return 'WORLDWIDE (EURO)';
    if (normalized === 'worldwide_swift') return 'WORLDWIDE (SWIFT)';
    if (normalized === 'worldwide_usd') return 'WORLDWIDE (USD)';
    if (normalized === 'worldwide_paypal') return 'WORLDWIDE (PayPal)';
    return method || '\u041d\u0435 \u0432\u043a\u0430\u0437\u0430\u043d\u043e';
}

function formatCreatedItems(items, currency = 'UAH') {
    if (!Array.isArray(items) || !items.length) return '\u2014';

    const maxItems = 18;
    const lines = items.slice(0, maxItems).map((item, index) => {
        const color = String(item?.color || '').trim();
        const title = String(item?.title || '').trim();
        const startsWithColor = color && title.toLowerCase().startsWith(color.toLowerCase());
        const titledWithColor = startsWithColor ? title : `${color ? `${color} ` : ''}${title}`;
        const sizePart = item.size ? ` (${item.size})` : '';
        const qtyPart = item.quantity > 1 ? ` x${item.quantity}` : '';
        const lineTotal = Number(item.price || 0) * Number(item.quantity || 0);
        const detailLine = item.zonesDetail ? `\n   └ Друк: ${item.zonesDetail}` : '';
        return `${index + 1}. ${titledWithColor}${sizePart}${qtyPart} \u2014 ${formatCurrency(lineTotal, currency)}${detailLine}`;
    });

    if (items.length > maxItems) {
        lines.push(`...\u0449\u0435 ${items.length - maxItems} \u043f\u043e\u0437\u0438\u0446\u0456\u0439`);
    }

    return lines.join('\n');
}

function formatKyivTime(timestampValue) {
    const timestamp = Number(timestampValue);
    if (!Number.isFinite(timestamp) || timestamp <= 0) return null;

    const millis = timestamp < 1_000_000_000_000 ? timestamp * 1000 : timestamp;
    const date = new Date(millis);
    if (Number.isNaN(date.getTime())) return null;

    return new Intl.DateTimeFormat('uk-UA', {
        timeZone: KYIV_TIMEZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).format(date);
}

function buildPromoLines(order, currency = 'UAH') {
    if (!order?.promoCode) return [];
    const percent = Number(order.discountPercent || 10);
    const discountUah = Math.max(0, Math.round(Number(order.discountUah || 0)));

    if (String(currency || '').toUpperCase() === 'EUR') {
        const discountEur = Math.max(0, Math.round(Number(order.discountAmount || 0)));
        const finalItemEur = Math.max(0, Math.round(Number(order.itemTotal || 0)));
        const initialEur = Math.max(finalItemEur, Math.round(Number(order.originalItemTotal || 0)) || (finalItemEur + discountEur));
        const initialUah = Math.max(discountUah, Math.round(Number(order.subtotalUah || 0)) || (initialEur * 50));
        const finalUah = Math.max(0, initialUah - discountUah);

        return [
            `🎟️ Застосовано промокод: ${order.promoCode} (-${percent}%)`,
            `🏷️ Початкова ціна товару: ${formatCurrency(initialEur, 'EUR')} (${formatCurrency(initialUah, 'UAH')})`,
            `💸 Знижка за промокодом: -${formatCurrency(discountEur, 'EUR')} (екв. -${formatCurrency(discountUah, 'UAH')})`,
            `✅ Підсумкова ціна товару: ${formatCurrency(finalItemEur, 'EUR')} (${formatCurrency(finalUah, 'UAH')})`
        ];
    }

    const finalUah = Math.max(0, Math.round(Number(order.total || 0)));
    const initialUah = Math.max(finalUah, Math.round(Number(order.originalTotal || order.subtotalUah || 0)) || (finalUah + discountUah));

    return [
        `🎟️ Застосовано промокод: ${order.promoCode} (-${percent}%)`,
        `🏷️ Початкова ціна товару: ${formatCurrency(initialUah, 'UAH')}`,
        `💸 Знижка за промокодом: -${formatCurrency(discountUah, 'UAH')}`,
        `✅ Підсумкова ціна товару: ${formatCurrency(finalUah, 'UAH')}`
    ];
}

function buildCreatedOrderMessage(order) {
    const itemsText = formatCreatedItems(order.items);
    const lines = [
        '🔥 НОВЕ ЗАМОВЛЕННЯ 🔥',
        '',
        `🎟️ Номер: ${order.orderId}`,
        `🧍 ПІБ: ${order.name || 'Не вказано'}`,
        `📱 Телефон: ${order.phone || 'Не вказано'}`,
        `📍 Місто + відділення: ${order.city || 'Не вказано'}`,
        '',
        `🛍️ Товари:\n${itemsText}`,
        ...buildPromoLines(order, 'UAH'),
        `💳 Оплата: ${mapPaymentMethodLabel(order.paymentMethod)}`,
        '🟡 Статус: created',
        `💵 Сума: ${formatCurrency(order.total)}`
    ];

    if (order.telegram) {
        lines.push(`💬 Telegram: ${order.telegram}`);
    }
    if (order.comment) {
        lines.push(`🗒️ Коментар: ${order.comment}`);
    }
    if (order.receiptImage) {
        lines.push('🧾 Квитанція: додано');
    }

    return lines.join('\n');
}

function buildWorldwideOrderMessage(order) {
    const currency = order.currency || 'EUR';
    const itemsText = formatCreatedItems(order.items, currency);
    const lines = [
        `🌍 НОВЕ ЗАМОВЛЕННЯ WORLDWIDE ${order.orderId} 🌍`,
        '',
        `🧍 ПІБ (Latin): ${order.name || 'Не вказано'}`,
        `🌍 Країна: ${order.country || 'Не вказано'}`,
        `🗺 Штат/регіон: ${order.stateRegion || 'Не вказано'}`,
        `📮 Поштовий індекс: ${order.postalCode || 'Не вказано'}`,
        `🏙 Населений пункт: ${order.city || 'Не вказано'}`,
        `📱 Телефон: ${order.phone || 'Не вказано'}`,
        `📧 E-mail: ${order.email || 'Не вказано'}`,
        `💬 Telegram: ${order.telegram || 'Не вказано'}`,
        `🏤 Відділення пошти: ${order.postOffice || 'Не вказано'}`,
        `🏠 Адреса проживання: ${order.residentialAddress || 'Не вказано'}`,
        '',
        `🛍️ Товари:\n${itemsText}`,
        ...buildPromoLines(order, currency),
        `🛒 Ціна за товар: ${formatCurrency(order.itemTotal || (order.total - (order.shippingPrice || 0)), currency)}`,
        `🚚 Ціна за доставку: ${formatCurrency(order.shippingPrice || 0, currency)}`,
        `💰 Сума до сплати: ${formatCurrency(order.total, currency)}`,
        `💳 Оплата: ${mapPaymentMethodLabel(order.paymentMethod)}`
    ];

    if (order.comment) {
        lines.push(`📝 Коментар: ${order.comment}`);
    }

    return lines.join('\n');
}

function buildInvoiceOrderMessage(order) {
    const itemsText = formatCreatedItems(order.items);
    const lines = [
        `🔥 НОВЕ ЗАМОВЛЕННЯ ${order.orderId} 🔥`,
        '',
        `🧍 ПІБ: ${order.name || 'Не вказано'}`,
        `📱 Телефон: ${order.phone || 'Не вказано'}`,
        `📍 Місто + відділення: ${order.city || 'Не вказано'}`,
        '',
        `🛍️ Товари:\n${itemsText}`,
        ...buildPromoLines(order, 'UAH'),
        `💵 Сума: ${formatCurrency(order.total)}`,
        '🏦 Оплата по реквізитам'
    ];

    if (order.telegram) {
        lines.push(`💬 Telegram: ${order.telegram}`);
    }
    if (order.comment) {
        lines.push(`🗒️ Коментар: ${order.comment}`);
    }

    return lines.join('\n');
}

function buildPaidOrderMessage(payload) {
    const paidAt = formatKyivTime(payload?.end_date || payload?.create_date || payload?.transaction_id_date);
    const paymentId = String(payload?.payment_id || '').trim();
    const transactionId = String(payload?.transaction_id || '').trim();

    const lines = [
        '\u2705 \u041e\u041f\u041b\u0410\u0422\u0423 \u041f\u0406\u0414\u0422\u0412\u0415\u0420\u0414\u0416\u0415\u041d\u041e',
        '',
        `\uD83C\uDD94 \u041d\u043e\u043c\u0435\u0440: ${String(payload?.order_id || '').trim() || '\u041d\u0435 \u0432\u043a\u0430\u0437\u0430\u043d\u043e'}`,
        `\uD83D\uDCB0 \u0421\u0443\u043c\u0430: ${formatCurrency(payload?.amount)}`,
        '\uD83D\uDCCC \u0421\u0442\u0430\u0442\u0443\u0441: paid',
        `\uD83D\uDD52 \u0427\u0430\u0441 \u043e\u043f\u043b\u0430\u0442\u0438: ${paidAt || '\u041d\u0435\u043c\u0430\u0454 \u0432 callback'}`,
        `\uD83D\uDD17 Transaction ID: ${transactionId || '\u041d\u0435\u043c\u0430\u0454'}`,
        `\uD83C\uDD94 Payment ID: ${paymentId || '\u041d\u0435\u043c\u0430\u0454'}`,
        `\uD83D\uDD0E Order ID (LiqPay): ${String(payload?.order_id || '').trim() || '\u041d\u0435\u043c\u0430\u0454'}`
    ];

    return lines.join('\n');
}

function isDataBase64Url(value) {
    return /^data:[^;,]+(?:;[^,]*)?;base64,/i.test(String(value || '').trim());
}

function isHttpUrl(value) {
    return /^https?:\/\//i.test(String(value || '').trim());
}

function isMediaReference(value) {
    const normalizedValue = String(value || '').trim();
    if (!normalizedValue) return false;
    return isDataBase64Url(normalizedValue) || isHttpUrl(normalizedValue);
}

function toCompressedAdminPreviewReference(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    if (isDataBase64Url(raw)) return raw;

    const replaceWithThumbPath = (pathValue) => {
        const normalized = String(pathValue || '').replace(/\\/g, '/');
        const [pathOnly, query = ''] = normalized.split('?');
        const trimmedPath = pathOnly.replace(/^\/+/, '');
        const lowerPath = trimmedPath.toLowerCase();

        if (!lowerPath.startsWith('images/')) return '';
        if (lowerPath.startsWith('images/thumbs/')) {
            return query ? `${trimmedPath}?${query}` : trimmedPath;
        }

        const thumbPath = `images/thumbs/${trimmedPath.slice('images/'.length)}`;
        return query ? `${thumbPath}?${query}` : thumbPath;
    };

    if (!isHttpUrl(raw)) {
        return replaceWithThumbPath(raw) || raw;
    }

    try {
        const parsed = new URL(raw);
        const replacedPath = replaceWithThumbPath(parsed.pathname);
        if (!replacedPath) return raw;

        parsed.pathname = `/${replacedPath.replace(/^\/+/, '')}`;
        return parsed.toString();
    } catch (_) {
        return raw;
    }
}

function resolveSafeLimit(limit, fallbackValue = Number.POSITIVE_INFINITY) {
    const resolvedLimit = Number(limit);
    if (!Number.isFinite(resolvedLimit)) return fallbackValue;
    return Math.max(1, Math.floor(resolvedLimit));
}

function isConstructorItem(item) {
    const category = String(item?.category || '').toLowerCase();
    const customKey = String(item?.customKey || '').trim();
    return category.includes('\u043a\u043e\u043d\u0441\u0442\u0440\u0443\u043a\u0442') || Boolean(customKey);
}

function isAdminCatalogItem(item) {
    return String(item?.source || '').trim().toLowerCase() === 'api';
}

function extractCustomPreviewItems(items, limit = Number.POSITIVE_INFINITY) {
    const safeLimit = resolveSafeLimit(limit);
    const previewItems = (Array.isArray(items) ? items : [])
        .filter((item) => isConstructorItem(item))
        .filter((item) => {
            const image = String(item?.telegramPreview || item?.image || '').trim();
            return isMediaReference(image);
        })
        .map((item) => ({
            title: String(item?.title || '\u041a\u0430\u0441\u0442\u043e\u043c\u043d\u0438\u0439 \u0432\u0438\u0440\u0456\u0431').trim() || '\u041a\u0430\u0441\u0442\u043e\u043c\u043d\u0438\u0439 \u0432\u0438\u0440\u0456\u0431',
            image: String(item?.telegramPreview || item?.image || '').trim()
        }));

    return Number.isFinite(safeLimit) ? previewItems.slice(0, safeLimit) : previewItems;
}

function extractCustomSourceImages(items, limit = Number.POSITIVE_INFINITY) {
    const safeLimit = resolveSafeLimit(limit);
    const list = [];

    (Array.isArray(items) ? items : [])
        .filter((item) => isConstructorItem(item))
        .forEach((item) => {
            const sourceImages = Array.isArray(item?.sourceImages) ? item.sourceImages : [];
            sourceImages.forEach((image) => {
                const value = String(image || '').trim();
                if (!value) return;
                if (!isMediaReference(value)) return;
                list.push(value);
            });
        });

    return Number.isFinite(safeLimit) ? list.slice(0, safeLimit) : list;
}

function buildConstructorMediaBundle(items) {
    const customItems = (Array.isArray(items) ? items : []).filter((item) => isConstructorItem(item));
    const files = [];
    const seen = new Set();
    const titles = [];

    customItems.forEach((item, index) => {
        const title = String(item?.title || '\u041a\u0430\u0441\u0442\u043e\u043c\u043d\u0438\u0439 \u0432\u0438\u0440\u0456\u0431').trim() || '\u041a\u0430\u0441\u0442\u043e\u043c\u043d\u0438\u0439 \u0432\u0438\u0440\u0456\u0431';
        const qty = Math.max(1, Number(item?.quantity || 1));
        const qtySuffix = qty > 1 ? ` x${qty}` : '';
        titles.push(customItems.length > 1 ? `${index + 1}. ${title}${qtySuffix}` : `${title}${qtySuffix}`);

        const preview = String(item?.telegramPreview || item?.image || '').trim();
        if (preview && isMediaReference(preview) && !seen.has(preview)) {
            seen.add(preview);
            files.push(preview);
        }

        const sources = Array.isArray(item?.sourceImages) ? item.sourceImages : [];
        sources.forEach((src) => {
            const value = String(src || '').trim();
            if (!value || !isMediaReference(value) || seen.has(value)) return;
            seen.add(value);
            files.push(value);
        });
    });

    return {
        files,
        titleSummary: titles.join('\n') || '\u041a\u0430\u0441\u0442\u043e\u043c\u043d\u0438\u0439 \u0432\u0438\u0440\u0456\u0431'
    };
}

function extractAdminPreviewItems(items, limit = Number.POSITIVE_INFINITY) {
    const safeLimit = resolveSafeLimit(limit);
    const previewItems = (Array.isArray(items) ? items : [])
        .filter((item) => isAdminCatalogItem(item))
        .filter((item) => {
            const image = String(item?.image || '').trim();
            return isMediaReference(image);
        })
        .map((item) => ({
            title: String(item?.title || '\u0410\u0434\u043c\u0456\u043d \u0442\u043e\u0432\u0430\u0440').trim() || '\u0410\u0434\u043c\u0456\u043d \u0442\u043e\u0432\u0430\u0440',
            image: toCompressedAdminPreviewReference(item?.image || '')
        }));

    return Number.isFinite(safeLimit) ? previewItems.slice(0, safeLimit) : previewItems;
}

function normalizePhoneE164(value) {
    const raw = String(value || '').trim();
    if (!raw) return null;
    const digits = raw.replace(/\D/g, '');
    if (!digits) return null;
    if (/^0\d{9}$/.test(digits)) return `+38${digits}`;
    if (/^380\d{9}$/.test(digits)) return `+${digits}`;
    if (/^[1-9]\d{7,14}$/.test(digits)) return `+${digits}`;
    return null;
}

module.exports = {
    generateOrderId,
    parseOrderPayload,
    buildCreatedOrderMessage,
    buildWorldwideOrderMessage,
    buildInvoiceOrderMessage,
    buildPaidOrderMessage,
    formatCurrency,
    normalizePhoneE164,
    extractCustomPreviewItems,
    extractCustomSourceImages,
    buildConstructorMediaBundle,
    extractAdminPreviewItems
};
