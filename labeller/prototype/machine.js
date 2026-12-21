// What the labeller does when something happens: a batch is chosen, a pack goes on the scale,
// a product is tapped, a label is taken. No screen code here, so it can be checked in Node
// (tools/test-machine.js). app.js draws whatever state this returns.
(function (root) {
  'use strict';
  var R = (typeof module !== 'undefined' && module.exports) ? require('./rules.js') : root.LabellerRules;

  var PACKAGING_G = 10; // [Assumed] the hub holds no packaging weights yet, so every pack uses 10 g

  // the "Start a run" screen, as it opens and as it is left after every run
  function initStart(by) {
    return {
      by: by || 'batch',      // start labelling by 'batch', 'species' or 'product'
      list: 'live',           // by batch: 'live' (in production), 'older' or 'none' (No batch)
      page: 0,                // null means "the page that shows what is chosen"
      sorts: { live: 'last', older: 'new', product: 'used' },
      sortOpen: false, searching: false, q: '',
      cls: null,              // by species: the species chosen
      packId: null,           // by product: the product chosen
      side: null, sidePage: 0, // the batch list beside a species or product: 'live', 'older', or null for whichever has batches
      none: null              // the class chosen for "No batch"
    };
  }

  function init() {
    return {
      screen: 'start',
      start: initStart(),
      made: {},      // "No batch" batches made by this station: { id: batch }
      started: {},   // older batches started here, which moves them back to "In production"
      openMaster: null,
      subId: null,
      run: null,
      scale: null,   // the pack on the pretend scale: { gross, done }
      weigh: null,   // what the weight card says about that pack
      printer: { mouth: null, waiting: null },
      roll: R.DEFAULT_ROLL,   // the size of roll the pretend printer says is loaded: 'main' or 'other'
      storageAsk: null,       // 'CH' or 'FR' while the "change to Fresh / back to Frozen" box is open
      autoTake: true,
      boxOn: true,
      box: { no: 1, n: 0, grams: 0 },
      seq: 0,
      log: [],       // every label "printed" in this prototype, newest first
      refPackId: null, // the product the pretend scale's quick buttons aim at
      ending: false,
      lastRun: null
    };
  }

  function set(s, patch) { var o = {}; var k; for (k in s) o[k] = s[k]; for (k in patch) o[k] = patch[k]; return o; }
  function setStart(s, patch) { return set(s, { start: set(s.start, patch) }); }
  // a batch from the hub, or a "No batch" one made here
  function subOf(db, s, id) { return db.subs[id] || s.made[id] || null; }
  function setRun(s, patch) { return set(s, { run: set(s.run, patch) }); }
  function labelNo(n) { var t = String(n); while (t.length < 6) t = '0' + t; return 'S1-' + t; }

  function newRun(subId) {
    // every run starts on Frozen [Ben, 21 Dec 2026]
    return { subId: subId, storage: 'FR', mode: 'auto', packId: null, tab: null, page: 0, sort: 'az', sortOpen: false,
      searching: false, q: '', stats: {}, order: [], labels: [], n: 0, grams: 0 };
  }

  // Weigh the pack on the scale as product packId and, if the rules allow, print its label.
  function evaluate(db, s, packId, at, force) {
    if (R.printerSlot(s.printer) === 'blocked') {
      return set(s, { weigh: { kind: 'blocked', packId: packId } });
    }
    var pack = db.packs[packId];
    // the wrong roll is in the printer: nothing prints, and the pack is weighed again once the roll is changed
    if (!R.rollOk(pack, s.roll)) return set(s, { weigh: { kind: 'roll', packId: packId, need: R.sizeOf(pack), have: s.roll } });
    var st = s.run.stats[packId] || { n: 0, grams: 0 };
    var d = R.decide(pack, s.scale.gross, PACKAGING_G, st);
    if (d.result === 'refuse') return set(s, { weigh: { kind: 'refused', packId: packId, d: d, avg: st.n ? st.grams / st.n : null } });
    if (d.result === 'over' && !force) return set(s, { weigh: { kind: 'over', packId: packId, d: d } });

    var slot = R.printerSlot(s.printer);
    var sub = subOf(db, s, s.run.subId);
    var label = { no: labelNo(s.seq + 1), packId: packId, name: pack.name, net: d.net, gross: d.gross,
      packaging: PACKAGING_G, batch: sub.code, at: at, box: s.boxOn ? s.box.no : null,
      storage: pack.st || 'FR', sku: pack.sku, fmt: R.formatOf(pack), date: R.labelDate(pack, at) };
    var stats = set(s.run.stats, {});
    stats[packId] = { n: st.n + 1, grams: st.grams + d.net };
    var order = s.run.order.indexOf(packId) < 0 ? s.run.order.concat([packId]) : s.run.order;
    var printer = slot === 'mouth' ? { mouth: label, waiting: null } : { mouth: s.printer.mouth, waiting: label };
    if (s.autoTake) printer = { mouth: null, waiting: null };
    var next = setRun(s, { stats: stats, order: order, labels: [label].concat(s.run.labels).slice(0, 50),
      n: s.run.n + 1, grams: s.run.grams + d.net });
    return set(next, {
      seq: s.seq + 1,
      log: [label].concat(s.log).slice(0, 500),
      printer: printer,
      box: s.boxOn ? { no: s.box.no, n: s.box.n + 1, grams: s.box.grams + d.net } : s.box,
      scale: { gross: s.scale.gross, done: true },
      weigh: { kind: d.result === 'printLight' ? 'light' : (d.result === 'over' ? 'overPrinted' : 'printed'),
        packId: packId, d: d, labelNo: label.no, avg: stats[packId].grams / stats[packId].n }
    });
  }

  function step(db, s, a) {
    switch (a.type) {
      case 'reset': return init();

      // ---- start screen
      case 'startBy':
        if (a.by === s.start.by) return s;
        return set(s, { start: initStart(a.by), subId: null, openMaster: null });
      case 'startList':
        return set(setStart(s, { list: a.list, page: 0, sortOpen: false, searching: false, q: '', none: null }), { subId: null, openMaster: null });
      case 'listPage': return setStart(s, { page: a.page });
      case 'startSortOpen': return setStart(s, { sortOpen: !s.start.sortOpen });
      case 'startSort': {
        var sorts = set(s.start.sorts, {});
        sorts[s.start.by === 'product' ? 'product' : s.start.list] = a.sort;
        return setStart(s, { sorts: sorts, sortOpen: false, page: 0 });
      }
      // searching batches from the "No batch" page goes back to the lists: there is nothing to search on it
      case 'startSearch': return setStart(s, { searching: true, q: '', sortOpen: false, page: 0, list: s.start.list === 'none' ? 'live' : s.start.list, none: null });
      case 'startSearchClose': return setStart(s, { searching: false, q: '', page: null });
      case 'startQ': return setStart(s, { q: a.q.slice(0, 30), page: 0 });
      case 'openMaster': {
        var open = s.openMaster === a.code ? null : a.code;
        var only = a.subIds && a.subIds.length === 1 ? a.subIds[0] : null;
        return set(setStart(s, { none: null }), { openMaster: open, subId: only && open ? only : s.subId });
      }
      // list and master are sent with a search result, so the list behind the search opens on it
      case 'selectSub': {
        var b = setStart(s, { none: null });
        if (s.start.by === 'batch' && s.start.searching) b = set(setStart(b, { searching: false, q: '', page: null, list: a.list || s.start.list }), { openMaster: a.master || null });
        return set(b, { subId: a.id });
      }
      case 'pickCls': return set(setStart(s, { cls: a.cls, side: null, sidePage: 0, none: null }), { subId: null, openMaster: null });
      case 'pickStartPack': {
        if (!db.packs[a.id]) return s;
        var was = s.start.searching;
        return set(setStart(s, { packId: a.id, side: null, sidePage: 0, none: null, searching: false, q: '', page: was ? null : s.start.page }), { subId: null, openMaster: null });
      }
      case 'side': return setStart(s, { side: a.side, sidePage: 0 });
      case 'sidePage': return setStart(s, { sidePage: a.page });
      case 'pickNone': {
        if (!R.noBatchClass(a.cls)) return s; // never for beef [Ben, 21 Dec 2026]
        var np = s.start.by === 'product' ? db.packs[s.start.packId] : null;
        if (np && (np.beef || np.cls !== a.cls)) return s;
        return set(setStart(s, { none: a.cls }), { subId: null, openMaster: null });
      }
      case 'start': {
        var made = s.made, id = s.subId;
        if (!id && s.start.none) {
          var code = R.noBatchCode(s.start.none, a.at);
          id = 'nb-' + code;
          // one code for each class each day: the first run of the day makes it, later ones use it again
          if (!made[id]) {
            var name = (db.clsNames && db.clsNames[s.start.none]) || s.start.none;
            made = set(made, {});
            made[id] = { id: id, code: code, master: null, cls: s.start.none, clsName: name, type: 'No batch', made: true, farm: null, breed: null, killed: null,
              created: R.dayIso(a.at), labels: 0, grams: 0, first: null, last: null, counts: {}, live: true };
          }
        }
        var chosenSub = id && (db.subs[id] || made[id]);
        if (!chosenSub) return s;
        var run = newRun(id), begun = set(s.started, {});
        begun[id] = true;
        // started by product: the run opens with that product chosen and its button in view
        var first = s.start.by === 'product' ? db.packs[s.start.packId] : null;
        if (first && (first.st || 'FR') === run.storage && !R.needsBatch(first, chosenSub) && R.offered(db.allPacks, chosenSub).packs.indexOf(first) >= 0) {
          run = set(run, { packId: first.id, tab: first.group || null, page: null });
        } else first = null;
        return set(s, { screen: 'run', run: run, made: made, started: begun, scale: null, weigh: null, refPackId: first ? first.id : null, ending: false, storageAsk: null, lastRun: null });
      }

      // ---- run screen: controls
      case 'mode': {
        if (!s.run || s.run.mode === a.mode) return s;
        var m = setRun(s, { mode: a.mode, packId: null });
        return set(m, { weigh: m.scale && !m.scale.done ? { kind: 'steady' } : null });
      }
      case 'tab': return setRun(s, { tab: a.tab, page: 0, sortOpen: false });
      case 'page': return setRun(s, { page: a.page });
      case 'sortOpen': return setRun(s, { sortOpen: !s.run.sortOpen });
      case 'sort': return setRun(s, { sort: a.sort, sortOpen: false, page: 0 });
      case 'searchOpen': return setRun(s, { searching: true, q: '', sortOpen: false, page: 0 });
      case 'searchClose': return setRun(s, { searching: false, q: '', page: 0 });
      case 'q': return setRun(s, { q: a.q.slice(0, 30), page: 0 });
      case 'boxOn': return set(s, { boxOn: a.on });

      // ---- fresh or frozen: a tap, then a confirm [Ben: assume Frozen, make it hard to change]
      case 'storageAsk': {
        if (!s.run || a.to === s.run.storage) return s;
        if (a.to === 'CH' && R.offeredFor(db.allPacks, subOf(db, s, s.run.subId), 'CH').fresh === 0) return s;
        return set(s, { storageAsk: a.to });
      }
      case 'storageCancel': return set(s, { storageAsk: null });
      case 'storageConfirm': {
        if (!s.run || !s.storageAsk) return s;
        var c = setRun(s, { storage: s.storageAsk, packId: null, tab: null, page: 0, searching: false, q: '', sortOpen: false });
        return set(c, { storageAsk: null, refPackId: null, weigh: c.scale && !c.scale.done ? { kind: 'steady' } : null });
      }

      // ---- the roll the pretend printer says is loaded
      case 'roll': {
        if (R.ROLLS.indexOf(a.roll) < 0) return s;
        var rl = set(s, { roll: a.roll });
        if (s.weigh && s.weigh.kind === 'roll') {
          var need = s.weigh.need;
          // no label fires by itself while hands are in the printer: the pack is put on, or its product tapped, again
          rl = set(rl, { weigh: need === a.roll ? { kind: 'rollDone', packId: s.weigh.packId, need: need } : { kind: 'roll', packId: s.weigh.packId, need: need, have: a.roll } });
        }
        return rl;
      }

      case 'pickPack': {
        var chosen = db.packs[a.id];
        if (!chosen || (chosen.st || 'FR') !== s.run.storage) return s; // a frozen pack cannot be labelled on Fresh, nor a fresh one on Frozen
        if (R.needsBatch(chosen, subOf(db, s, s.run.subId))) return s; // a pack containing beef is not labelled without a batch
        var p = setRun(s, { searching: false, q: '', sortOpen: false });
        p = set(p, { refPackId: a.id });
        if (p.run.mode === 'auto') p = setRun(p, { packId: a.id });
        if (p.scale && !p.scale.done) return evaluate(db, p, a.id, a.at, false);
        if (p.run.mode === 'manual') return set(p, { weigh: { kind: 'manualNoPack', packId: a.id } });
        return p;
      }

      // ---- pretend scale and printer
      case 'putOn': {
        if (!s.run) return s;
        var q = set(s, { scale: { gross: a.gross, done: false }, weigh: { kind: 'steady' } });
        if (q.run.mode === 'auto' && q.run.packId) return evaluate(db, q, q.run.packId, a.at, false);
        return q;
      }
      case 'takeOff': return set(s, { scale: null, weigh: null });
      case 'confirmOver':
        if (!s.weigh || s.weigh.kind !== 'over' || !s.scale || s.scale.done) return s;
        return evaluate(db, s, s.weigh.packId, a.at, true);
      case 'takeLabel': {
        if (!s.printer.mouth) return s;
        var t = set(s, { printer: R.takeLabel(s.printer) });
        if (t.weigh && t.weigh.kind === 'blocked' && t.scale && !t.scale.done) return evaluate(db, t, t.weigh.packId, a.at, false);
        return t;
      }
      case 'autoTake': return set(s, { autoTake: a.on, printer: a.on ? { mouth: null, waiting: null } : s.printer });

      // ---- ending a run
      case 'endAsk': return set(s, { ending: true });
      case 'endCancel': return set(s, { ending: false });
      case 'endConfirm': {
        var r = s.run, ran = r && subOf(db, s, r.subId), keep = s.made;
        // a "No batch" code that was never printed is dropped, so the list does not fill with empty ones
        if (ran && ran.made && !s.log.some(function (l) { return l.batch === ran.code; })) { keep = set(keep, {}); delete keep[ran.id]; }
        return set(s, { screen: 'start', start: initStart(), run: null, made: keep, scale: null, weigh: null, ending: false, storageAsk: null, subId: null, openMaster: null,
          lastRun: r ? { subId: r.subId, code: ran ? ran.code : '', n: r.n, grams: r.grams, products: r.order.length } : null });
      }
      default: return s;
    }
  }

  var api = { init: init, initStart: initStart, step: step, subOf: subOf, PACKAGING_G: PACKAGING_G };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LabellerMachine = api;
})(typeof window !== 'undefined' ? window : this);
