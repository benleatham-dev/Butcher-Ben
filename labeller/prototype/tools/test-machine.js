// Run with: node tools/test-machine.js
const assert = require('assert');
const M = require('../machine.js');
const db = { packs: { m: { name: 'Beef Mince 400g', target: 400, min: 388, max: 480 }, d: { name: 'Diced Beef 430g', target: 430, min: 417, max: 516 } },
  subs: { s1: { code: 'BEE-26-0003-01' } } };
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok  ' + name); };
const go = (s, ...acts) => acts.reduce((st, a) => M.step(db, st, Object.assign({ at: 1000 }, a)), s);
const started = () => go(M.init(), { type: 'selectSub', id: 's1' }, { type: 'start' });
const on = (net) => ({ type: 'putOn', gross: net + 10 });

t('nothing starts without a batch', () => assert.strictEqual(go(M.init(), { type: 'start' }).screen, 'start'));
t('a run opens in Automatic with no product and A to Z order', () => { const s = started(); assert.strictEqual(s.run.mode, 'auto'); assert.strictEqual(s.run.packId, null); assert.strictEqual(s.run.sort, 'az'); });
t('automatic: a pack with no product chosen waits', () => { const s = go(started(), on(405)); assert.strictEqual(s.weigh.kind, 'steady'); assert.strictEqual(s.log.length, 0); });
t('automatic: choosing the product prints the waiting pack', () => { const s = go(started(), on(405), { type: 'pickPack', id: 'm' }); assert.strictEqual(s.weigh.kind, 'printed'); assert.strictEqual(s.log[0].net, 405); assert.strictEqual(s.log[0].batch, 'BEE-26-0003-01'); });
t('automatic: every following pack prints as that product', () => { const s = go(started(), { type: 'pickPack', id: 'm' }, on(405), on(410), on(400)); assert.strictEqual(s.run.n, 3); assert.strictEqual(s.run.grams, 1215); assert.strictEqual(s.run.stats.m.n, 3); });
t('one pack prints one label, even if the product is tapped again', () => { const s = go(started(), { type: 'pickPack', id: 'm' }, on(405), { type: 'pickPack', id: 'm' }, { type: 'pickPack', id: 'd' }); assert.strictEqual(s.log.length, 1); });
t('label numbers count up and never repeat', () => { const s = go(started(), { type: 'pickPack', id: 'm' }, on(405), on(410)); assert.deepStrictEqual(s.log.map(l => l.no), ['S1-000002', 'S1-000001']); });
t('under the minimum: no label, counts unchanged', () => { const s = go(started(), { type: 'pickPack', id: 'm' }, on(380)); assert.strictEqual(s.weigh.kind, 'refused'); assert.strictEqual(s.run.n, 0); assert.strictEqual(s.log.length, 0); });
t('a refused pack can be topped up and weighed again', () => { const s = go(started(), { type: 'pickPack', id: 'm' }, on(380), on(405)); assert.strictEqual(s.weigh.kind, 'printed'); assert.strictEqual(s.run.n, 1); });
t('light pack refused first, allowed once the average has room', () => { let s = go(started(), { type: 'pickPack', id: 'm' }, on(395)); assert.strictEqual(s.weigh.d.reason, 'averageLow'); s = go(s, on(410), on(395)); assert.strictEqual(s.weigh.kind, 'light'); assert.strictEqual(s.run.n, 2); });
t('the average is kept for each product separately', () => { const s = go(started(), { type: 'pickPack', id: 'd' }, on(450), on(450), { type: 'pickPack', id: 'm' }, on(395)); assert.strictEqual(s.weigh.kind, 'refused'); });
t('over the maximum waits for a tap, then prints', () => { let s = go(started(), { type: 'pickPack', id: 'm' }, on(485)); assert.strictEqual(s.weigh.kind, 'over'); assert.strictEqual(s.log.length, 0); s = go(s, { type: 'confirmOver' }); assert.strictEqual(s.weigh.kind, 'overPrinted'); assert.strictEqual(s.log.length, 1); s = go(s, { type: 'confirmOver' }); assert.strictEqual(s.log.length, 1); });
t('manual: the pack waits for a tap, and the product is not kept', () => { let s = go(started(), { type: 'mode', mode: 'manual' }, on(405)); assert.strictEqual(s.weigh.kind, 'steady'); s = go(s, { type: 'pickPack', id: 'm' }); assert.strictEqual(s.weigh.kind, 'printed'); s = go(s, on(440)); assert.strictEqual(s.weigh.kind, 'steady'); s = go(s, { type: 'pickPack', id: 'd' }); assert.strictEqual(s.log[0].name, 'Diced Beef 430g'); assert.strictEqual(s.run.order.length, 2); });
t('manual: tapping a product with nothing on the scale prints nothing', () => { const s = go(started(), { type: 'mode', mode: 'manual' }, { type: 'pickPack', id: 'm' }); assert.strictEqual(s.weigh.kind, 'manualNoPack'); assert.strictEqual(s.log.length, 0); });
t('labels left in the printer: second waits, third pack is not weighed', () => {
  let s = go(started(), { type: 'autoTake', on: false }, { type: 'pickPack', id: 'm' }, on(405), on(410));
  assert.strictEqual(s.printer.mouth.no, 'S1-000001'); assert.strictEqual(s.printer.waiting.no, 'S1-000002');
  s = go(s, on(415)); assert.strictEqual(s.weigh.kind, 'blocked'); assert.strictEqual(s.run.n, 2);
  s = go(s, { type: 'takeLabel' }); assert.strictEqual(s.weigh.kind, 'printed'); assert.strictEqual(s.run.n, 3);
  assert.strictEqual(s.printer.mouth.no, 'S1-000002'); assert.strictEqual(s.printer.waiting.no, 'S1-000003');
});
t('labels print in the order the packs were weighed', () => { let s = go(started(), { type: 'autoTake', on: false }, { type: 'pickPack', id: 'm' }, on(405), on(410), { type: 'takeLabel' }, { type: 'takeLabel' }); assert.strictEqual(s.printer.mouth, null); assert.deepStrictEqual(s.log.map(l => l.no), ['S1-000002', 'S1-000001']); });
t('packs count into the open box while Box is on', () => { let s = go(started(), { type: 'pickPack', id: 'm' }, on(405), { type: 'boxOn', on: false }, on(410)); assert.strictEqual(s.box.n, 1); assert.strictEqual(s.log[0].box, null); assert.strictEqual(s.log[1].box, 1); });
t('search closes when a product is chosen', () => { const s = go(started(), { type: 'searchOpen' }, { type: 'q', q: 'min' }, { type: 'pickPack', id: 'm' }); assert.strictEqual(s.run.searching, false); assert.strictEqual(s.run.packId, 'm'); });
t('ending a run gives its totals and the next run starts A to Z', () => { let s = go(started(), { type: 'sort', sort: 'used' }, { type: 'pickPack', id: 'm' }, on(405), on(410), { type: 'endAsk' }, { type: 'endConfirm' }); assert.strictEqual(s.screen, 'start'); assert.deepStrictEqual(s.lastRun, { subId: 's1', n: 2, grams: 815, products: 1 }); s = go(s, { type: 'selectSub', id: 's1' }, { type: 'start' }); assert.strictEqual(s.run.sort, 'az'); assert.strictEqual(s.run.n, 0); assert.strictEqual(s.log.length, 2); });
t('a batch with one sub-batch is chosen in one tap', () => assert.strictEqual(go(M.init(), { type: 'openMaster', code: 'X', subIds: ['s1'] }).subId, 's1'));
console.log(n + ' checks passed');
