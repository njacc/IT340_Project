'use strict';

const express = require('express');

const router = express.Router();
const BASE = process.env.VENDOR_BASE || 'http://192.168.0.2';

const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const VENDORS = [
  { name: 'Vendor A', url: q => `${BASE}/vendorA/products/search?q=${encodeURIComponent(q)}`, pick: d => (d && d.products) || [] },
  { name: 'Vendor B', url: () => `${BASE}/vendorB`, pick: d => (d && d.products) || [] }
];

// GET /api/compare?q=
router.get('/', wrap(async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 60) : '';
  if (!q) return res.json({ query: '', results: [] });

  const needle = q.toLowerCase();
  const results = [];

  await Promise.all(VENDORS.map(async v => {
    try {
      const r = await fetch(v.url(q), { signal: AbortSignal.timeout(6000) });
      if (!r.ok) return;
      const data = await r.json();

      const items = v.pick(data)
        .slice(0, 40)
        .filter(it => it && typeof it.price === 'number' && it.title);

      const matched = items.filter(it => String(it.title).toLowerCase().includes(needle));
      const chosen = matched.length ? matched : items.sort((a, b) => a.price - b.price).slice(0, 3);

      for (const it of chosen) {
        results.push({
          vendor: v.name,
          title: String(it.title).slice(0, 120),
          price: it.price,
          nearest: matched.length === 0
        });
      }
    } catch { /* vendor unreachable, skip */ }
  }));

  res.json({ query: q, results: results.sort((a, b) => a.price - b.price).slice(0, 20) });
}));

module.exports = router;
