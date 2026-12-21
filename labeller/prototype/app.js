// Labeller prototype, slice 1: pick a batch in production, label packs with a pretend scale, end the run.
// The screens follow the signed-off drawings 1a, 2, 3 and 5 on the "Labeller screens" canvas.
// Added 21 Dec 2026 after Ben's request: a Frozen/Fresh control and a check on the roll in the printer.
// The rules are in rules.js and the run logic in machine.js; this file only draws the state.
(function () {
  'use strict';
  var React = window.React, ReactDOM = window.ReactDOM;
  var html = window.htm.bind(React.createElement);
  var UI = window.BBInternal, R = window.LabellerRules, M = window.LabellerMachine;
  var STORE_KEY = 'bb-labeller-prototype-1';
  var ICON = 24;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // "flex: none; gap: 4px" -> { flex: 'none', gap: '4px' }, so the drawings' styles can be reused as written
  var stCache = {};
  function st(css) {
    if (stCache[css]) return stCache[css];
    var o = {};
    css.split(';').forEach(function (part) {
      var i = part.indexOf(':'); if (i < 0) return;
      var k = part.slice(0, i).trim(), v = part.slice(i + 1).trim();
      if (!k) return;
      if (k.indexOf('--') !== 0) k = k.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
      o[k] = v;
    });
    return (stCache[css] = o);
  }
  function fmtDate(iso, snapshot) {
    if (!iso) return '';
    if (iso === snapshot) return 'today';
    var p = iso.split('-');
    return Number(p[2]) + ' ' + MONTHS[Number(p[1]) - 1] + ' ' + p[0];
  }
  function fmtTime(ms) {
    var d = new Date(ms), z = function (n) { return (n < 10 ? '0' : '') + n; };
    return z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds());
  }
  function kgTotal(grams) { return (grams / 1000).toFixed(2) + ' kg'; }
  function plural(n, one, many) { return n.toLocaleString('en-GB') + ' ' + (n === 1 ? one : many); }
  // Labels this prototype has printed for one sub-batch, on top of the hub copy: { packId: [packs, grams] }
  function printedFor(s, sub) {
    var out = { n: 0, by: {} };
    s.log.forEach(function (l) {
      if (l.batch !== sub.code) return;
      out.n += 1;
      var c = out.by[l.packId] || (out.by[l.packId] = [0, 0]);
      c[0] += 1; c[1] += l.net;
    });
    return out;
  }
  function byName(a, b) { return a.name.localeCompare(b.name, 'en-GB', { numeric: true, sensitivity: 'base' }); }

  function Icon(name) { return html`<${UI.Icon} name=${name} size=${ICON} />`; }
  function Pill(tone, text, dot) { return html`<${UI.StatusPill} tone=${tone} dot=${!!dot}>${text}<//>`; }
  function Btn(text, opts) {
    opts = opts || {};
    return html`<div style=${st('flex: none')}><${UI.Button} variant=${opts.variant || 'secondary'} icon=${opts.icon} disabled=${!!opts.disabled}
      disabledReason=${opts.reason} onClick=${opts.onClick}>${text}<//></div>`;
  }
  var LATER = 'Not built yet. It comes in a later slice.';
  // how each size of roll is named on screen, until the sizes in mm are known
  var ROLL = { main: { the: 'the main roll', a: 'main size', load: 'Main roll loaded' }, other: { the: 'a different roll', a: 'a different size', load: 'A different roll loaded' } };

  // ---------------------------------------------------------------- data
  function buildDb(DATA) {
    var db = { packs: {}, subs: {}, snapshot: DATA.snapshot, groupOrder: DATA.groupOrder, allPacks: DATA.packs, entries: [] };
    DATA.packs.forEach(function (p) { db.packs[p.id] = p; });
    DATA.subs.forEach(function (s) { db.subs[s.id] = s; });
    // "In production": labelled or opened in the last 7 days. The old catch-all NOBATCH batches are left off.
    var live = DATA.subs.filter(function (s) { return s.live && s.cls && !/NOBATCH$/i.test(s.code); });
    var masters = {};
    live.forEach(function (s) {
      if (s.master) {
        var m = masters[s.master];
        if (!m) { m = masters[s.master] = { m: true, code: s.master, cls: s.cls, clsName: s.clsName, farm: s.farm, killed: s.killed, subs: [], labels: 0, last: null, created: s.created }; db.entries.push(m); }
        m.subs.push(s); m.labels += s.labels;
        if (s.last && (!m.last || s.last > m.last)) m.last = s.last;
      } else {
        db.entries.push({ m: false, code: s.code, sub: s, last: s.last, created: s.created });
      }
    });
    db.entries.sort(function (a, b) {
      if ((a.last || '') !== (b.last || '')) return (a.last || '') < (b.last || '') ? 1 : -1;
      if (a.created !== b.created) return a.created < b.created ? 1 : -1;
      return a.code.localeCompare(b.code);
    });
    return db;
  }

  // ---------------------------------------------------------------- shared bars
  function TopBar(s) {
    var roll = ' · Roll: ' + ROLL[s.roll].a;
    var printer = s.printer.mouth ? Pill('warning', 'Pretend printer: take the label' + roll, true) : Pill('success', 'Pretend printer: Ready' + roll, true);
    return html`<div style=${st('height: 56px; flex: none; display: flex; align-items: center; gap: var(--space-4); padding: 0 var(--space-5); background: var(--surface); border-bottom: 1px solid var(--line)')}>
      <span class="section-title">Labeller</span>
      <span class="body muted">Station 1</span>
      <div style=${st('flex-grow: 1')}></div>
      ${printer}
      ${Pill('neutral', 'Prototype: nothing is sent to the hub')}
      <${UI.UserChip} name="Sam Hartley" />
    </div>`;
  }

  // ---------------------------------------------------------------- start screen (drawing 1a)
  function subDetail(db, sub, fresh) {
    var bits = [];
    if (sub.type === 'Manual') bits.push('Hand-made');
    else if (sub.farm) bits.push(sub.farm);
    if (sub.killed) bits.push('killed ' + fmtDate(sub.killed, db.snapshot));
    bits.push(fresh ? 'last labelled today' : sub.last ? 'last labelled ' + fmtDate(sub.last, db.snapshot) : 'nothing labelled yet');
    return bits.join(' · ');
  }
  function StartScreen(props) {
    var s = props.s, db = props.db, act = props.act;
    var rows = [];
    db.entries.forEach(function (e) {
      if (e.m) {
        var open = s.openMaster === e.code;
        rows.push({ key: 'm' + e.code, master: e, open: open });
        if (open) e.subs.forEach(function (sub) { rows.push({ key: 's' + sub.id, child: sub }); });
      } else rows.push({ key: 's' + e.sub.id, single: e.sub });
    });
    var PER = 6, pages = Math.max(1, Math.ceil(rows.length / PER)), page = Math.min(s.listPage, pages - 1);
    var shown = rows.slice(page * PER, page * PER + PER);
    var sel = s.subId ? db.subs[s.subId] : null;
    var added = {};
    function extra(sub) { return added[sub.id] || (added[sub.id] = printedFor(s, sub)); }

    function row(r) {
      if (r.master) {
        var e = r.master;
        var more = e.subs.reduce(function (n, x) { return n + extra(x).n; }, 0);
        var d = [e.farm, e.killed ? 'killed ' + fmtDate(e.killed, db.snapshot) : null, more ? 'last labelled today' : e.last ? 'last labelled ' + fmtDate(e.last, db.snapshot) : 'nothing labelled yet'].filter(Boolean).join(' · ');
        return html`<button key=${r.key} type="button" class="brow" style=${st('flex: none; height: 52px; gap: var(--space-3)')}
          aria-expanded=${r.open} onClick=${function () { act({ type: 'openMaster', code: e.code, subIds: e.subs.map(function (x) { return x.id; }) }); }}>
          ${Icon(r.open ? 'chevron-down' : 'chevron-right')}
          <span class="heading-sm nowrap" style=${st('font-size: 18px')}>${e.code}</span>
          ${Pill('neutral', e.clsName)}
          <span class="body muted ell" style=${st('flex: 1 1 auto')}>${d}</span>
          <span class="body nowrap" style=${st('flex: none; font-variant-numeric: tabular-nums')}>${plural(e.subs.length, 'sub-batch', 'sub-batches')} · ${plural(e.labels + more, 'pack', 'packs')}</span>
        </button>`;
      }
      var sub = r.child || r.single, on = s.subId === sub.id, ex = extra(sub).n;
      return html`<button key=${r.key} type="button" class=${'brow' + (on ? ' brow-on' : '')} aria-pressed=${on}
        style=${st('flex: none; height: 52px; gap: var(--space-3);' + (r.child ? ' margin-left: 40px; width: auto;' : ''))}
        onClick=${function () { act({ type: 'selectSub', id: sub.id }); }}>
        ${r.single ? html`<span style=${st('flex: none; width: 24px')}></span>` : null}
        <span class="heading-sm nowrap" style=${st('font-size: 18px')}>${sub.code}</span>
        ${r.single ? Pill('neutral', sub.clsName) : null}
        <span class="body muted ell" style=${st('flex: 1 1 auto')}>${r.child ? (ex ? 'Last labelled today' : sub.last ? 'Last labelled ' + fmtDate(sub.last, db.snapshot) : 'Nothing labelled yet') : subDetail(db, sub, ex > 0)}</span>
        <span class="body nowrap" style=${st('flex: none; font-variant-numeric: tabular-nums')}>${plural(sub.labels + ex, 'pack', 'packs')}</span>
      </button>`;
    }

    var soFar = [], selTotal = 0;
    if (sel) {
      var ids = {}, exSel = extra(sel);
      Object.keys(sel.counts).forEach(function (id) { ids[id] = sel.counts[id][0]; });
      Object.keys(exSel.by).forEach(function (id) { ids[id] = (ids[id] || 0) + exSel.by[id][0]; });
      soFar = Object.keys(ids).map(function (id) { return { name: db.packs[id] ? db.packs[id].name : 'A product no longer active', n: ids[id] }; })
        .sort(function (a, b) { return b.n - a.n || byName(a, b); });
      selTotal = sel.labels + exSel.n;
    }
    var right;
    if (!sel) {
      right = html`<div style=${st('background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-3)')}>
        ${s.lastRun ? html`<span class="heading-sm">Run ended</span>
          <span class="body">${plural(s.lastRun.n, 'pack', 'packs')} · ${kgTotal(s.lastRun.grams)} · ${plural(s.lastRun.products, 'product', 'products')}, from ${db.subs[s.lastRun.subId] ? db.subs[s.lastRun.subId].code : 'the batch'}.</span>` : null}
        <span class="body">Tap a batch on the left, then tap Start labelling.</span>
        <span class="body muted">A batch with several sub-batches opens to show them.</span>
      </div>`;
    } else {
      right = html`<div style=${st('flex-grow: 1; min-height: 0; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: var(--space-3) var(--space-4); display: flex; flex-direction: column')}>
        <span class="heading-sm">Labelled from this sub-batch so far</span>
        ${soFar.length === 0 ? html`<span class="body muted" style=${st('margin-top: var(--space-3)')}>Nothing has been labelled from this sub-batch yet.</span>` : null}
        ${soFar.slice(0, 6).map(function (p, i) {
          return html`<div key=${i} class="row" style=${st('flex: 0 0 52px; min-height: 0; border-top: 1px solid var(--line); margin-top: var(--space-1)')}>
            <span class="body ell" style=${st('flex: 1 1 auto')}>${p.name}</span><span class="heading-sm" style=${st('font-variant-numeric: tabular-nums')}>${p.n.toLocaleString('en-GB')}</span></div>`;
        })}
        <div style=${st('flex-grow: 1')}></div>
        ${soFar.length ? html`<div class="row" style=${st('flex: none; border-top: 1px solid var(--line); padding-top: var(--space-2); margin-top: var(--space-1)')}>
          <span class="body muted" style=${st('flex-grow: 1')}>${soFar.length > 6 ? 'and ' + plural(soFar.length - 6, 'more product', 'more products') : 'All products shown'}</span>
          <span class="heading-sm nowrap">${plural(selTotal, 'pack', 'packs')}</span></div>` : null}
      </div>`;
    }

    return html`<${React.Fragment}>
      <div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-4); padding: var(--space-3) var(--space-5); background: var(--surface); border-bottom: 1px solid var(--line)')}>
        <span style=${st('font: 600 22px/28px var(--font-ui)')} class="nowrap">Start a run</span>
        <span class="body muted nowrap" style=${st('margin-left: var(--space-4)')}>Start labelling by</span>
        <div role="tablist" aria-label="Start labelling by" style=${st('display: flex; gap: var(--space-1)')}>
          <button type="button" role="tab" aria-selected="true" class="gtab gtab-on" style=${st('flex: none; padding: 0 var(--space-5); font-size: 16px')}>Batch</button>
          <button type="button" role="tab" class="gtab" disabled title=${LATER} style=${st('flex: none; padding: 0 var(--space-5); font-size: 16px')}>Species</button>
          <button type="button" role="tab" class="gtab" disabled title=${LATER} style=${st('flex: none; padding: 0 var(--space-5); font-size: 16px')}>Product</button>
        </div>
        <div style=${st('flex-grow: 1')}></div>
        <div style=${st('flex: 0 0 300px; display: flex')}><button type="button" class="sfield" disabled title=${LATER}>${Icon('search')}<span class="sfield-t">Search batches</span></button></div>
        <button type="button" class="sortbtn" disabled title=${LATER}><span>Sort: Last labelled</span>${Icon('chevron-down')}</button>
      </div>
      <div style=${st('flex-grow: 1; min-height: 0; display: flex; gap: var(--space-4); padding: var(--space-3) var(--space-4)')}>
        <div style=${st('flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: var(--space-2)')}>
          <div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-1)')}>
            <button type="button" class="gtab gtab-on" style=${st('flex: none; height: 48px; padding: 0 var(--space-5); font-size: 16px')}>In production</button>
            <button type="button" class="gtab" disabled title=${LATER} style=${st('flex: none; height: 48px; padding: 0 var(--space-5); font-size: 16px')}>Older batches</button>
            <div style=${st('flex-grow: 1')}></div>
            <button type="button" class="gtab" disabled title=${LATER} style=${st('flex: none; height: 48px; padding: 0 var(--space-5); font-size: 16px')}>No batch</button>
          </div>
          <div style=${st('flex: none; display: flex; align-items: baseline; gap: var(--space-3)')}>
            <span class="heading-sm nowrap">1. Choose the batch, then its sub-batch</span>
            <span class="body muted ell" style=${st('flex: 1 1 auto')}>Labelled or opened in the last 7 days</span>
          </div>
          <div style=${st('display: flex; flex-direction: column; gap: 6px')}>
            ${rows.length === 0 ? html`<span class="body muted">No batch has been labelled or opened in the last 7 days.</span>` : shown.map(row)}
          </div>
          <div style=${st('flex-grow: 1')}></div>
          <div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-3); min-height: 44px')}>
            <span class="body muted" style=${st('flex-grow: 1')}>Page ${page + 1} of ${pages} · ${plural(db.entries.length, 'batch', 'batches')} in production</span>
            ${Btn('Back', { disabled: page === 0, onClick: function () { act({ type: 'listPage', page: page - 1 }); } })}
            ${Btn('Next page', { disabled: page >= pages - 1, onClick: function () { act({ type: 'listPage', page: page + 1 }); } })}
          </div>
        </div>
        <div style=${st('flex: 0 0 420px; min-width: 0; display: flex; flex-direction: column; gap: var(--space-2)')}>
          <div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-3); min-height: 48px')}>
            <span class="section-title nowrap">${sel ? sel.code : 'No batch chosen yet'}</span>
            <span class="body muted ell" style=${st('flex: 1 1 auto')}>${sel ? (sel.master ? 'Sub-batch of ' + sel.master + ' · ' : '') + sel.clsName : ''}</span>
          </div>
          ${right}
        </div>
      </div>
      <div style=${st('height: 72px; flex: none; display: flex; align-items: center; gap: var(--space-6); padding: 0 var(--space-5); background: var(--surface); border-top: 1px solid var(--line)')}>
        <div class="cell"><span class="caption muted">Batch</span><span class="section-title nowrap">${sel ? (sel.master ? sel.master + ' · ' + sel.clsName : 'Not under a batch · ' + sel.clsName) : 'Not chosen yet'}</span></div>
        <div class="cell"><span class="caption muted">Sub-batch</span><span class="section-title nowrap">${sel ? sel.code : 'Not chosen yet'}</span></div>
        <div class="cell"><span class="caption muted">Product</span><span class="section-title nowrap">Chosen on the next screen</span></div>
        <div style=${st('flex-grow: 1')}></div>
        ${Btn('Start labelling', { variant: 'primary', icon: 'play', disabled: !sel, reason: 'Choose a batch first', onClick: function () { act({ type: 'start' }); } })}
      </div>
    <//>`;
  }

  // ---------------------------------------------------------------- run screen (drawings 2, 3 and 5)
  function runModel(db, s) {
    var run = s.run, sub = db.subs[run.subId];
    var offer = R.offeredFor(db.allPacks, sub, run.storage), all = offer.packs;
    var twin = {};
    db.allPacks.forEach(function (p) { if (R.isFresh(p)) twin[p.product] = true; });
    // a pack that cannot be labelled on this setting, and why
    function off(p) {
      if ((p.st || 'FR') === run.storage) return null;
      if (run.storage === 'CH') return twin[p.product] ? 'Frozen pack' : 'No fresh pack';
      return 'Fresh pack';
    }
    var live = all.filter(function (p) { return !off(p); });
    var groups = (db.groupOrder[sub.clsName] || []).filter(function (g) { return all.some(function (p) { return p.group === g; }); });
    var showTabs = groups.length > 0 && all.length > 8;
    var mine = printedFor(s, sub).by;
    function runN(p) { return mine[p.id] ? mine[p.id][0] : 0; }
    function count(p) { return (sub.counts[p.id] ? sub.counts[p.id][0] : 0) + runN(p); }
    function grams(p) { return (sub.counts[p.id] ? sub.counts[p.id][1] : 0) + (mine[p.id] ? mine[p.id][1] : 0); }
    // on Fresh, open on the first group that has something to label
    var firstTab = groups.filter(function (g) { return live.some(function (p) { return p.group === g; }); })[0] || groups[0];
    var tab = showTabs ? (run.tab || firstTab) : null;
    var list, empty = null;
    if (run.searching) {
      var words = run.q.toLowerCase().split(' ').filter(Boolean);
      list = words.length ? all.filter(function (p) { var n = p.name.toLowerCase(); return words.every(function (w) { return n.indexOf(w) >= 0; }); }) : [];
      if (!words.length) empty = 'Type a few letters of the product name.';
      else if (!list.length) empty = '';
    } else if (tab === 'run') {
      list = run.order.map(function (id) { return db.packs[id]; });
      if (!list.length) empty = 'Nothing labelled in this run yet. Choose a group above.';
    } else if (showTabs) {
      list = all.filter(function (p) { return p.group === tab; });
    } else {
      list = all.slice();
      if (!list.length) empty = offer.fresh
        ? 'No frozen ' + sub.clsName + ' products are set up in the hub. This batch has fresh products: tap Change, next to Frozen.'
        : 'No ' + sub.clsName + ' products are set up for labelling in the hub.';
    }
    var order = run.sort === 'used'
      ? function (a, b) { return (b.used + runN(b)) - (a.used + runN(a)) || byName(a, b); }
      : byName;
    // what can be labelled comes first; greyed-out products follow
    list = list.slice().sort(function (a, b) { return (off(a) ? 1 : 0) - (off(b) ? 1 : 0) || order(a, b); });
    var pages = list.length > 8 ? Math.ceil(list.length / 7) : 1;
    var page = Math.min(run.page, pages - 1);
    var items = pages > 1 ? list.slice(page * 7, page * 7 + 7) : list;
    return { sub: sub, all: all, groups: groups, showTabs: showTabs, tab: tab, list: list, items: items, pages: pages, page: page,
      empty: empty, count: count, grams: grams, off: off, fresh: offer.fresh,
      note: !offer.linked && all.length ? 'No product link yet, so all are shown.' : null };
  }

  function WeightCard(props) {
    var s = props.s, db = props.db, act = props.act;
    var run = s.run, w = s.weigh, scale = s.scale;
    var pack = w && w.packId ? db.packs[w.packId] : (run.packId ? db.packs[run.packId] : null);
    var net = scale ? scale.gross - M.PACKAGING_G : null;
    var meat = scale ? 'Meat weight. On the scale ' + R.kg(scale.gross) + ' kg, packaging ' + M.PACKAGING_G + ' g taken off.' : '';
    var waiting = s.printer.waiting ? ' Its label is waiting: take the one in the printer.' : '';
    var v = { tone: null, icon: 'scale', status: '', value: net == null ? '0.000' : R.kg(net), cap: '', right: pack ? pack.name : 'No product chosen', body: meat, button: null, dim: net == null };
    var again = run.mode === 'auto' ? 'put the pack on again' : 'tap the product again';
    if (!w) {
      if (run.mode === 'auto') v.status = run.packId ? 'Ready. Put a pack on the scale.' : 'Choose a product, then put a pack on the scale.';
      else v.status = 'Put a pack on the scale, then tap its product.';
      v.cap = run.mode === 'auto' && run.packId ? 'Printing as' : '';
      v.body = run.mode === 'auto' && run.packId ? 'Every steady pack prints as ' + pack.name + '.' : 'Nothing is on the scale.';
      if (run.mode === 'manual') v.right = 'Tap a product for each pack';
    } else if (w.kind === 'steady') {
      v.tone = 'info'; v.status = run.mode === 'auto' ? 'Steady. Choose a product to print.' : 'Steady. Tap the product to print.';
      v.cap = 'Not printed yet'; v.right = run.mode === 'auto' ? 'No product chosen' : 'Tap its product';
    } else if (w.kind === 'manualNoPack') {
      v.status = 'Put a pack on the scale first, then tap its product.'; v.right = 'Nothing printed'; v.body = 'Nothing is on the scale.';
    } else if (w.kind === 'printed') {
      v.tone = 'success'; v.icon = 'check'; v.status = 'Steady. Label printed.'; v.cap = 'Printed as'; v.body = meat + waiting;
    } else if (w.kind === 'light') {
      v.tone = 'warning'; v.icon = 'alert'; v.status = 'Label printed. Under the stated weight, and the average holds.'; v.cap = 'Printed as';
      v.body = R.g(w.d.short) + ' under ' + R.g(pack.target) + '. The run average is ' + R.g(w.avg) + ', so the label printed.' + waiting;
    } else if (w.kind === 'over') {
      v.tone = 'warning'; v.icon = 'alert'; v.status = 'Over the maximum. Tap to print.'; v.cap = 'Not printed yet';
      v.body = R.g(w.d.overBy) + ' over the maximum of ' + R.g(pack.max) + '. It is legal, but it gives meat away.';
      v.button = html`<${UI.Button} variant="primary" icon="printer" onClick=${function () { act({ type: 'confirmOver', at: Date.now() }); }}>Print this label<//>`;
    } else if (w.kind === 'overPrinted') {
      v.tone = 'success'; v.icon = 'check'; v.status = 'Label printed. Over the maximum.'; v.cap = 'Printed as';
      v.body = 'Printed at ' + R.kg(w.d.net) + ' kg, ' + R.g(w.d.overBy) + ' over the maximum of ' + R.g(pack.max) + '.' + waiting;
    } else if (w.kind === 'refused') {
      v.tone = 'danger'; v.icon = 'alert'; v.status = w.d.title; v.cap = 'Not printed'; v.body = w.d.body;
    } else if (w.kind === 'roll') {
      v.tone = 'danger'; v.icon = 'alert'; v.status = 'No label. Load ' + ROLL[w.need].the + '.'; v.cap = 'Not printed';
      v.body = 'This product prints on the ' + ROLL[w.need].a + ' of label. The printer has ' + ROLL[w.have].a + ' of roll in. Change the roll, then ' + again + '.';
    } else if (w.kind === 'rollDone') {
      v.tone = 'info'; v.icon = 'check'; v.status = ROLL[w.need].load + '. Now ' + again + '.'; v.cap = 'Not printed yet';
      v.body = 'Nothing prints while the roll is being changed.';
    } else if (w.kind === 'blocked') {
      v.tone = 'warning'; v.icon = 'alert'; v.status = 'Take the label. This pack has not been weighed.'; v.cap = 'Waiting as'; v.words = 'Not weighed';
      v.body = 'One label is in the printer and one is waiting. Take the label from the printer and this pack is weighed.';
    }
    var bg = v.tone ? 'var(--' + v.tone + '-soft)' : 'var(--surface)';
    var edge = v.tone ? '2px solid var(--' + v.tone + ')' : '2px solid var(--line-strong)';
    var ink = v.tone ? 'var(--' + v.tone + ')' : 'var(--ink-muted)';
    // the date this product's label carries, so a wrong Frozen/Fresh setting shows before the label is out
    var dateLine = null;
    if (pack) {
      var ld = R.labelDate(pack, Date.now()), fresh = R.isFresh(pack);
      // wraps onto two lines when a wide weight leaves little room beside it
      dateLine = html`<span class="body" style=${st('display: flex; flex-wrap: wrap; align-items: center; gap: 2px var(--space-2); justify-content: flex-end')}>
        ${fresh ? html`<span class="stg-mark stg-fresh">Fresh</span>` : html`<span class="stg-mark stg-frozen">Frozen</span>`}
        ${ld.iso ? html`<span class="nowrap">${ld.word} <b>${fmtDate(ld.iso, null)}</b></span>` : html`<span class="nowrap" style=${st('color: var(--danger); font-weight: 600')}>${ld.word}: no shelf life in the hub</span>`}
      </span>`;
    }
    return html`<div role="status" aria-live="polite" style=${Object.assign({}, st('border-radius: var(--radius-lg); padding: var(--space-4) var(--space-5); display: flex; flex-direction: column; gap: var(--space-1)'), { background: bg, border: edge })}>
      <div style=${Object.assign({}, st('display: flex; align-items: center; gap: var(--space-2)'), { color: ink })}>
        ${Icon(v.icon)}<span class="section-title">${v.status}</span>
      </div>
      <div style=${st('display: flex; align-items: flex-end; gap: var(--space-3)')}>
        ${v.words ? html`<span style=${st('font: 700 68px/124px var(--font-ui); white-space: nowrap; flex: none; letter-spacing: -1px')}>${v.words}</span>`
          : html`<span style=${Object.assign({}, st('font: 700 120px/124px var(--font-ui); font-variant-numeric: tabular-nums; letter-spacing: -2px'), v.dim ? { color: 'var(--ink-muted)', opacity: 0.45 } : null)}>${v.value}</span>
        <span style=${st('font: 600 40px/64px var(--font-ui)')}>kg</span>`}
        <div style=${st('flex-grow: 1')}></div>
        <div class="cell" style=${st('align-items: flex-end; padding-bottom: var(--space-3); flex: 0 1 auto')}>
          <span class="caption" style=${{ color: ink }}>${v.cap}</span>
          <span style=${st('font: 600 22px/28px var(--font-ui); text-align: right; max-width: 330px')}>${v.right}</span>
          ${dateLine}
        </div>
      </div>
      <div style=${st('display: flex; align-items: center; gap: var(--space-4); min-height: 26px')}>
        <span class="body" style=${st('flex: 1 1 auto')}>${v.body}</span>${v.button}
      </div>
    </div>`;
  }

  function Limits(props) {
    var s = props.s, db = props.db, run = s.run;
    var id = (s.weigh && s.weigh.packId) || run.packId || (run.mode === 'manual' ? s.refPackId : null);
    var pack = id ? db.packs[id] : null;
    var stats = pack && run.stats[id] ? run.stats[id] : null;
    var cell = function (label, value) { return html`<div class="cell" style=${st('flex: 1 1 0')}><span class="caption muted">${label}</span><span class="section-title">${value}</span></div>`; };
    var avg = '–', pill = Pill('neutral', pack ? 'No packs yet' : 'No product chosen');
    if (pack && stats) {
      avg = R.g(stats.grams / stats.n);
      var spare = stats.grams - pack.target * stats.n;
      pill = spare >= R.SCALE_STEP_G ? Pill('success', 'At or above ' + R.g(pack.target)) : Pill('warning', 'No room for a light pack');
    } else if (pack && s.weigh && s.weigh.kind === 'refused' && s.weigh.d.reason === 'averageLow') {
      pill = Pill('warning', 'No room for a light pack');
    }
    var has = pack && pack.target != null;
    return html`<div style=${st('background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: var(--space-3) var(--space-5); display: flex; gap: var(--space-5)')}>
      ${cell('Stated weight', has ? R.g(pack.target) : '–')}${cell('Minimum', has ? R.g(pack.min) : '–')}${cell('Maximum', has ? R.g(pack.max) : '–')}
      <div class="cell" style=${st('flex: none')}><span class="caption muted">Run average</span>
        <span style=${st('display: flex; align-items: center; gap: var(--space-2)')}><span class="section-title nowrap">${avg}</span>${pill}</span></div>
    </div>`;
  }

  function BoxCard(props) {
    var s = props.s, act = props.act;
    var why = 'Boxes and pallets are not built yet. They come in a later slice.';
    return html`<div style=${st('flex-grow: 1; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 0 var(--space-5); display: flex; flex-direction: column; justify-content: center')}>
      <div class="row" style=${st('padding: var(--space-3) 0; border-bottom: 1px solid var(--line)')}>
        <div style=${st('flex: 0 0 120px')}><${UI.Switch} label="Box" checked=${s.boxOn} onChange=${function (e) { act({ type: 'boxOn', on: e.target.checked }); }} /></div>
        <div class="cell" style=${st('flex-grow: 1')}><span class="heading-sm">Box ${s.box.no}</span><span class="body muted">${s.boxOn ? plural(s.box.n, 'pack', 'packs') + ' · ' + kgTotal(s.box.grams) : 'Off: packs are not going into a box'}</span></div>
        ${Btn('Boxes', { icon: 'box', disabled: true, reason: why })}
        ${Btn('Finish and print', { icon: 'printer', disabled: true, reason: why })}
      </div>
      <div class="row" style=${st('padding: var(--space-3) 0')}>
        <div style=${st('flex: 0 0 120px')}><${UI.Switch} label="Pallet" checked=${false} disabled=${true} onChange=${function () {}} /></div>
        <div class="cell" style=${st('flex-grow: 1')}><span class="heading-sm">Pallet</span><span class="body muted">Not built yet</span></div>
        ${Btn('Pallets', { icon: 'stack', disabled: true, reason: why })}
        ${Btn('Finish pallet', { icon: 'check', disabled: true, reason: why })}
      </div>
    </div>`;
  }

  function Keys(props) {
    var q = props.q, act = props.act;
    var key = function (ch) { return html`<button key=${ch} type="button" class="key" onClick=${function () { act({ type: 'q', q: q + ch }); }}>${ch.toUpperCase()}</button>`; };
    return html`<div style=${st('flex-grow: 1; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: var(--space-3); display: flex; flex-direction: column; justify-content: center; gap: var(--space-2)')}>
      <div class="krow">${'qwertyuiop'.split('').map(key)}</div>
      <div class="krow">${'asdfghjkl'.split('').map(key)}<button type="button" class="key key-word" onClick=${function () { act({ type: 'q', q: q.slice(0, -1) }); }}>Delete</button></div>
      <div class="krow">${'zxcvbnm'.split('').map(key)}<button type="button" class="key key-word" onClick=${function () { act({ type: 'q', q: q + ' ' }); }}>Space</button>
        <button type="button" class="key key-done" onClick=${function () { act({ type: 'searchClose' }); }}>Done</button></div>
    </div>`;
  }

  function RunScreen(props) {
    var s = props.s, db = props.db, act = props.act, run = s.run;
    var m = runModel(db, s), sub = m.sub;
    var detail = m.note || [sub.type === 'Manual' ? 'Hand-made' : sub.farm, sub.breed, sub.killed ? 'killed ' + fmtDate(sub.killed, db.snapshot) : null].filter(Boolean).join(' · ');
    var hint = run.mode === 'auto' ? 'Tap once. Every steady pack prints as that product.' : 'Put a pack on, then tap its product to print.';
    var modeBtn = function (mode, label) {
      return html`<button type="button" aria-pressed=${run.mode === mode} class=${'gtab' + (run.mode === mode ? ' gtab-on' : '')} style=${st('flex: none; height: 48px; padding: 0 var(--space-4)')}
        onClick=${function () { act({ type: 'mode', mode: mode }); }}>${label}</button>`;
    };
    var isFresh = run.storage === 'CH';
    var noFresh = !isFresh && m.fresh === 0;
    var storage = html`<div role="group" aria-label="Fresh or frozen" style=${st('display: flex; align-items: center; gap: var(--space-2)')}>
      <div class=${'stg' + (isFresh ? ' stg-on' : '')}>
        <span class="caption nowrap">Labelling as</span>
        <span class="stg-word nowrap">${isFresh ? 'FRESH' : 'FROZEN'}</span>
      </div>
      ${Btn('Change', { disabled: noFresh, reason: 'No product in this batch has a fresh pack in the hub', onClick: function () { act({ type: 'storageAsk', to: isFresh ? 'FR' : 'CH' }); } })}
    </div>`;
    var tabs = m.showTabs ? [{ id: 'run', label: 'This run (' + run.order.length + ')' }].concat(m.groups.map(function (g) { return { id: g, label: g }; })) : [];
    var sorts = [{ id: 'az', label: 'A to Z' }, { id: 'used', label: 'Most used' }];
    var sortLabel = 'Sort: ' + (run.sort === 'used' ? 'Most used' : 'A to Z');

    function tile(p) {
      var on = run.mode === 'auto' && run.packId === p.id;
      var bad = p.target == null || p.max < p.target || p.min > p.target;
      var n = m.count(p), gr = m.grams(p);
      var offWhy = m.off(p), wrongRoll = !R.rollOk(p, s.roll);
      return html`<button key=${p.id} type="button" class=${'tile' + (on ? ' tile-on' : '')} aria-pressed=${on} disabled=${!!offWhy}
        onClick=${function () { act({ type: 'pickPack', id: p.id, at: Date.now() }); }}>
        <span class="tile-l"><span class="tile-name">${p.name}</span>
          ${offWhy ? html`<span class="caption">${offWhy}</span>`
            : on && !wrongRoll && p.life != null ? html`<span style=${st('display: flex')}>${Pill('success', 'Printing as this', true)}</span>`
            : bad ? html`<span class="caption" style=${st('color: var(--danger)')}>Weights need correcting</span>`
            : p.life == null ? html`<span class="caption" style=${st('color: var(--danger)')}>No shelf life in the hub</span>`
            : wrongRoll ? html`<span class="caption" style=${st('color: var(--danger); font-weight: 600')}>Needs ${ROLL[R.sizeOf(p)].the}</span>`
            : html`<span class="caption muted">${n ? kgTotal(gr) : 'None yet'}</span>`}
        </span>
        <span class="tile-n"><span class="tile-count">${n.toLocaleString('en-GB')}</span><span class="caption muted">in this batch</span></span>
      </button>`;
    }

    // A long product name must still fit its button: step the name's type down until it does.
    React.useLayoutEffect(function () {
      var sizes = [[20, 24], [17, 20], [15, 18], [13, 16]];
      Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (tile) {
        var name = tile.querySelector('.tile-name'), left = tile.querySelector('.tile-l');
        if (!name || !left) return;
        for (var i = 0; i < sizes.length; i++) {
          name.style.fontSize = i ? sizes[i][0] + 'px' : '';
          name.style.lineHeight = i ? sizes[i][1] + 'px' : '';
          if (left.scrollHeight <= left.clientHeight + 1 && tile.scrollHeight <= tile.clientHeight + 1) break;
        }
      });
    });

    var last = run.labels.slice(0, 3).map(function (l) { return R.kg(l.net) + ' kg at ' + fmtTime(l.at); }).join(' · ') || 'None yet';

    return html`<${React.Fragment}>
      <div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-5); padding: var(--space-3) var(--space-5); background: var(--surface); border-bottom: 1px solid var(--line)')}>
        <div class="cell" style=${st('flex: none')}>
          <span class="caption muted nowrap">${sub.master ? 'Sub-batch of ' + sub.master : (sub.type === 'Manual' ? 'Hand-made batch · ' : 'Batch · ') + sub.clsName}</span>
          <span class="section-title nowrap">${sub.code}</span>
        </div>
        <span class="body muted det2" style=${st('flex: 0 1 auto')}>${detail}</span>
        ${Btn('Change batch', { icon: 'pencil', onClick: function () { act({ type: 'endAsk' }); } })}
        <div style=${st('flex: none; margin-left: auto')}>${storage}</div>
        <span class="caption muted" style=${st('flex: 0 0 150px; text-align: right')}>${hint}</span>
        <div role="group" aria-label="Print" style=${st('flex: none; display: flex; gap: var(--space-1)')}>${modeBtn('auto', 'Automatic')}${modeBtn('manual', 'Manual')}</div>
      </div>
      <div style=${st('flex-grow: 1; min-height: 0; display: flex; gap: var(--space-4); padding: var(--space-4)')}>
        <div style=${st('flex: 0 0 600px; display: flex; flex-direction: column; gap: var(--space-3); min-height: 0')}>
          <div style=${st('position: relative; flex: none; display: flex; gap: var(--space-2)')}>
            <button type="button" class=${'sfield' + (run.searching ? ' sfield-on' : '')} aria-label="Search products" onClick=${function () { if (!run.searching) act({ type: 'searchOpen' }); }}>
              ${Icon('search')}<span class="sfield-t">${run.searching ? (run.q || 'Type a product name') : 'Search products'}</span></button>
            <button type="button" class="sortbtn" aria-haspopup="menu" aria-expanded=${run.sortOpen} onClick=${function () { act({ type: 'sortOpen' }); }}><span>${sortLabel}</span>${Icon('chevron-down')}</button>
            ${run.sortOpen ? html`<div class="menu" role="menu" aria-label="Sort products">
              ${sorts.map(function (o) {
                return html`<button key=${o.id} type="button" role="menuitem" class=${'menu-opt' + (run.sort === o.id ? ' menu-on' : '')} onClick=${function () { act({ type: 'sort', sort: o.id }); }}>
                  <span>${o.label}</span>${run.sort === o.id ? Icon('check') : null}</button>`;
              })}
            </div>` : null}
          </div>
          ${m.showTabs && !run.searching ? html`<div role="tablist" aria-label="Product groups" style=${st('flex: none; display: flex; gap: var(--space-1)')}>
            ${tabs.map(function (t) { return html`<button key=${t.id} type="button" role="tab" aria-selected=${m.tab === t.id} class=${'gtab' + (m.tab === t.id ? ' gtab-on' : '')} onClick=${function () { act({ type: 'tab', tab: t.id }); }}>${t.label}</button>`; })}
          </div>` : null}
          ${run.searching ? html`<div style=${st('flex: none; height: 56px; display: flex; align-items: center; gap: var(--space-3)')}>
            <span class="section-title" style=${st('flex-grow: 1')}>${!run.q.trim() ? 'Search ' + sub.clsName + ' products' : m.list.length === 0 ? 'No product matches "' + run.q.trim() + '"' : m.list.length + (m.list.length === 1 ? ' product matches "' : ' products match "') + run.q.trim() + '"'}</span>
            <button type="button" class="sortbtn" onClick=${function () { act({ type: 'searchClose' }); }}>Close search</button></div>` : null}
          ${m.empty ? html`<span class="body muted">${m.empty}</span>` : null}
          <div style=${st('flex-grow: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); gap: var(--space-2)')}>
            ${m.items.map(tile)}
            ${m.pages > 1 ? html`<button type="button" class="tile tile-more" onClick=${function () { act({ type: 'page', page: (m.page + 1) % m.pages }); }}>
              <span class="tile-l" style=${st('justify-content: center')}><span class="tile-name">${m.page + 1 < m.pages ? 'Next page' : 'First page'}</span><span class="caption muted">Page ${m.page + 1} of ${m.pages}</span></span>${Icon('arrow-right')}
            </button>` : null}
          </div>
        </div>
        <div style=${st('flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: var(--space-4)')}>
          <${WeightCard} s=${s} db=${db} act=${act} />
          <${Limits} s=${s} db=${db} />
          ${run.searching ? html`<${Keys} q=${run.q} act=${act} />` : html`<${BoxCard} s=${s} act=${act} />`}
        </div>
      </div>
      <div style=${st('height: 64px; flex: none; display: flex; align-items: center; gap: var(--space-4); padding: 0 var(--space-5); background: var(--surface); border-top: 1px solid var(--line)')}>
        <div class="cell"><span class="caption muted">This run</span><span class="section-title nowrap">${plural(run.n, 'pack', 'packs')} · ${kgTotal(run.grams)}</span></div>
        <div style=${st('width: 1px; height: 40px; background: var(--line)')}></div>
        <div class="cell"><span class="caption muted">Last labels</span><span class="body" style=${st('font-variant-numeric: tabular-nums')}>${last}</span></div>
        <div style=${st('flex-grow: 1')}></div>
        ${Btn('Find a label', { icon: 'scan', disabled: true, reason: LATER })}
        ${Btn('End run', { onClick: function () { act({ type: 'endAsk' }); } })}
      </div>
      ${s.storageAsk === 'CH' ? html`<div class="overlay" role="dialog" aria-modal="true" aria-label="Label this run as Fresh"><div class="dialog">
        <span style=${st('font: 600 22px/28px var(--font-ui)')}>Label this run as Fresh?</span>
        <span class="body">Fresh means these packs will be sold chilled. Each label will carry a <b>use-by date</b> and "Keep refrigerated", and the pack counts as fresh stock.</span>
        <span class="body muted">Only products with a fresh pack in the hub can be labelled. The next run starts on Frozen again.</span>
        <div class="row" style=${st('justify-content: flex-end; gap: var(--space-3)')}>
          ${Btn('Switch to Fresh', { onClick: function () { act({ type: 'storageConfirm' }); } })}
          ${Btn('Keep Frozen', { variant: 'primary', onClick: function () { act({ type: 'storageCancel' }); } })}
        </div>
      </div></div>` : null}
      ${s.storageAsk === 'FR' ? html`<div class="overlay" role="dialog" aria-modal="true" aria-label="Go back to Frozen"><div class="dialog">
        <span style=${st('font: 600 22px/28px var(--font-ui)')}>Go back to Frozen?</span>
        <span class="body">Each label will carry a <b>best before date</b>, "Frozen on" and "Keep frozen", and the pack counts as frozen stock.</span>
        <span class="body muted">The fresh packs already labelled in this run keep their use-by dates.</span>
        <div class="row" style=${st('justify-content: flex-end; gap: var(--space-3)')}>
          ${Btn('Go back to Frozen', { onClick: function () { act({ type: 'storageConfirm' }); } })}
          ${Btn('Keep Fresh', { variant: 'primary', onClick: function () { act({ type: 'storageCancel' }); } })}
        </div>
      </div></div>` : null}
      ${s.ending ? html`<div class="overlay" role="dialog" aria-modal="true" aria-label="End this run"><div class="dialog">
        <span style=${st('font: 600 22px/28px var(--font-ui)')}>End this run?</span>
        <span class="body">${sub.code}: ${plural(run.n, 'pack', 'packs')} · ${kgTotal(run.grams)} · ${plural(run.order.length, 'product', 'products')} labelled in this run.</span>
        <span class="body muted">Ending the run takes you back to the batch list. Changing batch also ends the run.</span>
        <div class="row" style=${st('justify-content: flex-end; gap: var(--space-3)')}>
          ${Btn('Keep labelling', { onClick: function () { act({ type: 'endCancel' }); } })}
          ${Btn('End run', { variant: 'primary', onClick: function () { act({ type: 'endConfirm' }); } })}
        </div>
      </div></div>` : null}
    <//>`;
  }

  // ---------------------------------------------------------------- pretend scale and printer
  function Strip(props) {
    var s = props.s, db = props.db, act = props.act, sound = props.sound, setSound = props.setSound;
    var typed = React.useState(''), confirmReset = React.useState(false);
    var inRun = s.screen === 'run' && !s.ending && !s.storageAsk;
    var refId = s.run ? (s.run.mode === 'auto' ? s.run.packId : s.refPackId) : null;
    var ref = refId ? db.packs[refId] : null;
    var okRef = ref && ref.target != null && ref.max >= ref.target && ref.min <= ref.target;
    function put(kind) {
      var net = R.sampleNet(ref, kind);
      if (net == null) return;
      act({ type: 'putOn', gross: net + M.PACKAGING_G, at: Date.now() });
    }
    function quick(kind, label) {
      return html`<button type="button" class="pbtn" disabled=${!inRun || !okRef} onClick=${function () { put(kind); }}>${label}</button>`;
    }
    var typedN = Math.round(Number(typed[0]) / R.SCALE_STEP_G) * R.SCALE_STEP_G;
    var typedOk = inRun && typed[0] !== '' && typedN > 0 && typedN <= 12000;
    var note;
    if (!inRun) note = 'Start a run to use the scale.';
    else if (!ref) note = s.run.mode === 'auto' ? 'Tap a product on the station screen, then use these buttons.' : 'Manual: type a weight and put it on, then tap the product. After the first product the quick buttons aim at the last one you tapped.';
    else if (!okRef) note = ref.name + ' has weights that need correcting in the hub, so the quick buttons are off. You can still type a weight.';
    else note = 'These aim at ' + ref.name + ': stated ' + R.g(ref.target) + ', minimum ' + R.g(ref.min) + ', maximum ' + R.g(ref.max) + '. Each tap lifts the last pack off and puts a new one on.';
    return html`<div class="strip" aria-label="Pretend scale and printer">
      <div id="dock" style=${st('display: flex; flex-direction: column; gap: 10px')}>
        <div style=${st('display: flex; align-items: baseline; gap: 16px')}>
          <h2 class="nowrap">Pretend scale and printer</h2>
          <span class="small ell" style=${st('flex: 1 1 auto')}>Not part of the labeller. It stands in for the scale and the label printer until the real ones are connected.</span>
          <span class="small nowrap">Copy of the hub taken ${fmtDate(db.snapshot, null)}. Nothing is written to the hub. Nothing prints.</span>
        </div>
        <div style=${st('display: flex; align-items: center; gap: 10px')}>
          <span class="small nowrap" style=${st('font-weight: 600; color: #1f1f1d')}>Put a pack on:</span>
          ${quick('good', 'Good pack')}${quick('light', 'A bit light')}${quick('under', 'Under minimum')}${quick('over', 'Over maximum')}
          <label for="typed" class="nowrap" style=${st('margin-left: 6px')}>or grams</label>
          <input id="typed" type="number" inputmode="numeric" min="0" step="5" aria-label="Weight on the scale, in grams" value=${typed[0]} onChange=${function (e) { typed[1](e.target.value); }}
            onKeyDown=${function (e) { if (e.key === 'Enter' && typedOk) act({ type: 'putOn', gross: typedN, at: Date.now() }); }} />
          <button type="button" class="pbtn" disabled=${!typedOk} onClick=${function () { act({ type: 'putOn', gross: typedN, at: Date.now() }); }}>Put on</button>
          <button type="button" class="pbtn" style=${st('margin-left: auto')} disabled=${!s.scale} onClick=${function () { act({ type: 'takeOff' }); }}>Take pack off</button>
          <button type="button" class=${'pbtn' + (s.printer.mouth ? ' pbtn-strong' : '')} disabled=${!s.printer.mouth} onClick=${function () { act({ type: 'takeLabel', at: Date.now() }); }}>Take the label</button>
        </div>
      </div>
      <span class="small">${note} Packaging is taken as ${M.PACKAGING_G} g for every pack, because the hub holds no packaging weights yet.</span>
      <div style=${st('display: flex; align-items: center; gap: 16px; flex-wrap: wrap')}>
        <span class="small" style=${st('flex: 1 1 300px')}><b>Printer:</b> ${s.printer.mouth
          ? 'holding ' + s.printer.mouth.no + ', ' + s.printer.mouth.name + ', ' + R.kg(s.printer.mouth.net) + ' kg.' + (s.printer.waiting ? ' Waiting behind it: ' + s.printer.waiting.no + '.' : '')
          : (s.autoTake ? 'each label is taken as it prints.' : 'no label in it.')}</span>
        <span role="group" aria-label="Roll loaded in the printer" style=${st('display: flex; align-items: center; gap: 8px')}>
          <span class="small nowrap" style=${st('font-weight: 600; color: #1f1f1d')}>Roll loaded:</span>
          ${R.ROLLS.map(function (f) {
            return html`<button key=${f} type="button" aria-pressed=${s.roll === f} class=${'pbtn' + (s.roll === f ? ' pbtn-strong' : '')} style=${st('height: 44px')}
              onClick=${function () { act({ type: 'roll', roll: f }); }}>${f === 'main' ? 'Main size' : 'A different size'}</button>`;
          })}
        </span>
        <label><input type="checkbox" checked=${s.autoTake} onChange=${function (e) { act({ type: 'autoTake', on: e.target.checked }); }} /> Take each label as it prints (untick to try a label left in the printer)</label>
        <label><input type="checkbox" checked=${sound} onChange=${function (e) { setSound(e.target.checked); }} /> Buzz when a pack is refused</label>
      </div>
      <div>
        <div style=${st('display: flex; align-items: baseline; gap: 16px; margin-bottom: 6px')}>
          <span style=${st('font: 600 16px/22px var(--font-ui)')}>Labels "printed" so far: ${s.log.length}</span>
          <span class="small" style=${st('flex: 1 1 auto')}>Plain facts only. The real label designs are a later job.</span>
          ${confirmReset[0]
            ? html`<span class="small">Clear the run and every label below?</span>
                <button type="button" class="pbtn" style=${st('height: 40px')} onClick=${function () { confirmReset[1](false); act({ type: 'reset' }); }}>Yes, clear everything</button>
                <button type="button" class="pbtn" style=${st('height: 40px')} onClick=${function () { confirmReset[1](false); }}>No, keep it</button>`
            : html`<button type="button" class="pbtn" style=${st('height: 40px')} onClick=${function () { confirmReset[1](true); }}>Start the prototype again</button>`}
        </div>
        <div class="lscroll" id="label-log">
          ${s.log.length === 0 ? html`<span class="small">No labels yet.</span>` : html`<table class="ltable">
            <thead><tr><th>Label number</th><th>Product</th><th>Meat weight</th><th>On the scale</th><th>Batch</th><th>Box</th><th>Time</th><th>Sold as</th><th>Date on the label</th><th>SKU</th><th>Label design</th></tr></thead>
            <tbody>${s.log.slice(0, 100).map(function (l) {
              return html`<tr key=${l.no}><td>${l.no}</td><td>${l.name}</td><td>${R.kg(l.net)} kg</td><td>${R.kg(l.gross)} kg</td><td>${l.batch}</td><td>${l.box == null ? 'None' : 'Box ' + l.box}</td><td>${fmtTime(l.at)}</td>
                <td>${R.storageWord(l.storage)}</td><td>${l.date ? l.date.word + ' ' + (l.date.iso ? fmtDate(l.date.iso, null) : 'not set in the hub') : ''}</td><td>${l.sku || ''}</td><td>${l.fmt ? 'Format ' + l.fmt : ''}</td></tr>`;
            })}</tbody></table>`}
        </div>
        <span class="small" style=${st('display: block; margin-top: 8px')}><b>Pretend for now:</b> the roll is set with the "Roll loaded" buttons, because there is no real printer to detect it. Label formats 8, 9 and 10 are three designs on one size of label, so every product here prints on the main roll. "A different size" stands in for any other roll, to show what happens when the wrong one is in. A product with no format in the hub is treated as format 8.
          So that Fresh can be tried, Beef Ribeye Steak 190g, Beef Mince 400g and Pork Chipolata Sausages 400g have a made-up fresh pack here with a 7-day shelf life. The Christmas birds' fresh packs are switched off in the hub and switched on in this copy; they have no shelf life in the hub, so they are refused. Nothing is changed in the hub.</span>
        <span class="small" style=${st('display: block; margin-top: 8px')}>Not built yet: starting by species or product, older batches, "No batch", boxes and pallets, find a label, sign in, picking the size by weight, bulk trim.</span>
      </div>
    </div>`;
  }

  // ---------------------------------------------------------------- app
  var audio = null;
  function buzz() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      audio = audio || new AC();
      var o = audio.createOscillator(), g = audio.createGain();
      o.type = 'square'; o.frequency.value = 140; g.gain.value = 0.08;
      o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.35);
    } catch (e) { /* no sound is fine */ }
  }
  function load(db, saved) {
    try {
      var s = saved || JSON.parse(window.localStorage.getItem(STORE_KEY) || 'null');
      if (!s || typeof s !== 'object' || !s.printer || !s.box) return M.init();
      if (s.subId && !db.subs[s.subId]) return M.init();
      if (s.run && (!db.subs[s.run.subId] || s.run.order.some(function (id) { return !db.packs[id]; }))) return M.init();
      if (s.screen === 'run' && !s.run) return M.init();
      if (s.run && !s.run.storage) s.run.storage = 'FR';
      if (R.ROLLS.indexOf(s.roll) < 0) s.roll = R.DEFAULT_ROLL;
      if (s.weigh && (s.weigh.kind === 'roll' || s.weigh.kind === 'rollDone') && R.ROLLS.indexOf(s.weigh.need) < 0) s.weigh = null;
      return Object.assign(M.init(), s);
    } catch (e) { return M.init(); }
  }

  function App(props) {
    var db = props.db;
    var state = React.useState(function () { return load(db, props.saved); });
    var s = state[0], setS = state[1];
    var soundState = React.useState(true);
    var ref = React.useRef(s); ref.current = s;
    var act = React.useCallback(function (a) {
      var before = ref.current, after = M.step(db, before, a);
      if (soundState[0] && after.weigh && (after.weigh.kind === 'refused' || after.weigh.kind === 'roll') && after.weigh !== before.weigh) buzz();
      ref.current = after; setS(after);
    }, [db, soundState[0]]);

    React.useEffect(function () {
      try { window.localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* works without it */ }
    }, [s]);
    React.useEffect(function () {
      if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(function () { return ref.current; });
    }, []);

    // a real keyboard also types into the search
    React.useEffect(function () {
      function onKey(e) {
        var cur = ref.current;
        if (!cur.run || !cur.run.searching || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
        if (e.key === 'Escape') act({ type: 'searchClose' });
        else if (e.key === 'Backspace') { e.preventDefault(); act({ type: 'q', q: cur.run.q.slice(0, -1) }); }
        else if (/^[a-z0-9 ]$/i.test(e.key)) { e.preventDefault(); act({ type: 'q', q: cur.run.q + e.key.toLowerCase() }); }
      }
      window.addEventListener('keydown', onKey);
      return function () { window.removeEventListener('keydown', onKey); };
    }, [act]);

    // shrink the 1366 px station screen to fit a narrower window
    React.useLayoutEffect(function () {
      function fit() {
        var el = document.getElementById('fit'), outer = document.getElementById('outer');
        if (!el || !outer) return;
        // also by height, so the station screen and the scale buttons under it show together (not below 60%)
        var dock = document.getElementById('dock');
        var need = 768 + 16 + 18 + (dock ? dock.offsetHeight : 100) + 8;
        var kw = (document.documentElement.clientWidth - 32) / 1366;
        var kh = Math.max(0.6, (document.documentElement.clientHeight - 24) / need);
        var k = Math.min(1, kw, kh);
        el.style.transform = 'scale(' + k + ')';
        outer.style.height = Math.ceil(el.offsetHeight * k + 32) + 'px';
        outer.style.width = Math.ceil(1366 * k + 32) + 'px';
        outer.style.margin = '0 auto';
      }
      fit();
      window.addEventListener('resize', fit);
      return function () { window.removeEventListener('resize', fit); };
    });

    return html`<div id="outer"><div id="fit">
      <div class="bb-touch" style=${st('position: relative; overflow: hidden; width: 1366px; height: 768px; box-sizing: border-box; display: flex; flex-direction: column; background: var(--bg); color: var(--ink); font-family: var(--font-ui)')}>
        ${TopBar(s)}
        ${s.screen === 'run' && s.run ? html`<${RunScreen} s=${s} db=${db} act=${act} />` : html`<${StartScreen} s=${s} db=${db} act=${act} />`}
      </div>
      <${Strip} s=${s} db=${db} act=${act} sound=${soundState[0]} setSound=${soundState[1]} />
    </div></div>`;
  }

  function start(DATA, saved) {
    var db = buildDb(DATA);
    ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} db=${db} saved=${saved && saved.screen ? saved : null} />`);
  }
  function fail(msg) {
    document.getElementById('root').innerHTML = '<p style="font:16px/24px sans-serif;padding:24px">The prototype could not load its copy of the hub data (' + msg + '). Reload the page to try again.</p>';
  }
  fetch('data.json').then(function (r) { if (!r.ok) throw new Error('data.json ' + r.status); return r.json(); }).then(function (DATA) {
    var hot = window.claude && window.claude.hot;
    if (hot && hot.ready) hot.ready(function (saved) { start(DATA, saved); });
    else start(DATA, hot && hot.data);
  }).catch(function (e) { fail(e && e.message ? e.message : 'unknown error'); });
})();
