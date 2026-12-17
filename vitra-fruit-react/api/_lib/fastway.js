// Fastway Couriers South Africa, through its customer portal API
// (portal.fastway.co.za runs on the Shiplogic platform).
//
// Quotes work without an API key (Fastway's standard prices). With
// FASTWAY_API_KEY set, the same calls return the shop's own account prices,
// and shipment booking / labels become possible (not built yet: booking
// creates a real collection and charges the portal balance).

const API_BASE = `https://${process.env.FASTWAY_API_HOST || 'api.portal.fastway.co.za'}`;

const PROVINCES = [
  'Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo',
  'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape',
];

// Where parcels are collected. Defaults to Cape Town city centre until the
// shop's real collection address is set in the environment.
function collectionAddress() {
  return {
    type: 'business',
    company: 'VitraFruits',
    street_address: process.env.FASTWAY_FROM_STREET || '1 Adderley Street',
    local_area: process.env.FASTWAY_FROM_SUBURB || 'Cape Town City Centre',
    city: process.env.FASTWAY_FROM_CITY || 'Cape Town',
    zone: process.env.FASTWAY_FROM_PROVINCE || 'Western Cape',
    country: 'ZA',
    code: process.env.FASTWAY_FROM_POSTCODE || '8001',
  };
}

function clean(value, max) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
}

function num(value, min, max) {
  const n = Number(value);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
}

// Returns { address } or { error } for a customer delivery address.
function parseDestination(input) {
  const d = input || {};
  const postcode = clean(d.postcode, 4);
  const city = clean(d.city, 60);
  const province = PROVINCES.find((p) => p.toLowerCase() === clean(d.province, 30).toLowerCase());
  if (!/^\d{4}$/.test(postcode)) return { error: 'Postcode must be 4 digits.' };
  if (!city) return { error: 'Town or city is required.' };
  if (!province) return { error: 'Choose a province.' };
  return {
    address: {
      type: 'residential',
      street_address: clean(d.street, 100) || city,
      local_area: clean(d.suburb, 60) || city,
      city,
      zone: province,
      country: 'ZA',
      code: postcode,
    },
  };
}

// Returns { parcel } or { error }. Sizes in cm, weight in kg.
function parseParcel(input) {
  const p = input || {};
  const length = num(p.lengthCm, 1, 150);
  const width = num(p.widthCm, 1, 150);
  const height = num(p.heightCm, 1, 150);
  const weight = num(p.weightKg, 0.05, 30);
  if (!length || !width || !height) return { error: 'Box sizes must be between 1 and 150 cm.' };
  if (!weight) return { error: 'Weight must be between 0.05 and 30 kg.' };
  return {
    parcel: {
      submitted_length_cm: length,
      submitted_width_cm: width,
      submitted_height_cm: height,
      submitted_weight_kg: weight,
    },
  };
}

async function fastwayFetch(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (process.env.FASTWAY_API_KEY) headers.Authorization = `Bearer ${process.env.FASTWAY_API_KEY}`;
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch (e) { /* plain-text error */ }
  if (!res.ok) {
    const message = (data && (data.message || data.error)) || text || `Fastway answered ${res.status}`;
    const err = new Error(String(message).slice(0, 200));
    err.status = res.status;
    err.fromFastway = true;
    throw err;
  }
  return data;
}

// Live delivery prices for one parcel to one address, cheapest first.
async function getRates({ address, parcel, declaredValue }) {
  const data = await fastwayFetch('/rates', {
    method: 'POST',
    body: JSON.stringify({
      collection_address: collectionAddress(),
      delivery_address: address,
      parcels: [parcel],
      declared_value: Math.max(0, Math.round(Number(declaredValue) || 0)),
    }),
  });
  return ((data && data.rates) || [])
    .map((r) => ({
      service: (r.service_level && r.service_level.name) || '',
      code: (r.service_level && r.service_level.code) || '',
      priceInclVat: Math.round(Number(r.rate) * 100) / 100,
      priceExclVat: Math.round(Number(r.rate_excluding_vat) * 100) / 100,
      chargedKg: r.charged_weight,
      actualKg: r.actual_weight,
      volumetricKg: r.volumetric_weight,
      surcharges: (r.surcharges || []).map((s) => ({ name: s.name || s.type || '', amount: s.charge || s.amount || 0 })),
      collectionDate: r.service_level && r.service_level.collection_date,
      deliveryFrom: r.service_level && r.service_level.delivery_date_from,
      deliveryTo: r.service_level && r.service_level.delivery_date_to,
    }))
    .sort((a, b) => a.priceInclVat - b.priceInclVat);
}

// Tracking by waybill / tracking reference. Fastway's lookup also returns
// near matches, so only an exact match on the reference is passed back.
async function trackShipment(reference) {
  const ref = clean(reference, 40).toUpperCase();
  if (!/^[A-Z0-9-]{5,40}$/.test(ref)) {
    const err = new Error('That does not look like a tracking number.');
    err.status = 400;
    throw err;
  }
  const data = await fastwayFetch(`/tracking/shipments?tracking_reference=${encodeURIComponent(ref)}`);
  const match = ((data && data.shipments) || []).find((s) =>
    String(s.short_tracking_reference || '').toUpperCase() === ref
    || String(s.tracking_reference || '').toUpperCase() === ref
    || (s.parcel_tracking_references || []).some((p) => String(p).toUpperCase() === ref));
  if (!match) return null;
  return {
    reference: match.short_tracking_reference || ref,
    status: match.status,
    collectedAt: match.shipment_collected_date,
    deliveredAt: match.shipment_delivered_date,
    estimatedFrom: match.shipment_estimated_delivery_from,
    estimatedTo: match.shipment_estimated_delivery_to,
    events: (match.tracking_events || []).map((e) => ({
      date: e.date,
      status: e.status,
      message: e.message || e.description || '',
      location: e.location || '',
    })),
    trackingUrl: `https://www.fastway.co.za/our-services/track-your-parcel/?l=${encodeURIComponent(ref)}`,
  };
}

module.exports = {
  PROVINCES,
  collectionAddress,
  parseDestination,
  parseParcel,
  getRates,
  trackShipment,
  hasAccountKey: () => Boolean(process.env.FASTWAY_API_KEY),
};
