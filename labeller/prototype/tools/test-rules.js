// Run with: node tools/test-rules.js
const assert = require('assert');
const R = require('../rules.js');
const mince = { target: 400, min: 388, max: 480 };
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
t('below the scale minimum is refused', () => assert.strictEqual(R.decide({ target: 60, min: 50, max: 90 }, 80, 10, none).reason, 'belowScaleMin'));
t('a product with no weights is refused', () => assert.strictEqual(R.decide({ target: null, min: null, max: null }, 500, 10, none).reason, 'noWeights'));
t('first label goes to the printer mouth', () => assert.strictEqual(R.printerSlot({ mouth: null, waiting: null }), 'mouth'));
t('second label waits', () => assert.strictEqual(R.printerSlot({ mouth: {}, waiting: null }), 'waiting'));
t('third pack is blocked', () => assert.strictEqual(R.printerSlot({ mouth: {}, waiting: {} }), 'blocked'));
t('taking the label lets the waiting one through', () => assert.deepStrictEqual(R.takeLabel({ mouth: { id: 1 }, waiting: { id: 2 } }), { mouth: { id: 2 }, waiting: null }));
t('quick buttons give weights that do what they say', () => {
  for (const p of [mince, { target: 190, min: 181, max: 228 }, { target: 1000, min: 985, max: 1200 }, { target: 430, min: 417, max: 516 }]) {
    for (const r of [0, 0.3, 0.6, 0.99]) assert.strictEqual(R.decide(p, R.sampleNet(p, 'good', r) + 10, 10, none).result, 'print');
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'under') + 10, 10, none).reason, 'underMin');
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'over') + 10, 10, none).result, 'over');
    const l = R.sampleNet(p, 'light'); assert.ok(l >= p.min && l < p.target);
  }
});
t('quick buttons work for every pack in the hub copy', () => {
  const d = require('../data.json'); let noLight = 0;
  for (const p of d.packs) {
    if (p.max < p.target || p.min > p.target) { assert.strictEqual(R.decide(p, p.target + 10, 10, none).reason, 'badWeights'); console.log('    weights do not add up: ' + p.name + ' (stated ' + p.target + ', min ' + p.min + ', max ' + p.max + ')'); continue; }
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'good', 0.99) + 10, 10, none).result, 'print', p.name);
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'under') + 10, 10, none).result, 'refuse', p.name);
    assert.strictEqual(R.decide(p, R.sampleNet(p, 'over') + 10, 10, none).result, 'over', p.name);
    if (R.sampleNet(p, 'light') == null) noLight++;
  }
  console.log('    packs with no room for a light pack: ' + noLight + ' of ' + d.packs.length);
});
t('a hand-made batch linked to a product offers only that product', () => {
  const d = require('../data.json');
  const sub = d.subs.find(s => s.code === 'PorkChipolatas');
  const o = R.offered(d.packs, sub);
  assert.strictEqual(o.linked, true);
  assert.deepStrictEqual(o.packs.map(p => p.name), ['Pork Chipolata Sausages 400g']);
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
console.log(n + ' checks passed');
