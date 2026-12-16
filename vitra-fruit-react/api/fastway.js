// Private Fastway tools for the shop (not used by checkout).
// POST { action: 'quote', destination, parcel, declaredValue }
// POST { action: 'track', reference }
// Requires the ADMIN_SECRET as a Bearer token, like update-order-status.

const { applyCors, safeEqual } = require('./_lib/shop');
const { createRateLimiter } = require('./_lib/rate-limit');
const fastway = require('./_lib/fastway');

const isRateLimited = createRateLimiter({ limit: 60, windowMs: 10 * 60 * 1000 });

module.exports = async function handler(req, res) {
  applyCors(req, res, 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (isRateLimited(req)) return res.status(429).json({ error: 'Too many requests. Try again in a few minutes.' });

  const secret = String(process.env.ADMIN_SECRET || '');
  const provided = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
  if (!secret || !safeEqual(provided, secret)) {
    return res.status(401).json({ error: 'Wrong admin key.' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  try {
    if (body.action === 'quote') {
      const dest = fastway.parseDestination(body.destination);
      if (dest.error) return res.status(400).json({ error: dest.error });
      const box = fastway.parseParcel(body.parcel);
      if (box.error) return res.status(400).json({ error: box.error });

      const rates = await fastway.getRates({
        address: dest.address,
        parcel: box.parcel,
        declaredValue: body.declaredValue,
      });
      const from = fastway.collectionAddress();
      return res.status(200).json({
        accountPrices: fastway.hasAccountKey(),
        from: `${from.local_area}, ${from.city} ${from.code}`,
        rates,
      });
    }

    if (body.action === 'track') {
      const shipment = await fastway.trackShipment(body.reference);
      if (!shipment) return res.status(404).json({ error: 'No Fastway shipment with that tracking number.' });
      return res.status(200).json({ shipment });
    }

    return res.status(400).json({ error: 'Unknown action.' });
  } catch (err) {
    if (!err.fromFastway && err.status === 400) return res.status(400).json({ error: err.message });
    const status = err.status && err.status < 500 ? 400 : 502;
    console.error('Fastway error:', err.status || '', err.message);
    return res.status(status).json({ error: `Fastway: ${err.message || 'no answer'}` });
  }
};
