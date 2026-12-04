const { parseRequestBody } = require('../_lib/telegram');
const {
    normalizePromoCode,
    validatePromoCode,
    computePromoDiscountUah,
    convertDiscountUahToEur
} = require('../_lib/promo-utils');

module.exports = async (req, res) => {
    if (req.method !== 'POST' && req.method !== 'GET') {
        res.setHeader('Allow', 'GET, POST');
        res.status(405).json({ error: 'Method not allowed' });
        return;
    }

    const body = req.method === 'POST' ? parseRequestBody(req) : (req.query || {});
    const rawCode = body?.code || body?.promoCode || '';
    const subtotalUah = Number(body?.subtotalUah ?? body?.total ?? 0);
    const normalizedCode = normalizePromoCode(rawCode);

    if (!normalizedCode) {
        res.status(400).json({
            ok: false,
            valid: false,
            error: 'Введіть промокод / Enter a promo code.'
        });
        return;
    }

    const result = await validatePromoCode(normalizedCode);
    if (!result.valid) {
        res.status(404).json({
            ok: false,
            valid: false,
            code: normalizedCode,
            reason: result.reason || 'not_found',
            error: 'Промокод недійсний або термін дії вийшов / Invalid or expired promo code.'
        });
        return;
    }

    const pricing = computePromoDiscountUah(subtotalUah, result.discountPercent);
    const discountEur = convertDiscountUahToEur(pricing.discountUah);

    res.status(200).json({
        ok: true,
        valid: true,
        code: result.code,
        discountPercent: result.discountPercent,
        currency: 'UAH',
        subtotalUah: pricing.subtotalUah,
        discountUah: pricing.discountUah,
        finalTotalUah: pricing.finalTotalUah,
        discountEur
    });
};
