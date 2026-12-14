/* Order read
   Reads Butcher Ben orders from Shopify and works out, for each one:
   sending day, arrival day, type, marks, whether it has been sent,
   and the packs to go in the parcel with their weights.

   It only reads. It never changes an order.
   Customer details read: order number, postcode and town. Nothing else. */
(function (root) {
  "use strict";

  var SERVER = "Shopify";
  var TOOL = "graphql_query";
  var LOOKBACK_DAYS = 7; // sent orders stay in view for this many days
  var PAGE_SIZE = 50;
  var MINUTE = 60000;
  var HOUR = 60 * MINUTE;

  var QUERY =
    "query($first:Int!,$after:String,$q:String!){ orders(first:$first, after:$after, sortKey:CREATED_AT, reverse:true, query:$q){ " +
    "pageInfo{hasNextPage endCursor} nodes{ id name cancelledAt test tags displayFulfillmentStatus " +
    "fulfillments(first:5){createdAt} shippingAddress{zip city} " +
    "lineItems(first:50){ pageInfo{hasNextPage} nodes{ name sku currentQuantity requiresShipping " +
    "variant{sku inventoryItem{measurement{weight{value unit}}}} } } } } }";

  /* ---------- Days ---------- */

  // The calendar day in London, as YYYY-MM-DD.
  function londonDay(date) {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(date);
    var got = {};
    parts.forEach(function (p) { got[p.type] = p.value; });
    return got.year + "-" + got.month + "-" + got.day;
  }

  function addDays(day, n) {
    var d = new Date(day + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }

  // Returns YYYY-MM-DD, or null if the numbers are not a real date.
  function makeDay(y, m, d) {
    var date = new Date(Date.UTC(y, m - 1, d, 12));
    if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
    return date.toISOString().slice(0, 10);
  }

  var WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // "Tue 22 Dec". The year is added when it is not the year of `today`.
  function dayLabel(day, today) {
    var d = new Date(day + "T12:00:00Z");
    var text = WEEKDAYS[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()];
    if (today && day.slice(0, 4) !== today.slice(0, 4)) text += " " + day.slice(0, 4);
    return text;
  }

  /* ---------- Tags ---------- */

  var DISPATCH_TAG = /^dispatch\s+(\d{1,2})\/(\d{1,2})\/(\d{4})$/i; // Dispatch 22/12/2026
  var DELIVERY_TAG = /^delivery-(\d{4})-(\d{2})-(\d{2})$/i;         // delivery-2026-12-23

  function uniqueSorted(list) {
    return list.filter(function (v, i) { return list.indexOf(v) === i; }).sort();
  }

  function readTags(tags) {
    var sendDays = [], arriveDays = [];
    var out = {
      christmas: false, subscription: false, test: false,
      checkDispatch: false, checkAddress: false, hold: null, service: null
    };
    (tags || []).forEach(function (raw) {
      var tag = String(raw).trim();
      var low = tag.toLowerCase();
      var m = DISPATCH_TAG.exec(tag);
      if (m) { var s = makeDay(+m[3], +m[2], +m[1]); if (s) sendDays.push(s); return; }
      m = DELIVERY_TAG.exec(tag);
      if (m) { var a = makeDay(+m[1], +m[2], +m[3]); if (a) arriveDays.push(a); return; }
      if (low === "christmas") out.christmas = true;
      else if (low === "subscription") out.subscription = true;
      else if (/^test\b/.test(low)) out.test = true;
      else if (low === "check dispatch") out.checkDispatch = true;
      else if (low === "check address") out.checkAddress = true;
      else if (/^hold\b/.test(low)) out.hold = tag;
      else if (low === "dpd-saturday") out.service = "Saturday";
      else if (low === "dpd-2day") out.service = "Two day";
      else if (low === "dpd-morning") out.service = "Morning";
    });
    out.sendDays = uniqueSorted(sendDays);
    out.arriveDays = uniqueSorted(arriveDays);
    return out;
  }

  /* ---------- Packs ---------- */

  // Pack codes look like BEE-BAVET-00180-FR-R: weight in grams, then FR (frozen) or CH (chilled).
  var PACK_SKU = /^[A-Z0-9]+-[A-Z0-9]+-(\d{5})-(FR|CH)(-|$)/i;
  var BOX_SKU = /^BB-BOX-([A-Z]+)/i;
  var UNIT_GRAMS = { GRAMS: 1, KILOGRAMS: 1000, OUNCES: 28.3495, POUNDS: 453.592 };

  function shopifyGrams(line) {
    var w = line && line.variant && line.variant.inventoryItem && line.variant.inventoryItem.measurement &&
      line.variant.inventoryItem.measurement.weight;
    if (!w || typeof w.value !== "number" || !UNIT_GRAMS[w.unit]) return null;
    var grams = Math.round(w.value * UNIT_GRAMS[w.unit]);
    return grams > 0 ? grams : null;
  }

  // The things that go in the parcel: lines that need shipping, minus the box itself.
  function readLines(lineItems) {
    var packs = [], box = null;
    var lines = (lineItems && lineItems.nodes) || [];
    lines.forEach(function (line) {
      // The code saved on the order line; if that is empty, the product's code as it is now.
      var sku = String(line.sku || (line.variant && line.variant.sku) || "").trim();
      var qty = typeof line.currentQuantity === "number" ? line.currentQuantity : 0;
      var boxMatch = BOX_SKU.exec(sku);
      if (boxMatch) { if (qty > 0) box = boxMatch[1].toUpperCase(); return; }
      if (!line.requiresShipping || qty <= 0) return;
      var m = PACK_SKU.exec(sku);
      var grams = null, weightFrom = null, temp = null;
      if (m) {
        grams = parseInt(m[1], 10);
        weightFrom = "code";
        temp = m[2].toUpperCase() === "FR" ? "frozen" : "chilled";
      }
      if (!grams) {
        grams = shopifyGrams(line);
        weightFrom = grams ? "shopify" : null;
      }
      packs.push({ name: String(line.name || ""), sku: sku, qty: qty, grams: grams, weightFrom: weightFrom, temp: temp });
    });
    var packCount = 0, totalGrams = 0, weightMissing = false, frozen = 0, chilled = 0;
    packs.forEach(function (p) {
      packCount += p.qty;
      if (p.grams) totalGrams += p.grams * p.qty; else weightMissing = true;
      if (p.temp === "frozen") frozen += p.qty;
      if (p.temp === "chilled") chilled += p.qty;
    });
    return {
      packs: packs, box: box, packCount: packCount, grams: totalGrams, weightMissing: weightMissing,
      frozenPacks: frozen, chilledPacks: chilled,
      linesCutShort: !!(lineItems && lineItems.pageInfo && lineItems.pageInfo.hasNextPage)
    };
  }

  /* ---------- One order ---------- */

  function numericId(gid) {
    var m = /(\d+)$/.exec(String(gid || ""));
    return m ? m[1] : null;
  }

  // Returns {leftOut: reason} or {order: {...}}.
  function readOrder(node, today) {
    var tags = readTags(node.tags);
    if (node.cancelledAt) return { leftOut: "cancelled" };
    if (node.test || tags.test) return { leftOut: "test" };
    var status = node.displayFulfillmentStatus;
    if (status === "FULFILLMENT_NOT_REQUIRED" || status === "RESTOCKED") return { leftOut: "nothingToSend" };

    var sent = status === "FULFILLED";
    var sentAt = null;
    (node.fulfillments || []).forEach(function (f) {
      if (f && f.createdAt && (!sentAt || f.createdAt > sentAt)) sentAt = f.createdAt;
    });
    var sendDay = tags.sendDays.length === 1 ? tags.sendDays[0] : null;
    var arriveDay = tags.arriveDays.length === 1 ? tags.arriveDays[0] : null;
    var lines = readLines(node.lineItems);
    var address = node.shippingAddress || {};

    return {
      order: {
        id: numericId(node.id),
        number: String(node.name || ""),
        sendDay: sendDay,
        arriveDay: arriveDay,
        sendDays: tags.sendDays,     // every sending day found on the order
        arriveDays: tags.arriveDays, // every arrival day found on the order
        type: tags.christmas ? "christmas" : tags.subscription ? "subscription" : "other",
        sent: sent,
        sentDay: sent && sentAt ? londonDay(new Date(sentAt)) : null,
        overdue: !sent && !!sendDay && sendDay < today,
        checkDispatch: tags.checkDispatch,
        checkAddress: tags.checkAddress,
        hold: tags.hold,
        service: tags.service,
        postcode: address.zip ? String(address.zip) : "",
        town: address.city ? String(address.city) : "",
        packs: lines.packs,
        box: lines.box,
        packCount: lines.packCount,
        grams: lines.grams,
        weightMissing: lines.weightMissing,
        frozenPacks: lines.frozenPacks,
        chilledPacks: lines.chilledPacks,
        linesCutShort: lines.linesCutShort
      }
    };
  }

  /* ---------- The whole read ---------- */

  function buildRead(nodes, now) {
    var today = londonDay(now);
    var seen = {};
    var orders = [];
    var leftOut = { cancelled: 0, test: 0, nothingToSend: 0 };
    (nodes || []).forEach(function (node) {
      if (!node || seen[node.id]) return;
      seen[node.id] = true;
      var got = readOrder(node, today);
      if (got.leftOut) leftOut[got.leftOut] += 1;
      else orders.push(got.order);
    });
    return {
      today: today,
      windowStart: addDays(today, -LOOKBACK_DAYS),
      orders: orders,
      leftOut: leftOut,
      ordersRead: Object.keys(seen).length
    };
  }

  /* View: "send" counts by sending day, "arrive" by arrival day.
     Every order not yet sent is shown. An order already sent is shown only if its day
     in this view is within the last 7 days (or, with no day, it was sent in the last 7 days). */
  function viewOf(read, mode) {
    var key = mode === "arrive" ? "arriveDay" : "sendDay";
    var allKey = mode === "arrive" ? "arriveDays" : "sendDays";
    var shown = [], sentEarlier = 0;
    read.orders.forEach(function (o) {
      var day = o[key];
      var keep = !o.sent || (day ? day >= read.windowStart : (o.sentDay ? o.sentDay >= read.windowStart : false));
      if (keep) shown.push(o); else sentEarlier += 1;
    });

    var byDay = {}, noDay = [];
    shown.forEach(function (o) {
      var day = o[key];
      if (!day) { noDay.push({ order: o, found: o[allKey] }); return; }
      var row = byDay[day] || (byDay[day] = {
        day: day, christmas: 0, subscription: 0, other: 0, total: 0, sent: 0, notSent: 0, orders: []
      });
      row[o.type] += 1;
      row.total += 1;
      if (o.sent) row.sent += 1; else row.notSent += 1;
      row.orders.push(o);
    });
    var rows = Object.keys(byDay).sort().map(function (d) { return byDay[d]; });

    function pick(test) { return shown.filter(test); }
    return {
      mode: mode === "arrive" ? "arrive" : "send",
      rows: rows,
      shown: shown,
      noDay: noDay,
      overdue: pick(function (o) { return o.overdue; }),
      checkDispatch: pick(function (o) { return o.checkDispatch && !o.sent; }),
      checkAddress: pick(function (o) { return o.checkAddress && !o.sent; }),
      hold: pick(function (o) { return !!o.hold && !o.sent; }),
      weightMissing: pick(function (o) { return (o.weightMissing || o.linesCutShort) && !o.sent; }),
      sentEarlier: sentEarlier
    };
  }

  /* ---------- Reading from Shopify ---------- */

  function fail(code, message) {
    var e = new Error(message);
    e.code = code;
    return e;
  }

  // Shopify is asked for every order not yet sent, plus any order changed in the last 8 days
  // (an order being sent counts as a change). The rules above are then applied to what comes back.
  function shopifyFilter(now) {
    return "-fulfillment_status:shipped OR updated_at:>=" + addDays(londonDay(now), -(LOOKBACK_DAYS + 1));
  }

  function ordersFrom(result) {
    var payload = result ? result.payload : null;
    if (payload == null && result && Array.isArray(result.content)) {
      var block = result.content.filter(function (b) { return b && b.type === "text"; })[0];
      payload = block ? block.text : null;
    }
    if (typeof payload === "string") {
      try { payload = JSON.parse(payload); }
      catch (e) { throw fail("tool_error", payload.slice(0, 300)); }
    }
    var orders = payload && payload.data && payload.data.orders;
    if (!orders || !Array.isArray(orders.nodes) || !orders.pageInfo) {
      var first = payload && Array.isArray(payload.errors) && payload.errors[0];
      throw fail("tool_error", first && first.message ? String(first.message) : "Shopify's answer did not contain orders.");
    }
    return orders;
  }

  async function readPages(mcp, filter, cache) {
    var nodes = [], after = null, first = PAGE_SIZE, oldest = null, pages = 0;
    for (;;) {
      var input = { query: QUERY, variables: { q: filter }, first: first };
      if (after) input.after = after;
      var result;
      try {
        result = await mcp.callTool(SERVER, TOOL, input, { cache: cache });
      } catch (e) {
        // Too much in one answer: ask for fewer orders at a time.
        if (e && e.code === "response_too_large" && first > 10) { first = Math.floor(first / 2); continue; }
        throw e;
      }
      var stamp = result && result.cache && typeof result.cache.storedAt === "number" ? result.cache.storedAt : Date.now();
      if (oldest === null || stamp < oldest) oldest = stamp;
      var orders = ordersFrom(result);
      nodes = nodes.concat(orders.nodes);
      pages += 1;
      if (!orders.pageInfo.hasNextPage || !orders.pageInfo.endCursor) break;
      if (pages >= 60) throw fail("tool_error", "Shopify returned more pages of orders than expected.");
      after = orders.pageInfo.endCursor;
    }
    return { nodes: nodes, readAt: oldest };
  }

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // Codes where Shopify could not be reached just now (as opposed to: not allowed, not connected).
  var REACH_CODES = ["server_unavailable", "upstream_error", "rate_limited", "tool_error", "response_too_large"];

  /* read(mcp, {refresh}) resolves to one of:
       {ok: true,  read, readAt}                      a fresh read
       {ok: false, error, read, readAt}               could not reach Shopify; `read` is the last read kept today, if any
     `error` is {code, message}. It never returns empty counts in place of a failed read. */
  async function read(mcp, options) {
    var refresh = !!(options && options.refresh);
    var now = new Date();
    if (!mcp) return { ok: false, error: { code: "no_connection", message: "" }, read: null, readAt: null };
    var filter = shopifyFilter(now);
    var cache = refresh ? { refresh: true, gcTime: 24 * HOUR } : { staleTime: 2 * MINUTE, gcTime: 24 * HOUR };
    var error;
    try {
      var got;
      try {
        got = await readPages(mcp, filter, cache);
      } catch (e) {
        if (!e || e.retryable !== true) throw e;
        await wait(Math.min(typeof e.retryAfterMs === "number" ? e.retryAfterMs : 1500, 20000) + Math.random() * 1000);
        got = await readPages(mcp, filter, cache);
      }
      return { ok: true, read: buildRead(got.nodes, now), readAt: got.readAt };
    } catch (e) {
      error = { code: (e && e.code) || "upstream_error", message: (e && e.message) || "" };
    }
    // Shopify could not be reached: fall back to the last read Claude kept for this page today.
    if (REACH_CODES.indexOf(error.code) >= 0) {
      try {
        var last = await readPages(mcp, filter, { staleTime: 24 * HOUR, gcTime: 24 * HOUR });
        // Nothing was kept, but Shopify answered this time: that is a fresh read, not an old one.
        if (last.readAt >= now.getTime()) return { ok: true, read: buildRead(last.nodes, now), readAt: last.readAt };
        return { ok: false, error: error, read: buildRead(last.nodes, now), readAt: last.readAt };
      } catch (e2) { /* nothing kept */ }
    }
    return { ok: false, error: error, read: null, readAt: null };
  }

  root.BBOrderRead = {
    SERVER: SERVER, TOOL: TOOL, QUERY: QUERY, LOOKBACK_DAYS: LOOKBACK_DAYS,
    read: read, buildRead: buildRead, viewOf: viewOf, shopifyFilter: shopifyFilter,
    readTags: readTags, readLines: readLines, readOrder: readOrder,
    londonDay: londonDay, addDays: addDays, dayLabel: dayLabel
  };
})(typeof window !== "undefined" ? window : globalThis);
