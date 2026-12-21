// Run with: node tools/test-machine.js
const assert = require('assert');
const M = require('../machine.js');
const db = { packs: { m: { name: 'Beef Mince 400g', target: 400, min: 388, max: 480, life: 550 }, d: { name: 'Diced Beef 430g', target: 430, min: 417, max: 516, life: 550 } },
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
t('ending a run gives its totals and the next run starts A to Z', () => { let s = go(started(), { type: 'sort', sort: 'used' }, { type: 'pickPack', id: 'm' }, on(405), on(410), { type: 'endAsk' }, { type: 'endConfirm' }); assert.strictEqual(s.screen, 'start'); assert.deepStrictEqual(s.lastRun, { subId: 's1', code: 'BEE-26-0003-01', n: 2, grams: 815, products: 1 }); s = go(s, { type: 'selectSub', id: 's1' }, { type: 'start' }); assert.strictEqual(s.run.sort, 'az'); assert.strictEqual(s.run.n, 0); assert.strictEqual(s.log.length, 2); });
t('a batch with one sub-batch is chosen in one tap', () => assert.strictEqual(go(M.init(), { type: 'openMaster', code: 'X', subIds: ['s1'] }).subId, 's1'));

// ---- fresh or frozen, and the roll in the printer
const db2 = { allPacks: [], packs: {
    m: { id: 'm', name: 'Beef Mince 400g', product: 'Beef Mince', cls: 'BEE', sku: 'BEE-MINCE-00400-FR-R', st: 'FR', fmt: 9, life: 550, target: 400, min: 388, max: 480 },
    mc: { id: 'mc', name: 'Beef Mince 400g', product: 'Beef Mince', cls: 'BEE', sku: 'BEE-MINCE-00400-CH-R', st: 'CH', fmt: 9, life: 7, target: 400, min: 388, max: 480 },
    d: { id: 'd', name: 'Diced Beef 430g', product: 'Diced Beef', cls: 'BEE', sku: 'BEE-DICED-00430-FR-R', st: 'FR', fmt: 10, life: 550, target: 430, min: 417, max: 516 },
    p: { id: 'p', name: 'Pork Loin Steaks 400g', product: 'Pork Loin Steaks', cls: 'POR', sku: 'POR-LOINS-00400-FR-R', st: 'FR', fmt: 8, life: 550, target: 400, min: 388, max: 480 } },
  subs: { s1: { code: 'BEE-26-0003-01', cls: 'BEE' }, s2: { code: '0000771707', cls: 'POR' } } };
db2.allPacks = Object.keys(db2.packs).map(k => db2.packs[k]);
const go2 = (s, ...acts) => acts.reduce((st, a) => M.step(db2, st, Object.assign({ at: new Date(2026, 11, 21, 10).getTime() }, a)), s);
const run2 = (sub, roll) => go2(M.init(), { type: 'roll', roll: roll || 'main' }, { type: 'selectSub', id: sub }, { type: 'start' });

t('every run starts on Frozen', () => assert.strictEqual(run2('s1').run.storage, 'FR'));
t('a frozen label carries the frozen SKU and a best before date', () => {
  const s = go2(run2('s1'), { type: 'pickPack', id: 'm' }, on(405));
  assert.strictEqual(s.log[0].storage, 'FR'); assert.strictEqual(s.log[0].sku, 'BEE-MINCE-00400-FR-R');
  assert.deepStrictEqual(s.log[0].date, { word: 'Best before', iso: '2028-06-23' });
});
t('switching to Fresh takes a tap and a confirm', () => {
  let s = go2(run2('s1'), { type: 'storageAsk', to: 'CH' });
  assert.strictEqual(s.run.storage, 'FR'); assert.strictEqual(s.storageAsk, 'CH');
  assert.strictEqual(go2(s, { type: 'storageCancel' }).run.storage, 'FR');
  s = go2(s, { type: 'storageConfirm' });
  assert.strictEqual(s.run.storage, 'CH'); assert.strictEqual(s.storageAsk, null);
});
t('Fresh cannot be switched on for a batch with no fresh pack', () => {
  const s = go2(run2('s2'), { type: 'storageAsk', to: 'CH' }, { type: 'storageConfirm' });
  assert.strictEqual(s.storageAsk, null); assert.strictEqual(s.run.storage, 'FR');
});
t('on Fresh the label carries the chilled SKU and a use-by date', () => {
  const s = go2(run2('s1'), { type: 'storageAsk', to: 'CH' }, { type: 'storageConfirm' }, { type: 'pickPack', id: 'mc' }, on(405));
  assert.strictEqual(s.weigh.kind, 'printed'); assert.strictEqual(s.log[0].storage, 'CH');
  assert.strictEqual(s.log[0].sku, 'BEE-MINCE-00400-CH-R'); assert.deepStrictEqual(s.log[0].date, { word: 'Use by', iso: '2026-12-28' });
});
t('a frozen pack cannot be labelled on Fresh, nor a fresh pack on Frozen', () => {
  let s = go2(run2('s1'), on(405), { type: 'pickPack', id: 'mc' });
  assert.strictEqual(s.log.length, 0); assert.strictEqual(s.weigh.kind, 'steady');
  s = go2(run2('s1'), { type: 'storageAsk', to: 'CH' }, { type: 'storageConfirm' }, on(405), { type: 'pickPack', id: 'm' });
  assert.strictEqual(s.log.length, 0);
});
t('switching storage drops the product chosen for Automatic', () => {
  const s = go2(run2('s1'), { type: 'pickPack', id: 'm' }, { type: 'storageAsk', to: 'CH' }, { type: 'storageConfirm' }, on(405));
  assert.strictEqual(s.run.packId, null); assert.strictEqual(s.weigh.kind, 'steady'); assert.strictEqual(s.log.length, 0);
});
t('fresh and frozen packs of one product keep separate averages', () => {
  const s = go2(run2('s1'), { type: 'pickPack', id: 'm' }, on(450), on(450), { type: 'storageAsk', to: 'CH' }, { type: 'storageConfirm' }, { type: 'pickPack', id: 'mc' }, on(395));
  assert.strictEqual(s.weigh.kind, 'refused'); assert.strictEqual(s.run.stats.m.n, 2); assert.strictEqual(s.run.stats.mc, undefined);
});
t('the next run starts on Frozen again', () => {
  const s = go2(run2('s1'), { type: 'storageAsk', to: 'CH' }, { type: 'storageConfirm' }, { type: 'endAsk' }, { type: 'endConfirm' }, { type: 'selectSub', id: 's1' }, { type: 'start' });
  assert.strictEqual(s.run.storage, 'FR');
});
t('mince (format 9) and diced beef (format 10) print one after the other with no roll change', () => {
  const s = go2(run2('s1'), { type: 'pickPack', id: 'm' }, on(405), { type: 'pickPack', id: 'd' }, on(440));
  assert.deepStrictEqual(s.log.map(l => l.fmt), [10, 9]); assert.strictEqual(s.run.n, 2);
});
t('wrong size of roll: nothing prints and the station says which roll to load', () => {
  const s = go2(run2('s1', 'other'), { type: 'pickPack', id: 'd' }, on(440));
  assert.strictEqual(s.weigh.kind, 'roll'); assert.strictEqual(s.weigh.need, 'main'); assert.strictEqual(s.weigh.have, 'other');
  assert.strictEqual(s.log.length, 0); assert.strictEqual(s.run.n, 0);
});
t('changing the roll prints nothing by itself; the pack prints when put on again', () => {
  let s = go2(run2('s1', 'other'), { type: 'pickPack', id: 'd' }, on(440), { type: 'roll', roll: 'main' });
  assert.strictEqual(s.weigh.kind, 'rollDone'); assert.strictEqual(s.log.length, 0);
  s = go2(s, on(440));
  assert.strictEqual(s.weigh.kind, 'printed'); assert.strictEqual(s.log[0].fmt, 10);
});
t('manual: after the roll is changed, tapping the product again prints', () => {
  let s = go2(run2('s1', 'other'), { type: 'mode', mode: 'manual' }, on(440), { type: 'pickPack', id: 'd' });
  assert.strictEqual(s.weigh.kind, 'roll');
  s = go2(s, { type: 'roll', roll: 'main' }, { type: 'pickPack', id: 'd' });
  assert.strictEqual(s.weigh.kind, 'printed'); assert.strictEqual(s.log.length, 1);
});
t('a roll the station does not know is ignored', () => assert.strictEqual(go2(run2('s1'), { type: 'roll', roll: 10 }).roll, 'main'));
t('a pack with no shelf life in the hub is never labelled', () => {
  db2.packs.n = { id: 'n', name: 'Delmonico Steak 190g', product: 'Delmonico Steak', cls: 'BEE', sku: 'BEE-DELMO-00190-FR-R', st: 'FR', fmt: null, life: null, target: 190, min: 181, max: 228 };
  const s = go2(run2('s1'), { type: 'pickPack', id: 'n' }, on(195));
  assert.strictEqual(s.weigh.kind, 'refused'); assert.strictEqual(s.weigh.d.reason, 'noShelfLife'); assert.strictEqual(s.log.length, 0);
});
t('the roll stays as it is from one run to the next', () => {
  const s = go2(run2('s1', 'other'), { type: 'endAsk' }, { type: 'endConfirm' }, { type: 'selectSub', id: 's1' }, { type: 'start' });
  assert.strictEqual(s.roll, 'other');
});

// ---- slice 2: the other ways to start a run
const db3 = { clsNames: { BEE: 'Beef', POR: 'Pork', BUR: 'Burgers' },
  packs: { pc: { id: 'pc', name: 'Pork Chops 250g', product: 'Pork Chops', cls: 'POR', group: 'Chops and steaks', st: 'FR', target: 250, min: 241, max: 300, life: 550 },
    bb: { id: 'bb', name: 'Beef Burgers 230g', product: 'Beef Burgers', cls: 'BUR', group: null, st: 'FR', beef: true, target: 230, min: 221, max: 276, life: 550 },
    vb: { id: 'vb', name: 'Venison Burgers 220g', product: 'Venison Burgers', cls: 'BUR', group: null, st: 'FR', target: 220, min: 211, max: 264, life: 550 },
    dm: { id: 'dm', name: 'Beef Mince 400g', product: 'Beef Mince', cls: 'BEE', group: 'Mince', st: 'FR', target: 400, min: 388, max: 480, life: 550 } },
  subs: { p1: { id: 'p1', code: 'POR-1', cls: 'POR', labels: 0, counts: {} }, b1: { id: 'b1', code: 'BeefBurgers', cls: 'BUR', labels: 0, counts: {}, products: ['bb'] } } };
db3.allPacks = Object.values(db3.packs);
const T = new Date(2026, 11, 21, 10).getTime(), DAY = 86400000;
const go3 = (s, ...acts) => acts.reduce((st, a) => M.step(db3, st, Object.assign({ at: T }, a)), s);
const none = (cls) => [{ type: 'startList', list: 'none' }, { type: 'pickNone', cls }, { type: 'start' }];

t('no batch: the station makes the code from the class and the date, and the label carries it', () => {
  const s = go3(M.init(), ...none('POR'), { type: 'pickPack', id: 'pc' }, on(255));
  assert.strictEqual(s.run.subId, 'nb-POR-211226'); assert.strictEqual(s.log[0].batch, 'POR-211226');
});
t('no batch: the same code is used all day, and the next day has its own', () => {
  let s = go3(M.init(), ...none('POR'), { type: 'pickPack', id: 'pc' }, on(255), { type: 'endConfirm' }, ...none('POR'));
  assert.strictEqual(Object.keys(s.made).length, 1);
  s = go3(s, { type: 'endConfirm' }, { type: 'startList', list: 'none' }, { type: 'pickNone', cls: 'POR' }, { type: 'start', at: T + DAY });
  assert.strictEqual(s.run.subId, 'nb-POR-221226');
});
t('no batch: beef cannot be chosen, and nothing starts', () => assert.strictEqual(go3(M.init(), ...none('BEE')).screen, 'start'));
t('no batch: a pack containing beef is not labelled, others in its group are', () => {
  let s = go3(M.init(), ...none('BUR'), { type: 'pickPack', id: 'bb' }, on(235)); assert.strictEqual(s.log.length, 0); assert.strictEqual(s.run.packId, null);
  s = go3(s, { type: 'pickPack', id: 'vb' }); assert.strictEqual(s.log[0].batch, 'BUR-211226');
});
t('beef burgers are labelled as usual from their own batch', () => assert.strictEqual(go3(M.init(), { type: 'selectSub', id: 'b1' }, { type: 'start' }, { type: 'pickPack', id: 'bb' }, on(235)).log.length, 1));
t('no batch: a code that was never printed is dropped, one that was is kept', () => {
  assert.deepStrictEqual(go3(M.init(), ...none('POR'), { type: 'endConfirm' }).made, {});
  assert.ok(go3(M.init(), ...none('POR'), { type: 'pickPack', id: 'pc' }, on(255), { type: 'endConfirm' }).made['nb-POR-211226']);
});
t('choosing a batch clears "No batch", and the other way round', () => {
  let s = go3(M.init(), { type: 'startList', list: 'none' }, { type: 'pickNone', cls: 'POR' }, { type: 'selectSub', id: 'p1' }); assert.strictEqual(s.start.none, null); assert.strictEqual(s.subId, 'p1');
  s = go3(s, { type: 'pickNone', cls: 'POR' }); assert.strictEqual(s.subId, null);
});
t('started by product: the run opens with it chosen and the first steady pack prints', () => {
  const s = go3(M.init(), { type: 'startBy', by: 'product' }, { type: 'pickStartPack', id: 'pc' }, { type: 'selectSub', id: 'p1' }, { type: 'start' }, on(255));
  assert.strictEqual(s.run.packId, 'pc'); assert.strictEqual(s.run.tab, 'Chops and steaks'); assert.strictEqual(s.log[0].name, 'Pork Chops 250g'); assert.strictEqual(s.log[0].batch, 'POR-1');
});
t('started by product: a product the batch does not offer is not chosen', () => {
  const s = go3(M.init(), { type: 'startBy', by: 'product' }, { type: 'pickStartPack', id: 'pc' }, { type: 'selectSub', id: 'b1' }, { type: 'start' });
  assert.strictEqual(s.run.packId, null);
});
t('started by product with "No batch": not for a product containing beef', () => {
  let s = go3(M.init(), { type: 'startBy', by: 'product' }, { type: 'pickStartPack', id: 'bb' }, { type: 'pickNone', cls: 'BUR' }, { type: 'start' }); assert.strictEqual(s.screen, 'start');
  s = go3(M.init(), { type: 'startBy', by: 'product' }, { type: 'pickStartPack', id: 'vb' }, { type: 'pickNone', cls: 'BUR' }, { type: 'start' }); assert.strictEqual(s.run.packId, 'vb'); assert.strictEqual(s.run.subId, 'nb-BUR-211226');
});
t('changing species, product or way of starting clears the batch chosen', () => {
  for (const a of [{ type: 'pickCls', cls: 'POR' }, { type: 'pickStartPack', id: 'vb' }, { type: 'startBy', by: 'species' }, { type: 'startList', list: 'older' }])
    assert.strictEqual(go3(M.init(), { type: 'selectSub', id: 'p1' }, a).subId, null, a.type);
});
t('picking a search result closes the search and opens the list it is on', () => {
  const s = go3(M.init(), { type: 'startSearch' }, { type: 'startQ', q: 'por' }, { type: 'selectSub', id: 'p1', list: 'older', master: null });
  assert.strictEqual(s.start.searching, false); assert.strictEqual(s.start.list, 'older'); assert.strictEqual(s.start.page, null); assert.strictEqual(s.subId, 'p1');
});
t('after a run the start screen opens on batches in production again', () => {
  const s = go3(M.init(), { type: 'startBy', by: 'species' }, { type: 'pickCls', cls: 'POR' }, { type: 'selectSub', id: 'p1' }, { type: 'start' }, { type: 'endConfirm' });
  assert.deepStrictEqual(s.start, M.initStart()); assert.ok(s.started.p1);
});
console.log(n + ' checks passed');
