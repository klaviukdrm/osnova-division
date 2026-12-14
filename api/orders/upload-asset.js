const MAX_UPLOAD_SIZE_BYTES = 3 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/avif'
]);

function sendJson(res, statusCode, payload) {
    res.status(statusCode).json(payload);
}

function readBody(req) {
    if (!req || req.body === undefined || req.body === null) return {};
    if (typeof req.body === 'object') return req.body;
    if (typeof req.body !== 'string') return {};
    try {
        return JSON.parse(req.body);
    } catch (_) {
        return {};
    }
}

function getSupabaseStorageConfig() {
    const url = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
    const serviceRoleKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    const anonKey = String(process.env.SUPABASE_ANON_KEY || '').trim();
    const key = serviceRoleKey || anonKey;
    const bucket = String(
        process.env.SUPABASE_CUSTOM_ORDERS_BUCKET
        || process.env.SUPABASE_STORAGE_BUCKET
        || 'products'
    ).trim() || 'products';
    return { url, key, bucket };
}

function parseDataUrl(value) {
    const input = String(value || '').trim();
    const match = input.match(/^data:([^;,]+)(?:;[^,]*)?;base64,(.+)$/i);
    if (!match) return null;
    return {
        mimeType: String(match[1] || '').toLowerCase().trim(),
        base64Data: String(match[2] || '').replace(/\s+/g, '')
    };
}

function extensionFromMime(mimeType) {
    if (mimeType === 'image/png') return 'png';
    if (mimeType === 'image/webp') return 'webp';
    if (mimeType === 'image/avif') return 'avif';
    return 'jpg';
}

function sanitizeSlug(value, fallback = 'asset') {
    const clean = String(value || '')
        .toLowerCase()
        .replace(/\.[^.]+$/, '')
        .replace(/[^a-z0-9_-]+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48);
    return clean || fallback;
}

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        sendJson(res, 405, { error: 'Method not allowed' });
        return;
    }

    const config = getSupabaseStorageConfig();
    if (!config.url || !config.key) {
        sendJson(res, 503, {
            error: 'Supabase storage is not configured.'
        });
        return;
    }

    const body = readBody(req);
    const parsed = parseDataUrl(body?.dataUrl);
    if (!parsed) {
        sendJson(res, 400, { error: 'Invalid image dataUrl.' });
        return;
    }

    if (!ALLOWED_MIME_TYPES.has(parsed.mimeType)) {
        sendJson(res, 400, { error: 'Unsupported image MIME type.' });
        return;
    }

    let buffer;
    try {
        buffer = Buffer.from(parsed.base64Data, 'base64');
    } catch (_) {
        sendJson(res, 400, { error: 'Failed to decode image payload.' });
        return;
    }

    if (!buffer.length) {
        sendJson(res, 400, { error: 'Image buffer is empty.' });
        return;
    }

    if (buffer.length > MAX_UPLOAD_SIZE_BYTES) {
        sendJson(res, 413, { error: 'Image exceeds 3MB upload limit.' });
        return;
    }

    const now = new Date();
    const dateFolder = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
    const stem = sanitizeSlug(body?.fileName, 'zone-art');
    const ext = extensionFromMime(parsed.mimeType);
    const random = Math.random().toString(36).slice(2, 10);
    const objectPath = `custom-orders/${dateFolder}/${Date.now()}-${random}-${stem}.${ext}`;
    const encodedPath = objectPath.split('/').map((part) => encodeURIComponent(part)).join('/');
    const uploadUrl = `${config.url}/storage/v1/object/${encodeURIComponent(config.bucket)}/${encodedPath}`;

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 20000) : null;
    try {
        const uploadResponse = await fetch(uploadUrl, {
            method: 'POST',
            headers: {
                apikey: config.key,
                Authorization: `Bearer ${config.key}`,
                'Content-Type': parsed.mimeType,
                'x-upsert': 'true'
            },
            body: buffer,
            ...(controller ? { signal: controller.signal } : {})
        });

        const text = await uploadResponse.text();
        let payload = null;
        try {
            payload = text ? JSON.parse(text) : null;
        } catch (_) {
            payload = text;
        }

        if (!uploadResponse.ok) {
            const message = typeof payload === 'string'
                ? payload
                : (payload?.message || payload?.error || `HTTP ${uploadResponse.status}`);
            sendJson(res, uploadResponse.status, { error: `Storage upload failed: ${message}` });
            return;
        }

        const publicUrl = `${config.url}/storage/v1/object/public/${encodeURIComponent(config.bucket)}/${encodedPath}`;
        sendJson(res, 200, {
            ok: true,
            bucket: config.bucket,
            path: objectPath,
            publicUrl
        });
    } catch (error) {
        console.error('Custom order asset upload error:', error);
        sendJson(res, 502, { error: 'Failed to reach Supabase Storage.' });
    } finally {
        if (timeoutId) clearTimeout(timeoutId);
    }
};
