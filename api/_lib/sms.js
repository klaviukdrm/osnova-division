const TURBOSMS_SEND_URL = 'https://api.turbosms.ua/message/send.json';
const DEFAULT_TURBOSMS_SENDER = 'UkrPrintFam';
const TURBOSMS_TIMEOUT_MS = 7000;
const TURBOSMS_SUCCESS_CODES = new Set([0, 800, 801, 802, 803]);

function isSmsEnabled() {
    const flag = String(process.env.SMS_ENABLED ?? 'true').trim().toLowerCase();
    if (flag === 'false' || flag === '0' || flag === 'off' || flag === 'no') {
        return false;
    }
    return Boolean(String(process.env.TURBOSMS_TOKEN || '').trim());
}

function getTurboSmsSender() {
    return String(process.env.TURBOSMS_SENDER || DEFAULT_TURBOSMS_SENDER).trim() || DEFAULT_TURBOSMS_SENDER;
}

/**
 * Normalizes Ukrainian phone numbers to E.164 (+380XXXXXXXXX).
 * Returns null for non-Ukrainian or invalid phone numbers.
 */
function normalizeUkrainianPhone(value) {
    const digits = String(value || '').replace(/\D/g, '');
    if (!digits) return null;

    if (/^380\d{9}$/.test(digits)) {
        return `+${digits}`;
    }
    if (/^0\d{9}$/.test(digits)) {
        return `+38${digits}`;
    }
    if (/^80\d{9}$/.test(digits)) {
        return `+3${digits}`;
    }
    return null;
}

function buildOrderSmsText(orderId) {
    const cleanId = String(orderId || '').trim();
    if (cleanId) {
        return `Замовлення ${cleanId} оформлено! Відправка 3-5 роб. днів — Print Family`;
    }
    return 'Замовлення оформлено! Відправка 3-5 роб. днів — Print Family';
}

async function sendTurboSms({ phone, text }) {
    const token = String(process.env.TURBOSMS_TOKEN || '').trim();
    const sender = getTurboSmsSender();
    if (!token) {
        const error = new Error('TURBOSMS_TOKEN is not configured');
        error.code = 'TURBOSMS_ENV_MISSING';
        throw error;
    }
    if (!sender) {
        const error = new Error('TURBOSMS_SENDER is not configured');
        error.code = 'TURBOSMS_SENDER_MISSING';
        throw error;
    }

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), TURBOSMS_TIMEOUT_MS) : null;

    try {
        const response = await fetch(TURBOSMS_SEND_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                recipients: [phone],
                sms: {
                    sender,
                    text: String(text || '').trim()
                }
            }),
            ...(controller ? { signal: controller.signal } : {})
        });

        const rawBody = await response.text();
        let parsedBody = null;
        try {
            parsedBody = rawBody ? JSON.parse(rawBody) : null;
        } catch (_) {
            parsedBody = null;
        }

        const responseCode = parsedBody?.response_code;
        const hasCode = responseCode !== undefined && responseCode !== null && responseCode !== '';
        const numericCode = Number(responseCode);
        const codeOk = !hasCode || (Number.isFinite(numericCode) && TURBOSMS_SUCCESS_CODES.has(numericCode));

        if (!response.ok || !codeOk) {
            throw new Error(`TurboSMS API error: status=${response.status}, body=${rawBody || '<empty>'}`);
        }

        return parsedBody;
    } finally {
        if (timeoutId) clearTimeout(timeoutId);
    }
}

async function sendOrderConfirmationSms({ orderId, phone, orderType = 'ua' } = {}) {
    if (!isSmsEnabled()) {
        return { sent: false, skipped: 'disabled_or_missing_token' };
    }

    if (String(orderType || '').trim().toLowerCase() === 'worldwide') {
        return { sent: false, skipped: 'worldwide' };
    }

    const uaPhone = normalizeUkrainianPhone(phone);
    if (!uaPhone) {
        return { sent: false, skipped: 'non_ua_phone' };
    }

    const text = buildOrderSmsText(orderId);
    const result = await sendTurboSms({ phone: uaPhone, text });
    return {
        sent: true,
        phone: uaPhone,
        text,
        result
    };
}

module.exports = {
    DEFAULT_TURBOSMS_SENDER,
    isSmsEnabled,
    getTurboSmsSender,
    normalizeUkrainianPhone,
    buildOrderSmsText,
    sendTurboSms,
    sendOrderConfirmationSms
};
