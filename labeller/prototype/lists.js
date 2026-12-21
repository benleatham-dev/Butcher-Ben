// The lists on "Start a run": batches in production, older batches, species, products and "No batch".
// No screen code here, so it can be checked in Node (tools/test-lists.js). app.js draws what these return.
(function (root) {
  'use strict';
  var R = (typeof module !== 'undefined' && module.exports) ? require('./rules.js') : root.LabellerRules;

  // Species first, then made products, as on the signed-off drawings 1b and 1e.
  var CLASS_ORDER = ['BEE', 'POR', 'CHI', 'LAM', 'MUT', 'TUR', 'GOO', 'DUC', 'VEN', 'GAM', 'SAU', 'CUR', 'RDY', 'BUR', 'PRE', 'PIE', 'FAT', 'STK', 'BOX'];
  function classRank(c) { var i = CLASS_ORDER.indexOf(c); return i < 0 ? 99 : i; }
  function byName(a, b) { return a.name.localeCompare(b.name, 'en-GB', { numeric: true, sensitivity: 'base' }); }

  // What this prototype has printed, by batch code: { code: { n, by: { packId: [packs, grams] }, last } }
  function printed(log) {
    var out = {};
    log.forEach(function (l) {
      var e = out[l.batch] || (out[l.batch] = { n: 0, by: {}, last: 0 });
      e.n += 1; if (l.at > e.last) e.last = l.at;
      var c = e.by[l.packId] || (e.by[l.packId] = [0, 0]);
      c[0] += 1; c[1] += l.net;
    });
    return out;
  }

  // Every open batch, sub-batches grouped under their batch.
  // live: in production, that is labelled or opened in the last 7 days, or started here since. [Ben, 21 Dec 2026]
  // The old catch-all NOBATCH batches are left off. A "No batch" code shows only on its own day, so that
  // yesterday's code cannot be printed today.
  function entries(allSubs, s, nowMs) {
    var today = R.dayIso(nowMs), done = printed(s.log), out = [], masters = {};
    var made = Object.keys(s.made).map(function (k) { return s.made[k]; }).filter(function (x) { return x.created === today; });
    allSubs.concat(made).forEach(function (sub) {
      if (!sub.cls || /NOBATCH$/i.test(sub.code)) return;
      var ex = done[sub.code], n = sub.labels + (ex ? ex.n : 0);
      var last = ex ? R.dayIso(ex.last) : sub.last, live = !!(sub.live || s.started[sub.id]);
      if (!sub.master) {
        out.push({ m: false, key: sub.id, code: sub.code, sub: sub, subs: [sub], cls: sub.cls, clsName: sub.clsName, farm: sub.farm, killed: sub.killed,
          labels: n, last: last, lastAt: ex ? ex.last : 0, created: sub.created, live: live });
        return;
      }
      var m = masters[sub.master];
      if (!m) {
        m = masters[sub.master] = { m: true, key: 'm-' + sub.master, code: sub.master, subs: [], cls: sub.cls, clsName: sub.clsName, farm: sub.farm, killed: sub.killed,
          labels: 0, last: null, lastAt: 0, created: sub.created, live: false };
        out.push(m);
      }
      m.subs.push(sub); m.labels += n; m.live = m.live || live;
      if (last && (!m.last || last > m.last)) m.last = last;
      if (ex && ex.last > m.lastAt) m.lastAt = ex.last;
      if (sub.created > m.created) m.created = sub.created;
    });
    return out;
  }

  // 'last': last labelled first. 'new': newest batch first.
  function sorted(list, how) {
    function created(a, b) { return a.created === b.created ? 0 : a.created < b.created ? 1 : -1; }
    function last(a, b) { var x = a.last || '', y = b.last || ''; return x === y ? b.lastAt - a.lastAt : x < y ? 1 : -1; }
    return list.slice().sort(function (a, b) {
      return (how === 'new' ? created(a, b) || last(a, b) : last(a, b) || created(a, b)) || a.code.localeCompare(b.code, 'en-GB', { numeric: true });
    });
  }

  function squash(t) { return (t || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function words(q) { return q.toLowerCase().split(' ').filter(Boolean); }

  // A batch matches on its number, farm, breed or species, or on the name of a product it offers.
  // Every word typed must be found, all in the batch's details or all in one product name.
  function searchBatches(list, q, allPacks) {
    var ws = words(q);
    if (!ws.length) return [];
    return list.filter(function (e) {
      var about = [e.code].concat(e.subs.map(function (x) { return x.code; }), e.farm, e.clsName, e.subs.map(function (x) { return x.breed; })).map(squash).join('|');
      if (ws.every(function (w) { return about.indexOf(w) >= 0; })) return true;
      // a hand-made batch with no product link yet is not matched on products: it is not known what it holds
      return e.subs.some(function (sub) {
        if (sub.products && !sub.products.length) return false;
        return R.offered(allPacks, sub).packs.some(function (p) { var n = p.name.toLowerCase(); return ws.every(function (w) { return n.indexOf(w) >= 0; }); });
      });
    });
  }
  function searchPacks(packs, q) {
    var ws = words(q);
    return ws.length ? packs.filter(function (p) { var n = p.name.toLowerCase(); return ws.every(function (w) { return n.indexOf(w) >= 0; }); }) : [];
  }

  // The species list: classes with an open batch and something to label. [Agreed in the intent note, 21 Dec 2026]
  function species(classes, list, allPacks) {
    return classes.map(function (c) {
      var mine = list.filter(function (e) { return e.cls === c.code; });
      return { code: c.code, name: c.name, n: mine.length, packs: allPacks.some(function (p) { return p.cls === c.code; }) };
    }).filter(function (c) { return c.n && c.packs; }).sort(function (a, b) { return classRank(a.code) - classRank(b.code); });
  }

  // The products to start by: the frozen packs, because every run starts on Frozen.
  function startPacks(allPacks, how, done) {
    var used = {};
    Object.keys(done).forEach(function (code) { var by = done[code].by; Object.keys(by).forEach(function (id) { used[id] = (used[id] || 0) + by[id][0]; }); });
    var n = function (p) { return p.used + (used[p.id] || 0); };
    return allPacks.filter(function (p) { return !R.isFresh(p); }).sort(how === 'az' ? byName : function (a, b) { return n(b) - n(a) || byName(a, b); });
  }

  // The batches a product can come from: those that offer it on the labelling screen.
  function batchesFor(list, pack, allPacks) {
    return list.filter(function (e) {
      return e.subs.some(function (sub) { return !R.needsBatch(pack, sub) && R.offered(allPacks, sub).packs.some(function (p) { return p.id === pack.id; }); });
    });
  }

  // What "No batch" can be used for: not beef [Ben], and only classes with a frozen pack switched on.
  function noBatchClasses(classes, allPacks) {
    return classes.filter(function (c) {
      return R.noBatchClass(c.code) && allPacks.some(function (p) { return p.cls === c.code && !R.isFresh(p) && !p.beef; });
    }).sort(function (a, b) { return classRank(a.code) - classRank(b.code); });
  }

  var api = { printed: printed, entries: entries, sorted: sorted, searchBatches: searchBatches, searchPacks: searchPacks, species: species,
    startPacks: startPacks, batchesFor: batchesFor, noBatchClasses: noBatchClasses, byName: byName };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LabellerLists = api;
})(typeof window !== 'undefined' ? window : this);
