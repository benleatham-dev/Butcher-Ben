/* Order read check
   A plain screen for checking what the Order read gets from Shopify.
   Signed off by Ben on 14 Dec 2026 as item 1. Kept as the second page in the sidebar. */
(function () {
  "use strict";

  var React = window.React;
  var BB = window.BBInternal;
  var OR = window.BBOrderRead;
  var D = window.BBDelivery;
  var h = React.createElement;

  function OrderLinks(props) {
    var items = props.items; // [{order, note}]
    if (!items.length) return h("span", { className: "bb-tone-text-neutral" }, "None");
    var parts = [];
    items.forEach(function (item, i) {
      if (i) parts.push(", ");
      parts.push(h(D.OrderLink, { key: item.order.number, order: item.order }));
      if (item.note) parts.push(" (" + item.note + ")");
    });
    return h("span", null, parts);
  }

  function noDayNote(item, mode, today) {
    var notes = [];
    if (item.found.length > 1) {
      notes.push((mode === "arrive" ? "two arrival days: " : "two sending days: ") +
        item.found.map(function (d) { return OR.dayLabel(d, today); }).join(" and "));
    }
    if (item.order.sent) notes.push("already sent");
    return notes.join(", ");
  }

  function CheckPage(props) {
    var state = props.state, load = props.load;
    var modeState = React.useState("send");
    var mode = modeState[0], setMode = modeState[1];

    var read = state.read;
    var today = read ? read.today : OR.londonDay(new Date());
    var view = React.useMemo(function () { return read ? OR.viewOf(read, mode) : null; }, [read, mode]);
    var dayWord = mode === "arrive" ? "Arrival day" : "Sending day";
    var dayWordLower = mode === "arrive" ? "arrival day" : "sending day";

    var header = h(BB.PageHeader, {
      title: "Order read check",
      description: D.headerDescription(state, view ? D.plural(view.shown.length, "order", "orders") : null),
      secondaryActions: [D.refreshAction(state, load)]
    });

    var body = null;
    if (read || state.reading) {
      var loading = !read;

      /* Orders by day */
      var dayRows = view ? view.rows.map(function (r) {
        return {
          day: r.day,
          label: OR.dayLabel(r.day, today) + (r.day === today ? " (today)" : ""),
          christmas: r.christmas, subscription: r.subscription, other: r.other,
          total: r.total, sent: r.sent, notSent: r.notSent
        };
      }) : [];
      var sum = { christmas: "sum", subscription: "sum", other: "sum", total: "sum", sent: "sum", notSent: "sum" };
      var ordersCard = h(BB.Card, {
        title: "Orders by " + dayWordLower,
        description: read
          ? "Every order not yet sent, and orders already sent with " + (mode === "arrive" ? "an arrival day" : "a sending day") +
            " from " + OR.dayLabel(read.windowStart, today) + " onwards. Days come from the order's " +
            (mode === "arrive" ? "“delivery-” tag." : "“Dispatch” tag.")
          : null,
        flush: true
      }, h(BB.Table, {
        key: "days-" + mode,
        rowKey: "day",
        loading: loading,
        columns: [
          { key: "label", label: dayWord },
          { key: "christmas", label: "Christmas", align: "right" },
          { key: "subscription", label: "Subscription box", align: "right" },
          { key: "other", label: "Other", align: "right" },
          { key: "total", label: "Total", align: "right" },
          { key: "sent", label: "Sent", align: "right" },
          { key: "notSent", label: "Not sent", align: "right" }
        ],
        rows: dayRows,
        totals: sum,
        empty: { title: "No orders to send", body: "Shopify has no unsent orders and none sent in the last 7 days." }
      }));

      /* Needs a look */
      var lookRows = view ? [
        { id: "overdue", what: "Overdue", meaning: "Not sent, and the sending day has passed",
          items: view.overdue.map(function (o) { return { order: o, note: "sending day " + OR.dayLabel(o.sendDay, today) }; }) },
        { id: "noday", what: "No day set", meaning: "No " + dayWordLower + " on the order, or more than one",
          items: view.noDay.map(function (x) { return { order: x.order, note: noDayNote(x, mode, today) }; }) },
        { id: "dispatch", what: "Check dispatch", meaning: "Tagged “Check dispatch”, not sent",
          items: view.checkDispatch.map(function (o) { return { order: o }; }) },
        { id: "address", what: "Check address", meaning: "Tagged “Check address”, not sent",
          items: view.checkAddress.map(function (o) { return { order: o }; }) },
        { id: "hold", what: "On hold", meaning: "Tagged “HOLD”, not sent",
          items: view.hold.map(function (o) { return { order: o, note: o.hold }; }) },
        { id: "weight", what: "Weight not known", meaning: "A line to pack has no weight in its code or in Shopify",
          items: view.weightMissing.map(function (o) { return { order: o }; }) }
      ].map(function (r) { r.count = r.items.length; return r; }) : [];
      var lookCard = h(BB.Card, {
        title: "Needs a look",
        description: "These orders are still counted in the table above, apart from “No day set”, which has no day to sit under.",
        flush: true
      }, h(BB.Table, {
        rowKey: "id",
        loading: loading,
        columns: [
          { key: "what", label: "Mark" },
          { key: "meaning", label: "What it means" },
          { key: "count", label: "Orders", align: "right" },
          { key: "items", label: "Order numbers", wrap: true, render: function (row) { return h(OrderLinks, { items: row.items }); } }
        ],
        rows: lookRows
      }));

      /* Things to pack */
      var packRows = view ? view.rows.map(function (r) {
        var out = { day: r.day, label: OR.dayLabel(r.day, today) + (r.day === today ? " (today)" : ""),
          orders: 0, packs: 0, kg: 0, frozen: 0, chilled: 0, unknown: 0 };
        r.orders.forEach(function (o) {
          if (o.sent) return;
          out.orders += 1;
          out.packs += o.packCount;
          out.kg += o.grams / 1000;
          out.frozen += o.frozenPacks;
          out.chilled += o.chilledPacks;
          out.unknown += o.packCount - o.frozenPacks - o.chilledPacks;
        });
        return out;
      }).filter(function (r) { return r.orders > 0; }) : [];
      var oneDecimal = function (v) { return Number(v).toFixed(1); };
      var packCard = h(BB.Card, {
        title: "Things to pack, by " + dayWordLower,
        description: "Orders not yet sent. A pack is a line that needs shipping, leaving out the box itself. Weight is taken from the product code (BEE-MINCE-00400-FR is 400 g, frozen); where the code has no weight, Shopify's product weight is used.",
        flush: true
      }, h(BB.Table, {
        key: "packs-" + mode,
        rowKey: "day",
        loading: loading,
        columns: [
          { key: "label", label: dayWord },
          { key: "orders", label: "Orders to send", align: "right" },
          { key: "packs", label: "Packs", align: "right" },
          { key: "kg", label: "Weight (kg)", align: "right", format: oneDecimal },
          { key: "frozen", label: "Frozen packs", align: "right" },
          { key: "chilled", label: "Chilled packs", align: "right" },
          { key: "unknown", label: "Frozen or chilled not known", align: "right" }
        ],
        rows: packRows,
        totals: { orders: "sum", packs: "sum", kg: "sum", frozen: "sum", chilled: "sum", unknown: "sum" },
        empty: { title: "Nothing to pack", body: "Every order read has been sent." }
      }));

      var leftOut = read
        ? h("p", { className: "bb-tone-text-neutral", style: { margin: 0 } },
            D.plural(read.ordersRead, "order", "orders") + " read from Shopify. Left out: " +
            read.leftOut.cancelled + " cancelled, " + read.leftOut.test + " test, " +
            read.leftOut.nothingToSend + " with nothing to send, " +
            view.sentEarlier + " sent with " + (mode === "arrive" ? "an arrival day" : "a sending day") + " before " +
            OR.dayLabel(read.windowStart, today) + ". This page only reads; it does not change any order.")
        : null;

      body = h(React.Fragment, null,
        h("div", null, h(BB.SegmentedControl, {
          label: "Count orders by",
          options: [{ value: "send", label: "Sending day" }, { value: "arrive", label: "Arrival day" }],
          value: mode,
          onChange: setMode
        })),
        ordersCard, lookCard, packCard, leftOut);
    }

    return h(React.Fragment, null, header,
      h("div", { className: "bb-stack-sm" }, h(D.MockNote), h(D.ProblemAlert, { state: state, load: load }), body));
  }

  window.BBCheckPage = CheckPage;
})();
