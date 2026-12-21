// Labeller prototype. Slice 1: pick a batch in production, label packs with a pretend scale, end the run.
// Slice 2: start by species or product, older batches, "No batch", and the batch search and sort.
// The screens follow the signed-off drawings 1a to 1e, 2, 3 and 5 on the "Labeller screens" canvas.
// Added 21 Dec 2026 after Ben's request: a Frozen/Fresh control and a check on the roll in the printer.
// The rules are in rules.js, the start screen's lists in lists.js and the run logic in machine.js; this file only draws the state.
(function () {
  'use strict';
  var React = window.React, ReactDOM = window.ReactDOM;
  var html = window.htm.bind(React.createElement);
  var UI = window.BBInternal, R = window.LabellerRules, M = window.LabellerMachine, L = window.LabellerLists;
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
  // A long product name must still fit its button: step the name's type down until it does.
  function useTileFit() {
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
  }
  var LATER = 'Not built yet. It comes in a later slice.';
  // how each size of roll is named on screen, until the sizes in mm are known
  var ROLL = { main: { the: 'the main roll', a: 'main size', load: 'Main roll loaded' }, other: { the: 'a different roll', a: 'a different size', load: 'A different roll loaded' } };

  // ---------------------------------------------------------------- data
  function buildDb(DATA) {
    var db = { packs: {}, subs: {}, snapshot: DATA.snapshot, groupOrder: DATA.groupOrder, allPacks: DATA.packs,
      classes: DATA.classes, clsNames: {}, hubSubs: DATA.subs };
    DATA.classes.forEach(function (c) { db.clsNames[c.code] = c.name; });
    DATA.packs.forEach(function (p) { db.packs[p.id] = p; });
    DATA.subs.forEach(function (s) { db.subs[s.id] = s; });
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

  // ---------------------------------------------------------------- start screen (drawings 1a to 1e)
  var SORT_BATCH = [{ id: 'last', label: 'Last labelled' }, { id: 'new', label: 'Newest' }];
  var SORT_PRODUCT = [{ id: 'used', label: 'Most used' }, { id: 'az', label: 'A to Z' }];
  function lastText(db, e) {
    return e.last ? 'last labelled ' + fmtDate(e.last, R.dayIso(Date.now())) : 'nothing labelled yet';
  }
  // short: where there is little room, leave out when it was last labelled so the farm and kill date are not cut off
  function entryDetail(db, e, short) {
    var sub = e.sub, bits = [];
    if (sub && sub.made) bits.push('No farm or kill date');
    else if (sub && sub.type === 'Manual') bits.push('Hand-made');
    else if (e.farm) bits.push(e.farm);
    if (e.killed) bits.push('killed ' + fmtDate(e.killed, db.snapshot));
    // a row with sub-batches has a longer count beside it, so its last-labelled date is written shorter
    if (!short || !bits.length) bits.push(e.m ? lastText(db, e).replace(/^last /, '').replace(/ \d{4}$/, '') : lastText(db, e));
    return bits.join(' · ');
  }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function codeDate(ms) { var d = new Date(ms); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }

  function StartScreen(props) {
    var s = props.s, db = props.db, act = props.act, S = s.start;
    var now = Date.now(), done = L.printed(s.log);
    var all = L.entries(db.hubSubs, s, now);
    var sel = s.subId ? db.subs[s.subId] : null;
    var clsName = db.clsNames;
    var by = S.by, isNone = by === 'batch' && S.list === 'none';
    useTileFit();

    // ---- batch rows, shared by the wide list (by batch) and the narrow one beside a species or product
    function rowsOf(list) {
      var rows = [];
      list.forEach(function (e) {
        rows.push({ key: e.key, e: e });
        if (e.m && s.openMaster === e.code) e.subs.forEach(function (sub) { rows.push({ key: 's-' + sub.id, e: e, child: sub }); });
      });
      return rows;
    }
    // the page asked for, or the page that shows what is chosen
    function paged(rows, per, page, chosen) {
      var pages = Math.max(1, Math.ceil(rows.length / per));
      if (page == null) { var i = rows.findIndex(chosen); page = i < 0 ? 0 : Math.floor(i / per); }
      page = Math.min(page, pages - 1);
      return { pages: pages, page: page, items: rows.slice(page * per, page * per + per) };
    }
    function isChosenRow(r) { return r.child ? r.child.id === s.subId : !r.e.m && r.e.sub.id === s.subId; }
    function row(r, narrow) {
      var e = r.e, master = e.m && !r.child, sub = r.child || e.sub;
      var open = master && s.openMaster === e.code, on = !master && s.subId === sub.id;
      var ex = r.child && done[sub.code];
      var packs = r.child ? sub.labels + (ex ? ex.n : 0) : e.labels;
      var detail = r.child ? cap(lastText(db, { last: ex ? R.dayIso(ex.last) : sub.last })) : entryDetail(db, e, narrow || S.searching);
      var count = (master ? plural(e.subs.length, 'sub-batch', 'sub-batches') + (narrow || S.searching ? '' : ' · ' + plural(packs, 'pack', 'packs')) : plural(packs, 'pack', 'packs'));
      var list = e.live ? 'live' : 'older';
      function pick() {
        // in a search, a batch with one sub-batch is chosen in one tap and the list behind opens on it
        if (master && S.searching && by === 'batch' && e.subs.length === 1) act({ type: 'selectSub', id: e.subs[0].id, list: list, master: e.code });
        else if (master) act({ type: 'openMaster', code: e.code, subIds: e.subs.map(function (x) { return x.id; }) });
        else act({ type: 'selectSub', id: sub.id, list: list, master: r.child ? e.code : null });
      }
      return html`<button key=${r.key} type="button" class=${'brow' + (on ? ' brow-on' : '')} aria-pressed=${master ? undefined : on} aria-expanded=${master ? open : undefined}
        style=${st('flex: none; height: ' + (narrow ? 60 : 52) + 'px; gap: var(--space-3);' + (narrow ? ' padding: 0 var(--space-3);' : '') + (r.child ? ' margin-left: ' + (narrow ? 28 : 40) + 'px; width: auto;' : ''))} onClick=${pick}>
        ${master ? Icon(open ? 'chevron-down' : 'chevron-right') : !r.child && !narrow ? html`<span style=${st('flex: none; width: 24px')}></span>` : null}
        ${narrow
          ? html`<span class="cell" style=${st('flex: 1 1 auto; gap: 0')}><span class="heading-sm ell" style=${st('font-size: 17px')}>${r.child ? sub.code : e.code}</span><span class="caption muted ell">${detail}</span></span>`
          : html`<${React.Fragment}><span class="heading-sm nowrap" style=${st('font-size: 18px')}>${r.child ? sub.code : e.code}</span>
              ${r.child ? null : Pill('neutral', e.clsName)}
              ${S.searching && !r.child ? html`<span class="caption nowrap" style=${st('flex: none; font-weight: 600')}>${e.live ? 'In production' : 'Older'}</span>` : null}
              <span class="body muted ell" style=${st('flex: 1 1 auto')}>${detail}</span><//>`}
        <span class="body nowrap" style=${st('flex: none; font-variant-numeric: tabular-nums')}>${count}</span>
      </button>`;
    }
    function pager(pg, text, type) {
      return html`<div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-3); min-height: 44px')}>
        <span class="body muted" style=${st('flex-grow: 1')}>${pg.pages > 1 ? 'Page ' + (pg.page + 1) + ' of ' + pg.pages + (text ? ' · ' : '') : ''}${text}</span>
        ${pg.pages > 1 ? Btn('Back', { disabled: pg.page === 0, onClick: function () { act({ type: type, page: pg.page - 1 }); } }) : null}
        ${pg.pages > 1 ? Btn('Next page', { disabled: pg.page >= pg.pages - 1, onClick: function () { act({ type: type, page: pg.page + 1 }); } }) : null}
      </div>`;
    }
    function listTab(on, label, onClick, disabled) {
      return html`<button type="button" aria-pressed=${on} disabled=${!!disabled} class=${'gtab' + (on ? ' gtab-on' : '')} style=${st('flex: none; height: 48px; padding: 0 var(--space-5); font-size: 16px')} onClick=${onClick}>${label}</button>`;
    }
    function head(title, note) {
      return html`<div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-3); min-height: 48px')}>
        <span class="section-title nowrap">${title}</span><span class="body muted ell" style=${st('flex: 1 1 auto')}>${note}</span></div>`;
    }
    function searchHead(n, one, many, what) {
      var q = S.q.trim();
      return html`<div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-3); min-height: 56px')}>
        <span class="section-title ell" style=${st('flex: 1 1 auto')}>${!q ? what : n === 0 ? 'Nothing matches "' + q + '"' : n + ' ' + (n === 1 ? one : many) + ' "' + q + '"'}</span>
        <button type="button" class="sortbtn" onClick=${function () { act({ type: 'startSearchClose' }); }}>Close search</button></div>`;
    }
    var CARD = 'background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-3)';

    // ---- the code card for "No batch"
    function codeCard(cls) {
      var code = R.noBatchCode(cls, now), t = new Date(now);
      var next = R.noBatchCode(cls, new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1).getTime());
      var n = done[code] ? done[code].n : 0;
      return html`<div style=${st(CARD)}>
        <span class="caption muted">Batch code on every label</span>
        <span style=${st('font: 700 40px/44px var(--font-ui); font-variant-numeric: tabular-nums')}>${code}</span>
        <span class="body">${clsName[cls]}, labelled on ${codeDate(now)}.${n ? ' ' + plural(n, 'pack', 'packs') + ' so far.' : ''}</span>
        <span class="body">Every pack labelled this way today gets this code. Tomorrow the code is ${next}.</span>
        <span class="body">The label carries no farm, breed or kill date, because none is known.</span>
      </div>`;
    }

    // ---- left and right halves
    var left, right, wide = false;
    var runEnded = s.lastRun ? html`<span class="heading-sm">Run ended</span>
      <span class="body">${plural(s.lastRun.n, 'pack', 'packs')} · ${kgTotal(s.lastRun.grams)} · ${plural(s.lastRun.products, 'product', 'products')}, from ${s.lastRun.code || 'the batch'}.</span>` : null;

    if (by === 'batch') {
      var older = S.list === 'older';
      var mine = all.filter(function (e) { return e.live === !older; });
      var bar = html`<div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-1)')}>
        ${listTab(S.list === 'live', 'In production', function () { act({ type: 'startList', list: 'live' }); })}
        ${listTab(older, 'Older batches', function () { act({ type: 'startList', list: 'older' }); })}
        <div style=${st('flex-grow: 1')}></div>
        ${listTab(isNone, 'No batch', function () { act({ type: 'startList', list: 'none' }); })}
      </div>`;
      if (S.searching) {
        wide = true;
        var hits = L.sorted(L.searchBatches(all, S.q, db.allPacks), 'last');
        var ph = paged(rowsOf(hits), 6, S.page, isChosenRow);
        left = html`${searchHead(hits.length, 'batch matches', 'batches match', 'Search all open batches')}
          ${S.q.trim() ? null : html`<span class="body muted">Type a batch number, farm, species or product. Both lists are searched.</span>`}
          <div style=${st('display: flex; flex-direction: column; gap: 6px')}>${ph.items.map(function (r) { return row(r); })}</div>
          <div style=${st('flex-grow: 1')}></div>
          ${hits.length ? pager(ph, '', 'listPage') : null}`;
      } else if (isNone) {
        left = html`${bar}
          <div style=${st('flex: none; display: flex; align-items: baseline; gap: var(--space-3)')}><span class="heading-sm nowrap">1. Choose what you are labelling</span>
            <span class="body muted ell" style=${st('flex: 1 1 auto')}>The station makes the code from this and today's date</span></div>
          <div style=${st('flex-grow: 1; min-height: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); gap: var(--space-2)')}>
            ${L.noBatchClasses(db.classes, db.allPacks).map(function (c) {
              return html`<button key=${c.code} type="button" aria-pressed=${S.none === c.code} class=${'tile' + (S.none === c.code ? ' tile-on' : '')} onClick=${function () { act({ type: 'pickNone', cls: c.code }); }}>
                <span class="tile-l"><span class="tile-name">${c.name}</span><span class="caption muted">${R.noBatchCode(c.code, now)}</span></span></button>`;
            })}
          </div>
          <span class="caption muted">Beef is not offered. Every beef pack must carry the batch that links it to its animals.</span>`;
      } else {
        var pg = paged(rowsOf(L.sorted(mine, S.sorts[S.list])), 6, S.page, isChosenRow);
        left = html`${bar}
          <div style=${st('flex: none; display: flex; align-items: baseline; gap: var(--space-3)')}>
            <span class="heading-sm nowrap">${older ? '1. Find an older batch' : '1. Choose the batch, then its sub-batch'}</span>
            <span class="body muted ell" style=${st('flex: 1 1 auto')}>${older ? 'Open batches not in production' : 'Labelled or opened in the last 7 days'}</span>
          </div>
          <div style=${st('display: flex; flex-direction: column; gap: 6px')}>
            ${pg.items.length ? pg.items.map(function (r) { return row(r); }) : html`<span class="body muted">${older ? 'There are no older open batches.' : 'No batch has been labelled or opened in the last 7 days.'}</span>`}
          </div>
          <div style=${st('flex-grow: 1')}></div>
          ${pager(pg, older ? plural(mine.length, 'older batch', 'older batches') : plural(mine.length, 'batch', 'batches') + ' in production', 'listPage')}`;
      }
      if (isNone) {
        right = html`${head('No batch', 'Code made by the station')}
          ${S.none ? codeCard(S.none) : html`<div style=${st(CARD)}><span class="body">Use this when a pack's batch is not known.</span><span class="body muted">Tap what you are labelling on the left. The station then shows the batch code it will put on every label.</span></div>`}`;
      } else if (sel) {
        var ids = {}, mineSel = done[sel.code] || { n: 0, by: {} };
        Object.keys(sel.counts).forEach(function (id) { ids[id] = sel.counts[id][0]; });
        Object.keys(mineSel.by).forEach(function (id) { ids[id] = (ids[id] || 0) + mineSel.by[id][0]; });
        var soFar = Object.keys(ids).map(function (id) { return { name: db.packs[id] ? db.packs[id].name : 'A product no longer active', n: ids[id] }; })
          .sort(function (a, b) { return b.n - a.n || byName(a, b); });
        right = html`${head(sel.code, (sel.master ? 'Sub-batch of ' + sel.master + ' · ' : '') + sel.clsName)}
          <div style=${st('flex-grow: 1; min-height: 0; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: var(--space-3) var(--space-4); display: flex; flex-direction: column')}>
            <span class="heading-sm">Labelled from this sub-batch so far</span>
            ${soFar.length === 0 ? html`<span class="body muted" style=${st('margin-top: var(--space-3)')}>Nothing has been labelled from this sub-batch yet.</span>` : null}
            ${soFar.slice(0, 6).map(function (p, i) {
              return html`<div key=${i} class="row" style=${st('flex: 0 0 52px; min-height: 0; border-top: 1px solid var(--line); margin-top: var(--space-1)')}>
                <span class="body ell" style=${st('flex: 1 1 auto')}>${p.name}</span><span class="heading-sm" style=${st('font-variant-numeric: tabular-nums')}>${p.n.toLocaleString('en-GB')}</span></div>`;
            })}
            <div style=${st('flex-grow: 1')}></div>
            ${soFar.length ? html`<div class="row" style=${st('flex: none; border-top: 1px solid var(--line); padding-top: var(--space-2); margin-top: var(--space-1)')}>
              <span class="body muted" style=${st('flex-grow: 1')}>${soFar.length > 6 ? 'and ' + plural(soFar.length - 6, 'more product', 'more products') : 'All products shown'}</span>
              <span class="heading-sm nowrap">${plural(sel.labels + mineSel.n, 'pack', 'packs')}</span></div>` : null}
          </div>`;
      } else {
        right = html`${head(older ? 'Older batches' : 'Choose a batch', older ? 'Look-up' : '')}
          <div style=${st(CARD)}>
            ${older ? html`<span class="body">Every open batch that is not in production, ${S.sorts.older === 'new' ? 'newest' : 'last labelled'} first.</span>
                <span class="body">Search by batch number, farm or product.</span>
                <span class="body">Start labelling an older batch and it moves back to "In production".</span>`
              : html`${runEnded}<span class="body">Tap a batch on the left, then tap Start labelling.</span>
                <span class="body muted">A batch with several sub-batches opens to show them.</span>`}
          </div>`;
      }
    } else {
      var pack = by === 'product' && S.packId ? db.packs[S.packId] : null;
      if (by === 'species') {
        left = html`${head('1. Choose the species', 'Species first, then made products, as the hub groups them')}
          <div style=${st('flex-grow: 1; min-height: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); gap: var(--space-2)')}>
            ${L.species(db.classes, all, db.allPacks).map(function (c) {
              return html`<button key=${c.code} type="button" aria-pressed=${S.cls === c.code} class=${'tile' + (S.cls === c.code ? ' tile-on' : '')} onClick=${function () { act({ type: 'pickCls', cls: c.code }); }}>
                <span class="tile-l"><span class="tile-name">${c.name}</span><span class="caption muted">${plural(c.n, 'open batch', 'open batches')}</span></span></button>`;
            })}
          </div>
          <span class="caption muted">Anything with no open batch today is left out.</span>`;
      } else {
        var packs = L.startPacks(db.allPacks, S.sorts.product, done), total = packs.length;
        if (S.searching) { wide = true; packs = L.searchPacks(packs, S.q); }
        var per = packs.length > 12 ? 11 : 12;
        var pp = paged(packs, per, S.page, function (p) { return p.id === S.packId; });
        left = html`${S.searching ? searchHead(packs.length, 'product matches', 'products match', 'Search products')
            : head('1. Choose the product', plural(total, 'product', 'products') + ', ' + (S.sorts.product === 'az' ? 'A to Z' : 'most used first'))}
          ${S.searching && !S.q.trim() ? html`<span class="body muted">Type a few letters of the product name.</span>` : null}
          <div style=${st('flex-grow: 1; min-height: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); gap: var(--space-2)')}>
            ${pp.items.map(function (p) {
              var on = p.id === S.packId;
              var bad = p.target == null || p.max < p.target || p.min > p.target;
              var none = L.batchesFor(all, p, db.allPacks).length === 0;
              return html`<button key=${p.id} type="button" aria-pressed=${on} class=${'tile' + (on ? ' tile-on' : '')} onClick=${function () { act({ type: 'pickStartPack', id: p.id }); }}>
                <span class="tile-l"><span class="tile-name">${p.name}</span>
                ${bad ? html`<span class="caption" style=${st('color: var(--danger)')}>Weights need correcting</span>`
                  : p.life == null ? html`<span class="caption" style=${st('color: var(--danger)')}>No shelf life in the hub</span>`
                  : none ? html`<span class="caption" style=${st('font-weight: 600')}>No open batch</span>`
                  : html`<span class="caption muted">${clsName[p.cls]}</span>`}</span></button>`;
            })}
            ${pp.pages > 1 ? html`<button type="button" class="tile tile-more" onClick=${function () { act({ type: 'listPage', page: (pp.page + 1) % pp.pages }); }}>
              <span class="tile-l" style=${st('justify-content: center')}><span class="tile-name">${pp.page + 1 < pp.pages ? 'Next page' : 'First page'}</span><span class="caption muted">Page ${pp.page + 1} of ${pp.pages}</span></span>${Icon('arrow-right')}</button>` : null}
          </div>`;
      }
      // step 2: the batches of that species, or the batches that product can come from
      var about = by === 'species' ? (S.cls ? clsName[S.cls] : '') : (pack ? clsName[pack.cls] : '');
      var from = by === 'species' ? all.filter(function (e) { return e.cls === S.cls; }) : pack ? L.batchesFor(all, pack, db.allPacks) : [];
      if (!about) {
        right = html`${head('2. Choose the batch, then its sub-batch', '')}
          <div style=${st(CARD)}><span class="body">${by === 'species' ? 'Tap a species on the left first.' : 'Tap a product on the left first.'}</span>
          <span class="body muted">${by === 'species' ? 'Its open batches then show here.' : 'The batches it can come from then show here. The run opens with that product already chosen.'}</span></div>`;
      } else if (!from.length) {
        right = html`${head('2. No open batch', about)}
          ${pack.beef || pack.cls === 'BEE' ? html`<div style=${st(CARD)}><span class="heading-sm">This product needs a batch</span>
              <span class="body">${pack.name} contains beef, so it cannot be labelled with "No batch". Open a batch for it in the hub first.</span></div>`
            : S.none ? codeCard(S.none)
            : html`<div style=${st(CARD)}><span class="body">No open batch in the hub offers ${pack.name}.</span>
              <span class="body">You can label it with a code the station makes for today: <b>${R.noBatchCode(pack.cls, now)}</b>.</span>
              ${Btn('Use No batch', { onClick: function () { act({ type: 'pickNone', cls: pack.cls }); } })}</div>`}`;
      } else {
        var live = from.filter(function (e) { return e.live; }), old = from.filter(function (e) { return !e.live; });
        var side = S.side || (live.length ? 'live' : 'older');
        var ps = paged(rowsOf(L.sorted(side === 'live' ? live : old, side === 'live' ? 'last' : 'new')), 5, S.sidePage, isChosenRow);
        right = html`${head('2. Choose the batch, then its sub-batch', '')}
          <div style=${st('flex: none; display: flex; gap: var(--space-1)')}>
            ${listTab(side === 'live', 'In production (' + live.length + ')', function () { act({ type: 'side', side: 'live' }); }, !live.length)}
            ${listTab(side === 'older', 'Older (' + old.length + ')', function () { act({ type: 'side', side: 'older' }); }, !old.length)}
          </div>
          <div style=${st('display: flex; flex-direction: column; gap: 6px')}>${ps.items.map(function (r) { return row(r, true); })}</div>
          <div style=${st('flex-grow: 1')}></div>
          ${ps.pages > 1 ? pager(ps, '', 'sidePage') : html`<span class="caption muted">${by === 'species' ? 'Open ' + about + ' batches.' : 'Only batches this product can come from are shown.'}</span>`}`;
      }
    }
    if (S.searching) right = html`<${Keys} q=${S.q} digits=${true} onQ=${function (q) { act({ type: 'startQ', q: q }); }} onDone=${function () { act({ type: 'startSearchClose' }); }} />`;

    // ---- the bar at the foot: what has been chosen
    var ready = !!(sel || S.none);
    var batchCell = S.none ? 'No batch · ' + clsName[S.none] : sel ? (sel.made ? 'No batch' : sel.master || 'Not under a batch') + ' · ' + sel.clsName : 'Not chosen yet';
    var prodCell = by === 'product' ? (S.packId ? db.packs[S.packId].name : 'Not chosen yet') : 'Chosen on the next screen';
    var why = by === 'species' && !S.cls ? 'Choose a species first' : by === 'product' && !S.packId ? 'Choose a product first' : isNone ? 'Choose what you are labelling first' : 'Choose a batch first';
    var sorts = by === 'product' ? SORT_PRODUCT : SORT_BATCH, sortNow = by === 'product' ? S.sorts.product : S.sorts[S.list];
    var sortLabel = (sorts.filter(function (o) { return o.id === sortNow; })[0] || {}).label;
    var byBtn = function (id, label) {
      return html`<button type="button" role="tab" aria-selected=${by === id} class=${'gtab' + (by === id ? ' gtab-on' : '')} style=${st('flex: none; padding: 0 var(--space-5); font-size: 16px')} onClick=${function () { act({ type: 'startBy', by: id }); }}>${label}</button>`;
    };

    return html`<${React.Fragment}>
      <div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-4); padding: var(--space-3) var(--space-5); background: var(--surface); border-bottom: 1px solid var(--line); min-height: 80px; box-sizing: border-box')}>
        <span style=${st('font: 600 22px/28px var(--font-ui)')} class="nowrap">Start a run</span>
        <span class="body muted nowrap" style=${st('margin-left: var(--space-4)')}>Start labelling by</span>
        <div role="tablist" aria-label="Start labelling by" style=${st('display: flex; gap: var(--space-1)')}>${byBtn('batch', 'Batch')}${byBtn('species', 'Species')}${byBtn('product', 'Product')}</div>
        <div style=${st('flex-grow: 1')}></div>
        ${by === 'species' ? null : html`<div style=${st('flex: 0 0 300px; display: flex')}><button type="button" class=${'sfield' + (S.searching ? ' sfield-on' : '')} aria-label=${by === 'product' ? 'Search products' : 'Search batches'}
            onClick=${function () { if (!S.searching) act({ type: 'startSearch' }); }}>${Icon('search')}<span class="sfield-t">${S.searching ? (S.q || 'Type to search') : by === 'product' ? 'Search products' : 'Search batches'}</span></button></div>`}
        ${by === 'species' || isNone || S.searching ? null : html`<div style=${st('position: relative; flex: none')}>
          <button type="button" class="sortbtn" aria-haspopup="menu" aria-expanded=${S.sortOpen} onClick=${function () { act({ type: 'startSortOpen' }); }}><span>Sort: ${sortLabel}</span>${Icon('chevron-down')}</button>
          ${S.sortOpen ? html`<div class="menu" role="menu" aria-label="Sort the list">${sorts.map(function (o) {
            return html`<button key=${o.id} type="button" role="menuitem" class=${'menu-opt' + (sortNow === o.id ? ' menu-on' : '')} onClick=${function () { act({ type: 'startSort', sort: o.id }); }}><span>${o.label}</span>${sortNow === o.id ? Icon('check') : null}</button>`;
          })}</div>` : null}</div>`}
      </div>
      <div style=${st('flex-grow: 1; min-height: 0; display: flex; gap: var(--space-4); padding: var(--space-3) var(--space-4)')}>
        <div style=${st('flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: var(--space-2)')}>${left}</div>
        <div style=${st('flex: 0 0 ' + (wide ? 600 : 420) + 'px; min-width: 0; display: flex; flex-direction: column; gap: var(--space-2)')}>${right}</div>
      </div>
      <div style=${st('height: 72px; flex: none; display: flex; align-items: center; gap: var(--space-6); padding: 0 var(--space-5); background: var(--surface); border-top: 1px solid var(--line)')}>
        <div class="cell" style=${st('flex: none')}><span class="caption muted">Batch</span><span class="section-title nowrap">${batchCell}</span></div>
        <div class="cell" style=${st('flex: none')}><span class="caption muted">Sub-batch</span><span class="section-title nowrap">${S.none ? R.noBatchCode(S.none, now) : sel ? sel.code : 'Not chosen yet'}</span></div>
        <div class="cell" style=${st('flex: 1 1 auto')}><span class="caption muted">Product</span><span class="section-title ell">${prodCell}</span></div>
        ${Btn('Start labelling', { variant: 'primary', icon: 'play', disabled: !ready, reason: why, onClick: function () { act({ type: 'start', at: Date.now() }); } })}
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
      if (R.needsBatch(p, sub)) return 'Beef needs a batch';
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
    // a run started by product opens on the page that shows that product
    var page = run.page == null ? Math.max(0, Math.floor(list.findIndex(function (p) { return p.id === run.packId; }) / 7)) : run.page;
    page = Math.min(page, pages - 1);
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
    var q = props.q, onQ = props.onQ;
    var key = function (ch) { return html`<button key=${ch} type="button" class="key" onClick=${function () { onQ(q + ch); }}>${ch.toUpperCase()}</button>`; };
    return html`<div style=${st('flex-grow: 1; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: var(--space-3); display: flex; flex-direction: column; justify-content: center; gap: var(--space-2)')}>
      ${props.digits ? html`<div class="krow">${'1234567890'.split('').map(key)}</div>` : null}
      <div class="krow">${'qwertyuiop'.split('').map(key)}</div>
      <div class="krow">${'asdfghjkl'.split('').map(key)}<button type="button" class=${'key key-word' + (props.digits ? ' key-wide' : '')} onClick=${function () { onQ(q.slice(0, -1)); }}>Delete</button></div>
      <div class="krow">${'zxcvbnm'.split('').map(key)}<button type="button" class=${'key key-word' + (props.digits ? ' key-wide' : '')} onClick=${function () { onQ(q + ' '); }}>Space</button>
        <button type="button" class="key key-done" onClick=${props.onDone}>Done</button></div>
    </div>`;
  }

  function RunScreen(props) {
    var s = props.s, db = props.db, act = props.act, run = s.run;
    var m = runModel(db, s), sub = m.sub;
    var detail = m.note || (sub.made ? 'Code made by the station. No farm, breed or kill date.' : '') || [sub.type === 'Manual' ? 'Hand-made' : sub.farm, sub.breed, sub.killed ? 'killed ' + fmtDate(sub.killed, db.snapshot) : null].filter(Boolean).join(' · ');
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

    useTileFit();

    var last = run.labels.slice(0, 3).map(function (l) { return R.kg(l.net) + ' kg at ' + fmtTime(l.at); }).join(' · ') || 'None yet';

    return html`<${React.Fragment}>
      <div style=${st('flex: none; display: flex; align-items: center; gap: var(--space-5); padding: var(--space-3) var(--space-5); background: var(--surface); border-bottom: 1px solid var(--line)')}>
        <div class="cell" style=${st('flex: none')}>
          <span class="caption muted nowrap">${sub.master ? 'Sub-batch of ' + sub.master : (sub.made ? 'No batch · ' : sub.type === 'Manual' ? 'Hand-made batch · ' : 'Batch · ') + sub.clsName}</span>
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
          ${run.searching ? html`<${Keys} q=${run.q} onQ=${function (q) { act({ type: 'q', q: q }); }} onDone=${function () { act({ type: 'searchClose' }); }} />` : html`<${BoxCard} s=${s} act=${act} />`}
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
        <span class="body muted">Ending the run takes you back to Start a run. Changing batch also ends the run.</span>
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
          So that Fresh can be tried, Beef Ribeye Steak 190g, Beef Mince 400g and Pork Chipolata Sausages 400g have a made-up fresh pack here with a 7-day shelf life. The Christmas birds' fresh packs are switched off in the hub and switched on in this copy; they have no shelf life in the hub, so they are refused. "No batch" leaves out 13 packs from other groups that contain beef; that list was made from their names, because most have no ingredients in the hub. Nothing is changed in the hub.</span>
        <span class="small" style=${st('display: block; margin-top: 8px')}>Not built yet: marking a batch "in production" by hand, boxes and pallets, find a label, sign in, picking the size by weight, bulk trim.</span>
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
      s.made = s.made || {}; s.started = s.started || {};
      if (!s.start || !s.start.sorts || (s.start.packId && !db.packs[s.start.packId])) s.start = M.initStart();
      if (s.subId && !M.subOf(db, s, s.subId)) return M.init();
      if (s.run && (!M.subOf(db, s, s.run.subId) || s.run.order.some(function (id) { return !db.packs[id]; }))) return M.init();
      if (s.screen === 'run' && !s.run) return M.init();
      if (s.run && !s.run.storage) s.run.storage = 'FR';
      if (R.ROLLS.indexOf(s.roll) < 0) s.roll = R.DEFAULT_ROLL;
      if (s.weigh && (s.weigh.kind === 'roll' || s.weigh.kind === 'rollDone') && R.ROLLS.indexOf(s.weigh.need) < 0) s.weigh = null;
      return Object.assign(M.init(), s);
    } catch (e) { return M.init(); }
  }

  function App(props) {
    var hub = props.db;
    var state = React.useState(function () { return load(hub, props.saved); });
    var s = state[0], setS = state[1];
    // the hub's batches plus any "No batch" ones made here, for drawing
    var db = React.useMemo(function () { return Object.assign({}, hub, { subs: Object.assign({}, hub.subs, s.made) }); }, [hub, s.made]);
    var soundState = React.useState(true);
    var ref = React.useRef(s); ref.current = s;
    var act = React.useCallback(function (a) {
      var before = ref.current, after = M.step(hub, before, a);
      if (soundState[0] && after.weigh && (after.weigh.kind === 'refused' || after.weigh.kind === 'roll') && after.weigh !== before.weigh) buzz();
      ref.current = after; setS(after);
    }, [hub, soundState[0]]);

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
        var at = cur.screen === 'run' ? cur.run : cur.start, inRun = cur.screen === 'run';
        if (!at || !at.searching || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
        var type = function (q) { e.preventDefault(); act({ type: inRun ? 'q' : 'startQ', q: q }); };
        if (e.key === 'Escape') act({ type: inRun ? 'searchClose' : 'startSearchClose' });
        else if (e.key === 'Backspace') type(at.q.slice(0, -1));
        else if (/^[a-z0-9 ]$/i.test(e.key)) type(at.q + e.key.toLowerCase());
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
