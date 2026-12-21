// Run with: node tools/test-rules.js
const assert = require('assert');
const R = require('../rules.js');
const mince = { target: 400, min: 388, max: 480, life: 550 };
const none = { n: 0, grams: 0 };
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok  ' + name); };

t('a pack at the stated weight prints', () => assert.strictEqual(R.decide(mince, 410, 10, none).result, 'print'));
t('the label weight is the meat weight, packaging taken off', () => assert.strictEqual(R.decide(mince, 415, 10, none).net, 405));
t('under the minimum is refused', () => { const d = R.decide(mince, 395, 10, none); assert.strictEqual(d.result, 'refuse'); assert.strictEqual(d.reason, 'underMin'); });
t('first pack under the stated weight is refused: the average would be low', () => { const d = R.decide(mince, 400, 10, none); assert.strictEqual(d.reason, 'averageLow'); assert.ok(d.body.includes('10 g under 400 g')); });
t('a light pack prints when the run average holds', () => { const d = R.decide(mince, 400, 10, { n: 3, grams: 1230 }); assert.strictEqual(d.result, 'printLight'); });
t('a light pack is refused when it would pull the average below', () => assert.strictEqual(R.decide(mince, 400, 10, { n: 3, grams: 1205 }).result, 'refuse'));
t('average exactly at the stated weight is allowed', () => assert.strictEqual(R.decide(mince, 400, 10, { n: 1, grams: 410 }).result, 'printLight'));
t('over the maximum warns and waits for a tap', () => { const d = R.decide(mince, 495, 10, none); assert.strictEqual(d.result, 'over'); assert.strictEqual(d.overBy, 5); });
t('exactly the maximum prints', () => assert.strictEqual(R.decide(mince, 490, 10, none).result, 'print'));
t('exactly the minimum counts as a light pack, not under the minimum', () => assert.strictEqual(R.decide(mince, 398, 10, { n: 5, grams: 2100 }).result, 'printLight'));
t('below the scale minimum is refused', () => assert.strictEqual(R.decide({ target: 60, min: 50, max: 90, life: 550 }, 80, 10, none).reason, 'belowScaleMin'));
t('a product with no weights is refused', () => assert.strictEqual(R.decide({ target: null, min: null, max: null }, 500, 10, none).reason, 'noWeights'));
t('first label goes to the printer mouth', () => assert.strictEqual(R.printerSlot({ mouth: null, waiting: null }), 'mouth'));
t('second label waits', () => assert.strictEqual(R.printerSlot({ mouth: {}, waiting: null }), 'waiting'));
t('third pack is blocked', () => assert.strictEqual(R.printerSlot({ mouth: {}, waiting: {} }), 'blocked'));
t('taking the label lets the waiting one through', () => assert.deepStrictEqual(R.takeLabel({ mouth: { id: 1 }, waiting: { id: 2 } }), { mouth: { id: 2 }, waiting: null }));
t('quick buttons give weights that do what they say', () => {
  for (const p of [mince, { target: 190, min: 181, max: 228, life: 550 }, { target: 1000, min: 985, max: 1200, life: 7, st: 'CH' }, { target: 430, min: 417, max: 516, life: 365 }]) {
    for (const r of [0, 0.3, 0.6, 0.99]) assert.strictEqual(R.decide(p, R.sampleNet(p, 'good', r) + 10, 10, none).result, 'print');
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'under') + 10, 10, none).reason, 'underMin');
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'over') + 10, 10, none).result, 'over');
    const l = R.sampleNet(p, 'light'); assert.ok(l >= p.min && l < p.target);
  }
});
t('quick buttons work for every pack in the hub copy', () => {
  const d = require('../data.json'); let noLight = 0;
  let noLife = 0;
  for (const p0 of d.packs) {
    // a pack with no shelf life in the hub is refused whatever it weighs
    if (p0.life == null) { noLife++; assert.strictEqual(R.decide(p0, R.sampleNet(p0, 'good', 0.5) + 10, 10, none).reason, p0.max < p0.target || p0.min > p0.target ? 'badWeights' : 'noShelfLife', p0.name); }
    const p = Object.assign({}, p0, { life: p0.life == null ? 550 : p0.life }); // the weight buttons are checked as if it had one
    if (p.max < p.target || p.min > p.target) { assert.strictEqual(R.decide(p, p.target + 10, 10, none).reason, 'badWeights'); console.log('    weights do not add up: ' + p.name + ' (stated ' + p.target + ', min ' + p.min + ', max ' + p.max + ')'); continue; }
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'good', 0.99) + 10, 10, none).result, 'print', p.name);
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'under') + 10, 10, none).result, 'refuse', p.name);
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'over') + 10, 10, none).result, 'over', p.name);
    if (R.sampleNet(p, 'light') == null) noLight++;
  }
  console.log('    packs with no shelf life in the hub, all refused: ' + noLife + ' of ' + d.packs.length);
  console.log('    packs with no room for a light pack: ' + noLight + ' of ' + d.packs.length);
});
t('a hand-made batch linked to a product offers only that product', () => {
  const d = require('../data.json');
  const sub = d.subs.find(s => s.code === 'PorkChipolatas');
  const o = R.offeredFor(d.packs, sub, 'FR');
  assert.strictEqual(o.linked, true);
  assert.deepStrictEqual(o.packs.map(p => p.name), ['Pork Chipolata Sausages 400g']);
  assert.ok(o.packs.every(p => p.st === 'FR'));
});
t('a hand-made batch with no product link offers its whole class and says it is not linked', () => {
  const d = require('../data.json');
  const sub = d.subs.find(s => s.code === 'UnsmokedLardons');
  const o = R.offered(d.packs, sub);
  assert.strictEqual(o.linked, false);
  assert.ok(o.packs.length > 1 && o.packs.every(p => p.cls === 'CUR'));
});
t('a batch from a kill offers every product of its class', () => {
  const d = require('../data.json');
  const sub = d.subs.find(s => s.code === '0000771707');
  const o = R.offered(d.packs, sub);
  assert.strictEqual(o.linked, true);
  assert.strictEqual(o.packs.length, d.packs.filter(p => p.cls === 'POR').length);
});
t('no hand-made batch is linked to a product outside its own class', () => {
  const d = require('../data.json'); const byId = {}; d.packs.forEach(p => { byId[p.id] = p; });
  for (const s of d.subs) for (const id of (s.products || [])) assert.strictEqual(byId[id].cls, s.cls, s.code + ' -> ' + byId[id].name);
});
t('kg shows three decimals', () => assert.strictEqual(R.kg(405), '0.405'));

// ---- fresh or frozen, and the roll in the printer
t('on Frozen a batch offers only frozen packs', () => {
  const d = require('../data.json');
  for (const sub of d.subs) assert.ok(R.offeredFor(d.packs, sub, 'FR').packs.every(p => p.st === 'FR'), sub.code);
});
t('on Fresh a product with a chilled pack offers that pack, and the rest are greyed out', () => {
  const d = require('../data.json');
  const sub = d.subs.find(s => s.code === '00010201');
  const fr = R.offeredFor(d.packs, sub, 'FR'), ch = R.offeredFor(d.packs, sub, 'CH');
  assert.strictEqual(ch.fresh, 2); // Beef Mince and Beef Ribeye Steak have a pretend chilled pack
  const live = ch.packs.filter(p => !ch.off[p.id]);
  assert.deepStrictEqual(live.map(p => p.name).sort(), ['Beef Mince 400g', 'Beef Ribeye Steak 190g']);
  assert.ok(live.every(p => p.st === 'CH' && /-CH-R$/.test(p.sku)));
  assert.strictEqual(ch.packs.length, fr.packs.length); // each product still appears once
  assert.ok(!ch.packs.some(p => p.st === 'FR' && (p.name === 'Beef Mince 400g' || p.name === 'Beef Ribeye Steak 190g')));
});
t('a batch with no chilled pack has nothing fresh to offer', () => {
  const d = require('../data.json');
  const sub = d.subs.find(s => s.code === '0000771707'); // pork from a kill
  assert.strictEqual(R.offeredFor(d.packs, sub, 'CH').fresh, 0);
});
t('the turkey batch has no frozen packs and offers its chilled birds on Fresh', () => {
  const d = require('../data.json');
  const sub = d.subs.find(s => s.cls === 'TUR' && s.live);
  assert.strictEqual(R.offeredFor(d.packs, sub, 'FR').packs.length, 0);
  const ch = R.offeredFor(d.packs, sub, 'CH');
  assert.strictEqual(ch.fresh, 14); assert.strictEqual(Object.keys(ch.off).length, 0);
});
t('a fresh pack and its frozen twin never share a pack id or a SKU', () => {
  const d = require('../data.json');
  assert.strictEqual(new Set(d.packs.map(p => p.id)).size, d.packs.length);
  assert.strictEqual(new Set(d.packs.map(p => p.sku)).size, d.packs.length);
});
t('frozen label: best before is the packing date plus the shelf life', () => {
  const at = new Date(2026, 11, 21, 14, 30).getTime();
  assert.deepStrictEqual(R.labelDate({ st: 'FR', life: 550 }, at), { word: 'Best before', iso: '2028-06-23' });
  assert.deepStrictEqual(R.labelDate({ life: 365 }, at), { word: 'Best before', iso: '2027-12-21' });
});
t('fresh label: use by is the packing date plus the shelf life', () => {
  const at = new Date(2026, 11, 28, 23, 59).getTime();
  assert.deepStrictEqual(R.labelDate({ st: 'CH', life: 7 }, at), { word: 'Use by', iso: '2027-01-04' });
});
t('no shelf life in the hub: no label, fresh or frozen', () => {
  const fr = R.decide({ target: 400, min: 388, max: 480, life: null }, 415, 10, none), ch = R.decide({ target: 400, min: 388, max: 480, st: 'CH' }, 415, 10, none);
  assert.strictEqual(fr.reason, 'noShelfLife'); assert.ok(/best before/.test(fr.body));
  assert.strictEqual(ch.reason, 'noShelfLife'); assert.ok(/use-by/.test(ch.body));
});
t('no shelf life in the hub means no date can be worked out', () => {
  assert.deepStrictEqual(R.labelDate({ st: 'CH', life: null }, Date.now()), { word: 'Use by', iso: null });
});
t('formats 8, 9 and 10 are three designs on one size, so they share the main roll', () => {
  for (const fmt of [8, 9, 10, null, undefined]) { assert.strictEqual(R.sizeOf({ fmt }), 'main'); assert.strictEqual(R.rollOk({ fmt }, 'main'), true); }
});
t('a roll of another size prints nothing', () => {
  for (const fmt of [8, 9, 10, null]) assert.strictEqual(R.rollOk({ fmt }, 'other'), false);
});
t('every pack in the hub copy prints on the main roll', () => {
  const d = require('../data.json');
  assert.ok(d.packs.every(p => R.rollOk(p, 'main')));
});
console.log(n + ' checks passed');
