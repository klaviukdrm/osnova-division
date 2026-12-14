const DEFAULT_PROMO_DISCOUNT_PERCENT = 10;
const UAH_PER_EUR_RATE = 50;

function normalizePromoCode(code) {
    return String(code || '').trim().toUpperCase();
}

function getOptionalSupabaseConfig() {
    const url = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
    const serviceRoleKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    const anonKey = String(process.env.SUPABASE_ANON_KEY || '').trim();
    const apiKey = serviceRoleKey || anonKey;
    if (!url || !apiKey) return null;
    return { url, apiKey };
}

function parseEnvPromoCodes() {
    const raw = String(process.env.promil_env || process.env.PROMIL_ENV || '').trim();
    if (!raw) return [];
    return raw
        .split(/[,\s;]+/)
        .map((entry) => entry.replace(/^["']+|["']+$/g, ''))
        .map((entry) => normalizePromoCode(entry))
        .filter(Boolean);
}

function getValidatedDiscountPercent(rawPercent) {
    const numeric = Number(rawPercent);
    if (!Number.isFinite(numeric) || numeric <= 0 || numeric > 100) {
        return DEFAULT_PROMO_DISCOUNT_PERCENT;
    }
    return Math.round(numeric * 100) / 100;
}

async function fetchPromoFromSupabase(normalizedCode) {
    const supabase = getOptionalSupabaseConfig();
    if (!supabase) return null;

    if (!normalizedCode || normalizedCode.length > 64) {
        return null;
    }

    const escapedIlike = normalizedCode.replace(/[\\%_]/g, '\\$&');
    const endpoint = `${supabase.url}/rest/v1/promocodes?code=ilike.${encodeURIComponent(escapedIlike)}&select=*&limit=10`;
    let response;
    try {
        response = await fetch(endpoint, {
            method: 'GET',
            headers: {
                apikey: supabase.apiKey,
                Authorization: `Bearer ${supabase.apiKey}`,
                Accept: 'application/json'
            }
        });
    } catch (error) {
        console.warn('Supabase promo lookup network error:', error);
        return null;
    }

    if (!response.ok) {
        console.warn(`Supabase promo lookup returned HTTP ${response.status}`);
        // Table may not exist yet or RLS blocks anon; allow graceful fallback to promil_env.
        return null;
    }

    const rows = await response.json().catch(() => []);
    if (!Array.isArray(rows) || !rows.length) return null;

    const matchedRow = rows.find((row) => normalizePromoCode(row?.code) === normalizedCode);
    if (!matchedRow) return null;

    const isActiveFlag = matchedRow.is_active !== false && matchedRow.active !== false;
    if (!isActiveFlag) {
        return { valid: false, reason: 'inactive' };
    }

    if (matchedRow.expires_at) {
        const expiresAtMs = Date.parse(matchedRow.expires_at);
        if (Number.isFinite(expiresAtMs) && expiresAtMs < Date.now()) {
            return { valid: false, reason: 'expired' };
        }
    }

    const maxUses = Number(matchedRow.max_uses);
    const usesCount = Number(matchedRow.uses_count || 0);
    if (Number.isFinite(maxUses) && maxUses > 0 && Number.isFinite(usesCount) && usesCount >= maxUses) {
        return { valid: false, reason: 'exhausted' };
    }

    return {
        valid: true,
        code: normalizePromoCode(matchedRow.code),
        discountPercent: getValidatedDiscountPercent(matchedRow.discount_percent ?? matchedRow.discount),
        source: 'supabase'
    };
}

async function validatePromoCode(rawCode) {
    const normalizedCode = normalizePromoCode(rawCode);
    if (!normalizedCode) {
        return { valid: false, reason: 'empty', code: '' };
    }

    // 1. Check Supabase promocodes table first
    const dbPromo = await fetchPromoFromSupabase(normalizedCode);
    if (dbPromo) {
        if (!dbPromo.valid) {
            return {
                valid: false,
                reason: dbPromo.reason || 'inactive',
                code: normalizedCode
            };
        }
        return {
            valid: true,
            code: dbPromo.code,
            discountPercent: dbPromo.discountPercent,
            currency: 'UAH',
            source: 'supabase'
        };
    }

    // 2. Check promil_env environment variable (gives 10% discount in UAH equivalent)
    const envCodes = parseEnvPromoCodes();
    if (envCodes.includes(normalizedCode)) {
        return {
            valid: true,
            code: normalizedCode,
            discountPercent: DEFAULT_PROMO_DISCOUNT_PERCENT,
            currency: 'UAH',
            source: 'env'
        };
    }

    return {
        valid: false,
        reason: 'not_found',
        code: normalizedCode
    };
}

function computePromoDiscountUah(subtotalUah, discountPercent = DEFAULT_PROMO_DISCOUNT_PERCENT) {
    const subtotal = Math.round(Number(subtotalUah || 0));
    const percent = getValidatedDiscountPercent(discountPercent);
    if (!Number.isFinite(subtotal) || subtotal <= 0) {
        return {
            subtotalUah: 0,
            discountUah: 0,
            finalTotalUah: 0
        };
    }

    const rawDiscount = Math.round(subtotal * (percent / 100));
    const discountUah = Math.min(Math.max(0, rawDiscount), Math.max(0, subtotal - 1));
    const finalTotalUah = Math.max(1, subtotal - discountUah);

    return {
        subtotalUah: subtotal,
        discountUah,
        finalTotalUah
    };
}

function convertDiscountUahToEur(discountUah) {
    const uah = Math.round(Number(discountUah || 0));
    if (!Number.isFinite(uah) || uah <= 0) return 0;
    return Math.max(1, Math.round(uah / UAH_PER_EUR_RATE));
}

async function applyPromoToOrderPayload(order) {
    const rawCode = normalizePromoCode(order?.promoCode);
    if (!rawCode) {
        return { ok: true, order };
    }

    const validation = await validatePromoCode(rawCode);
    if (!validation.valid) {
        return {
            ok: false,
            status: 400,
            error: 'Промокод недійсний або термін дії вийшов / Invalid or expired promo code.'
        };
    }

    const items = Array.isArray(order?.items) ? order.items : [];
    const sumItems = items.reduce((sum, item) => {
        return sum + Math.round(Number(item?.price || 0)) * Math.max(1, Math.floor(Number(item?.quantity || 1)));
    }, 0);

    const isWorldwide = order?.orderType === 'worldwide' || order?.currency === 'EUR';
    if (isWorldwide) {
        const baseItemTotalEur = Number(order?.originalItemTotal || 0) > 0
            ? Math.round(Number(order.originalItemTotal))
            : (sumItems > 0 ? sumItems : Math.round(Number(order?.itemTotal || 0)));
        const baseSubtotalUah = Number(order?.subtotalUah || 0) > 0
            ? Math.round(Number(order.subtotalUah))
            : (baseItemTotalEur * UAH_PER_EUR_RATE);
        const { subtotalUah, discountUah } = computePromoDiscountUah(baseSubtotalUah, validation.discountPercent);
        const discountEur = baseItemTotalEur > 0 ? Math.min(convertDiscountUahToEur(discountUah), Math.max(0, baseItemTotalEur - 1)) : 0;
        const discountedItemTotalEur = baseItemTotalEur > 0 ? Math.max(1, baseItemTotalEur - discountEur) : 0;
        const shippingEur = Math.max(0, Math.round(Number(order?.shippingPrice || 0)));
        const finalTotalEur = discountedItemTotalEur + shippingEur;

        return {
            ok: true,
            order: {
                ...order,
                promoCode: validation.code,
                discountPercent: validation.discountPercent,
                subtotalUah,
                discountUah,
                discountAmount: discountEur,
                originalItemTotal: baseItemTotalEur,
                itemTotal: discountedItemTotalEur,
                total: finalTotalEur > 0 ? finalTotalEur : order.total
            }
        };
    }

    const baseSubtotalUah = sumItems > 0
        ? sumItems
        : Math.round(Number(order?.subtotalUah || order?.originalTotal || order?.total || 0));
    const { subtotalUah, discountUah, finalTotalUah } = computePromoDiscountUah(baseSubtotalUah, validation.discountPercent);

    return {
        ok: true,
        order: {
            ...order,
            promoCode: validation.code,
            discountPercent: validation.discountPercent,
            subtotalUah,
            originalTotal: subtotalUah,
            discountUah,
            total: finalTotalUah > 0 ? finalTotalUah : order.total
        }
    };
}

module.exports = {
    DEFAULT_PROMO_DISCOUNT_PERCENT,
    normalizePromoCode,
    validatePromoCode,
    computePromoDiscountUah,
    convertDiscountUahToEur,
    applyPromoToOrderPayload
};
