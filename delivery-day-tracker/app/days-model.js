/* Delivery days: the figures behind the page, worked out from one Order read.
   No screen code here, so it can be checked on its own. */
(function (root) {
  "use strict";

  var OR = root.BBOrderRead;
  var RANGE_DAYS = 21; // today and the 20 days after it: three weeks of bars

  function keys(mode) {
    return mode === "arrive"
      ? { day: "arriveDay", all: "arriveDays" }
      : { day: "sendDay", all: "sendDays" };
  }

  // Why an unsent order needs a look. Empty list: it does not.
  function reasons(o) {
    if (o.sent) return [];
    var out = [];
    if (o.overdue) out.push("Overdue");
    if (o.checkDispatch) out.push("Check dispatch");
    if (o.checkAddress) out.push("Check address");
    if (o.hold) out.push("On hold");
    if (o.weightMissing || o.linesCutShort) out.push("Weight not known");
    return out;
  }

  function model(read, mode) {
    var k = keys(mode);
    var today = read.today;
    var end = OR.addDays(today, RANGE_DAYS - 1);

    var days = [], byDay = {};
    for (var i = 0; i < RANGE_DAYS; i++) {
      var d = OR.addDays(today, i);
      var row = { day: d, christmas: 0, subscription: 0, other: 0, total: 0, toSend: 0, orders: [] };
      days.push(row);
      byDay[d] = row;
    }

    var stillToSend = { total: 0, inChart: 0, noDay: 0, passed: 0, after: 0 };
    var noDay = [], attention = [];

    read.orders.forEach(function (o) {
      var day = o[k.day];
      var row = day ? byDay[day] : null;
      // Bars show every order for the day, sent or not: it is that day's work.
      if (row) {
        row[o.type] += 1;
        row.total += 1;
        if (!o.sent) row.toSend += 1;
        row.orders.push(o);
      }
      if (o.sent) return;
      stillToSend.total += 1;
      if (!day) { stillToSend.noDay += 1; noDay.push({ order: o, found: o[k.all] }); }
      else if (day < today) stillToSend.passed += 1;
      else if (day > end) stillToSend.after += 1;
      else stillToSend.inChart += 1;
      var why = reasons(o);
      if (why.length) attention.push({ order: o, why: why });
    });

    var busiest = null;
    days.forEach(function (r) { if (r.total > 0 && (!busiest || r.total > busiest.total)) busiest = r; });

    var firstToSend = null;
    days.forEach(function (r) { if (!firstToSend && r.toSend > 0) firstToSend = r.day; });

    return {
      mode: mode === "arrive" ? "arrive" : "send",
      today: today, end: end,
      days: days, byDay: byDay,
      stillToSend: stillToSend,
      busiest: busiest,
      firstToSend: firstToSend || today,
      noDay: noDay,
      attention: attention
    };
  }

  // A day's orders still to send, added up for the Products to pack tab.
  // Grouped frozen, then chilled, then not known; each sorted by name.
  function packList(orders) {
    var map = {};
    orders.forEach(function (o) {
      if (o.sent) return;
      o.packs.forEach(function (p) {
        var key = (p.temp || "unknown") + "|" + p.name;
        var row = map[key] || (map[key] = { key: key, name: p.name, temp: p.temp || "unknown", grams: p.grams, qty: 0, orders: {} });
        row.qty += p.qty;
        row.orders[o.number] = true;
        if (row.grams !== p.grams) row.grams = row.grams || p.grams; // same name, keep a known weight
      });
    });
    var rows = Object.keys(map).map(function (key) {
      var r = map[key];
      r.orderCount = Object.keys(r.orders).length;
      r.totalGrams = r.grams ? r.grams * r.qty : null;
      return r;
    });
    var groups = { frozen: [], chilled: [], unknown: [] };
    rows.forEach(function (r) { groups[r.temp].push(r); });
    Object.keys(groups).forEach(function (g) {
      groups[g].sort(function (a, b) { return a.name.localeCompare(b.name, "en-GB"); });
    });
    return groups;
  }

  // Unsent orders for the day, added up for the Parcels tab until the weight bands are set.
  function parcelSummary(orders) {
    var count = 0, grams = 0, heaviest = null, missing = 0;
    orders.forEach(function (o) {
      if (o.sent) return;
      count += 1;
      grams += o.grams;
      if (o.weightMissing) missing += 1;
      if (!heaviest || o.grams > heaviest.grams) heaviest = o;
    });
    return { count: count, grams: grams, heaviest: heaviest, missing: missing };
  }

  root.BBDaysModel = { RANGE_DAYS: RANGE_DAYS, model: model, packList: packList, parcelSummary: parcelSummary, reasons: reasons };
})(typeof window !== "undefined" ? window : globalThis);
