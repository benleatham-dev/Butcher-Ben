// Run with: node tools/test-lists.js
const assert = require('assert');
const R = require('../rules.js'), L = require('../lists.js'), M = require('../machine.js');
const d = require('../data.json');
const T = new Date(2026, 11, 21, 10).getTime();
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok  ' + name); };
const all = (s, at) => L.entries(d.subs, s || M.init(), at || T);
const E = all(), pack = name => d.packs.find(p => p.name === name && p.st === 'FR');

t('the code is the class and the date, day month year', () => { assert.strictEqual(R.noBatchCode('POR', T), 'POR-211226'); assert.strictEqual(R.noBatchCode('LAM', new Date(2027, 0, 5).getTime()), 'LAM-050127'); });
t('in production and older batches together are every open batch, none twice, no NOBATCH', () => {
  const live = E.filter(e => e.live), old = E.filter(e => !e.live), codes = [].concat(...E.map(e => e.subs.map(s => s.code)));
  assert.strictEqual(live.length, 25); assert.strictEqual(old.length, 49); assert.strictEqual(new Set(codes).size, codes.length); assert.ok(!codes.some(c => /NOBATCH/i.test(c)));
});
t('older batches: newest first', () => { const o = L.sorted(E.filter(e => !e.live), 'new'); for (let i = 1; i < o.length; i++) assert.ok(o[i - 1].created >= o[i].created); });
t('last labelled first, never labelled at the end', () => { const o = L.sorted(E, 'last'); for (let i = 1; i < o.length; i++) assert.ok((o[i - 1].last || '') >= (o[i].last || '')); });
t('starting an older batch moves it to in production', () => {
  const o = E.find(e => !e.live && !e.m), s = M.init(); s.started[o.sub.id] = true;
  assert.strictEqual(all(s).find(e => e.code === o.code).live, true); assert.strictEqual(all(s).filter(e => !e.live).length, 48);
});
t('a No batch code is listed on its own day only', () => {
  const s = M.init(); s.made['nb-POR-211226'] = { id: 'nb-POR-211226', code: 'POR-211226', cls: 'POR', clsName: 'Pork', made: true, created: '2026-12-21', labels: 0, counts: {}, live: true };
  assert.ok(all(s).some(e => e.code === 'POR-211226')); assert.ok(!all(s, T + 86400000).some(e => e.code === 'POR-211226'));
});
t('search finds a batch by number, with or without dashes', () => { for (const q of ['26 0003', 'bee260003', 'bee 26 0003 01']) assert.deepStrictEqual(L.searchBatches(E, q, d.packs).map(e => e.code), ['BEE-26-0003'], q); });
t('search finds a batch by farm, and hand-made batches by the words in their name', () => {
  assert.ok(L.searchBatches(E, 'old hall', d.packs).some(e => e.code === 'BEE-26-0003'));
  assert.ok(L.searchBatches(E, 'smoked back', d.packs).some(e => e.code === 'SmokedBackBacon'));
});
t('search finds batches by a product they offer', () => { const r = L.searchBatches(E, 'pork chops', d.packs); assert.ok(r.length); assert.ok(r.every(e => e.cls === 'POR')); });
t('an empty search or one with no match finds nothing', () => { assert.strictEqual(L.searchBatches(E, ' ', d.packs).length, 0); assert.strictEqual(L.searchBatches(E, 'zzzz', d.packs).length, 0); assert.strictEqual(L.searchPacks(d.packs, '').length, 0); });
t('species: only those with an open batch and something to label, Beef first', () => {
  const s = L.species(d.classes, E, d.packs); assert.deepStrictEqual(s.map(c => c.code), ['BEE', 'POR', 'CHI', 'LAM', 'TUR', 'SAU', 'CUR', 'RDY', 'BUR', 'PRE', 'PIE']);
  assert.strictEqual(s[0].n, 9);
});
t('no batch is offered for these groups, and never Beef', () => assert.deepStrictEqual(L.noBatchClasses(d.classes, d.packs).map(c => c.code), ['POR', 'CHI', 'LAM', 'MUT', 'VEN', 'GAM', 'SAU', 'CUR', 'RDY', 'BUR', 'PRE', 'PIE']));
t('products to start by: the 197 frozen packs, most used first or A to Z', () => {
  const u = L.startPacks(d.packs, 'used', {}), a = L.startPacks(d.packs, 'az', {});
  assert.strictEqual(u.length, 197); for (let i = 1; i < u.length; i++) assert.ok(u[i - 1].used >= u[i].used); assert.strictEqual(a[0].name, a.map(p => p.name).sort((x, y) => x.localeCompare(y, 'en-GB', { numeric: true, sensitivity: 'base' }))[0]);
});
t('a product lists only batches that offer it on the labelling screen', () => {
  for (const p of L.startPacks(d.packs, 'az', {})) for (const e of L.batchesFor(E, p, d.packs)) assert.ok(e.subs.some(s => R.offeredFor(d.packs, s, 'FR').packs.includes(p)), p.name + ' ' + e.code);
  assert.deepStrictEqual(L.batchesFor(E, pack('Cumberland Sausages 475g'), d.packs).filter(e => e.subs[0].products && e.subs[0].products.length).map(e => e.code), ['CumberlandSausages']);
});
t('products with no open batch: 39, and those with beef in them get no other way in', () => {
  const none = L.startPacks(d.packs, 'az', {}).filter(p => !L.batchesFor(E, p, d.packs).length); assert.strictEqual(none.length, 39);
  console.log('    of them contain beef: ' + none.filter(p => p.beef).map(p => p.name).join(', '));
});
t('a pack containing beef is never matched to a No batch code', () => {
  const s = M.init(); s.made.x = { id: 'x', code: 'BUR-211226', cls: 'BUR', clsName: 'Burgers', made: true, created: '2026-12-21', labels: 0, counts: {}, live: true };
  assert.ok(!L.batchesFor(all(s), pack('Beef Burgers 230g'), d.packs).some(e => e.code === 'BUR-211226')); assert.ok(L.batchesFor(all(s), pack('Venison Burgers 220g'), d.packs).some(e => e.code === 'BUR-211226'));
});
console.log(n + ' checks passed');
