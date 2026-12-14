/* Delivery days page (template T5, Dashboard, with a section for the picked day).
   Bars by day for three weeks, a Sending day / Arrival day switch, four figures,
   and the picked day's orders, products to pack and parcels. Reads only. */
(function () {
  "use strict";

  var React = window.React;
  var BB = window.BBInternal;
  var OR = window.BBOrderRead;
  var M = window.BBDaysModel;
  var D = window.BBDelivery;
  var h = React.createElement;

  var TEMP_LABEL = { frozen: "Frozen", chilled: "Chilled", unknown: "Frozen or chilled not known" };

  function shortDay(day) {
    var d = new Date(day + "T12:00:00Z");
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getUTCDay()] + " " + d.getUTCDate();
  }

  function fullDay(day, today) {
    return OR.dayLabel(day, today) + (day === today ? " (today)" : "");
  }

  function tempText(o) {
    var parts = [];
    if (o.frozenPacks) parts.push(o.frozenPacks + " frozen");
    if (o.chilledPacks) parts.push(o.chilledPacks + " chilled");
    var unknown = o.packCount - o.frozenPacks - o.chilledPacks;
    if (unknown) parts.push(unknown + " not known");
    return parts.join(", ");
  }

  function dayCell(o, mode, today) {
    var day = mode === "arrive" ? o.arriveDay : o.sendDay;
    if (day) return OR.dayLabel(day, today);
    var found = mode === "arrive" ? o.arriveDays : o.sendDays;
    if (found.length > 1) return "Two: " + found.map(function (d) { return OR.dayLabel(d, today); }).join(" and ");
    return "None";
  }

  /* ---------- The order list, used for a day and for the figure lists ---------- */

  function orderColumns(opts) {
    var cols = [
      { key: "number", label: "Order", render: function (r) {
        return h("span", { style: { display: "inline-flex", gap: 8, alignItems: "center" } },
          h(D.OrderLink, { order: r.o }), r.o.sent ? h(BB.StatusPill, { tone: "success" }, "Sent") : null);
      } }
    ];
    if (opts.dayColumn) cols.push({ key: "day", label: opts.dayWord });
    cols.push(
      { key: "postcode", label: "Postcode" },
      { key: "town", label: "Town" },
      { key: "type", label: "Type" },
      { key: "packs", label: "Packs", align: "right" },
      { key: "kg", label: "Weight", align: "right" },
      { key: "temp", label: "Frozen / chilled" },
      { key: "notes", label: "Notes", render: function (r) {
        return h("span", null,
          r.marks.length ? h("span", { className: "bb-tone-text-warning" }, r.marks.join(", ")) : null,
          r.marks.length && r.o.service ? " · " : null,
          r.o.service ? r.o.service + " delivery" : null);
      } }
    );
    return cols;
  }

  function orderRows(list, mode, today) {
    return list.map(function (item) {
      var o = item.order || item;
      var marks = M.reasons(o);
      return {
        key: o.number, o: o, number: o.number,
        day: dayCell(o, mode, today),
        postcode: o.postcode, town: o.town,
        type: D.TYPE_LABEL[o.type],
        packs: o.packCount,
        kg: D.kg(o.grams) + " kg" + (o.weightMissing ? " +" : ""),
        temp: tempText(o),
        marks: marks
      };
    }).sort(function (a, b) {
      if (a.o.sent !== b.o.sent) return a.o.sent ? 1 : -1;
      return a.number < b.number ? -1 : a.number > b.number ? 1 : 0;
    });
  }

  function OrderTable(props) {
    return h(BB.Table, {
      rowKey: "key",
      fullscreen: false,
      columns: orderColumns(props),
      rows: orderRows(props.list, props.mode, props.today),
      onRowClick: function (r) { props.onOpen(r.o); },
      empty: props.empty
    });
  }

  /* ---------- Products to pack ---------- */

  function PackTab(props) {
    var groups = M.packList(props.orders);
    var any = groups.frozen.length + groups.chilled.length + groups.unknown.length;
    if (!any) {
      return h(BB.EmptyState, { compact: true, icon: "box", title: "Nothing left to pack for this day" },
        "Every order for this day has been sent.");
    }
    return h("div", { className: "bb-stack" }, ["frozen", "chilled", "unknown"].map(function (g) {
      var rows = groups[g];
      if (!rows.length) return null;
      var packs = rows.reduce(function (a, r) { return a + r.qty; }, 0);
      return h("section", { key: g, className: "bb-stack-sm" },
        h("h3", { className: "bb-card-title" }, TEMP_LABEL[g] + " · " + D.plural(packs, "pack", "packs")),
        g === "unknown" ? h("p", { className: "bb-tone-text-neutral", style: { margin: 0 } },
          "These products' codes do not say frozen or chilled. Check them in the chiller and the freezer.") : null,
        h(BB.Table, {
          rowKey: "key",
          fullscreen: false,
          columns: [
            { key: "name", label: "Product" },
            { key: "each", label: "Weight each", align: "right" },
            { key: "qty", label: "Number needed", align: "right" },
            { key: "orderCount", label: "In orders", align: "right" },
            { key: "totalKg", label: "Total (kg)", align: "right", format: function (v) { return v == null ? "–" : Number(v).toFixed(1); } }
          ],
          rows: rows.map(function (r) {
            return {
              key: r.key, name: r.name, qty: r.qty, orderCount: r.orderCount,
              each: r.grams ? (r.grams >= 1000 ? D.kg(r.grams) + " kg" : r.grams + " g") : "Not known",
              totalKg: r.totalGrams ? r.totalGrams / 1000 : null
            };
          }),
          totals: { qty: "sum", totalKg: "sum" }
        }));
    }));
  }

  /* ---------- Parcels (weight bands come with item 3) ---------- */

  function ParcelTab(props) {
    var s = M.parcelSummary(props.orders);
    var facts = s.count
      ? "For now: " + D.plural(s.count, "parcel", "parcels") + " to send, " + D.kg(s.grams) + " kg of packs in all" +
        (s.heaviest ? ", the heaviest " + D.kg(s.heaviest.grams) + " kg (" + s.heaviest.number + ")" : "") + "."
      : "No parcels left to send for this day.";
    return h(BB.EmptyState, { compact: true, icon: "box", title: "Weight bands not set yet" },
      "Parcels by weight band come with the next part of the build, once the bands are agreed. " + facts);
  }

  /* ---------- Side panel for one order ---------- */

  function OrderPanel(props) {
    var o = props.order;
    var today = props.today;
    if (!o) return null;
    var marks = M.reasons(o);
    return h(BB.SidePanel, {
      open: true,
      onClose: props.onClose,
      hideCancel: true,
      width: 680,
      eyebrow: D.TYPE_LABEL[o.type] + (o.type === "other" ? " order" : ""),
      title: o.number,
      subtitle: [o.postcode, o.town].filter(Boolean).join(" · "),
      status: o.sent ? h(BB.StatusPill, { tone: "success" }, "Sent") : h(BB.StatusPill, { tone: "neutral" }, "To send"),
      openFull: o.id ? { href: D.SHOPIFY_ORDER_URL + o.id, label: "Open in Shopify" } : null,
      stats: [
        { label: "Sending day", value: dayCell(o, "send", today) },
        { label: "Arrival day", value: dayCell(o, "arrive", today) },
        { label: "Packs", value: String(o.packCount) },
        { label: "Weight", value: D.kg(o.grams) + " kg" + (o.weightMissing ? " and more" : "") },
        { label: "Service", value: o.service || "Next day" }
      ]
    }, h("div", { className: "bb-stack-sm" },
      marks.length ? h(BB.Alert, { tone: "warning", title: marks.join(", ") },
        marks.indexOf("Weight not known") >= 0 ? "A pack in this order has no weight in its code or in Shopify, so its weight is not counted." : null) : null,
      h(BB.Table, {
        rowKey: "key",
        fullscreen: false,
        columns: [
          { key: "name", label: "Pack", wrap: true },
          { key: "qty", label: "Number", align: "right" },
          { key: "each", label: "Weight each", align: "right" },
          { key: "temp", label: "Frozen / chilled" }
        ],
        rows: o.packs.map(function (p, i) {
          return {
            key: i, name: p.name, qty: p.qty,
            each: p.grams ? (p.grams >= 1000 ? D.kg(p.grams) + " kg" : p.grams + " g") : "Not known",
            temp: p.temp ? TEMP_LABEL[p.temp] : "Not known"
          };
        }),
        totals: { qty: "sum" },
        empty: { title: "No packs", body: "This order has no lines that need sending." }
      }),
      o.box ? h("p", { className: "bb-tone-text-neutral", style: { margin: 0 } }, "Box size: " + ({ S: "small", M: "medium", L: "large", XL: "extra large" }[o.box] || o.box)) : null));
  }

  /* ---------- The page ---------- */

  function DaysPage(props) {
    var state = props.state, load = props.load;
    var read = state.read;
    var today = read ? read.today : OR.londonDay(new Date());

    var modeSt = React.useState("send"), mode = modeSt[0], setMode = modeSt[1];
    var pickSt = React.useState(null), picked = pickSt[0], setPicked = pickSt[1];
    var showSt = React.useState("day"), showing = showSt[0], setShowing = showSt[1]; // day | attention | noday
    var tabSt = React.useState("orders"), tab = tabSt[0], setTab = tabSt[1];
    var openSt = React.useState(null), openOrder = openSt[0], setOpenOrder = openSt[1];

    var m = React.useMemo(function () { return read ? M.model(read, mode) : null; }, [read, mode]);

    // On first read, pick the next day with orders to send (sending day view, as the page opens).
    React.useEffect(function () { if (m && !picked) setPicked(m.firstToSend); }, [m, picked]);

    var dayWord = mode === "arrive" ? "Arrival day" : "Sending day";
    var dayWordLower = mode === "arrive" ? "arrival day" : "sending day";

    var header = h(BB.PageHeader, {
      title: "Delivery days",
      description: D.headerDescription(state),
      secondaryActions: [D.refreshAction(state, load)]
    });

    var top = h("div", { className: "bb-stack-sm" }, h(D.MockNote), h(D.ProblemAlert, { state: state, load: load }));
    if (!read && !state.reading) return h(React.Fragment, null, header, top);

    var loading = !m;

    /* Switch */
    var sw = h("div", null, h(BB.SegmentedControl, {
      label: "Show orders by",
      options: [{ value: "send", label: "Sending day" }, { value: "arrive", label: "Arrival day" }],
      value: mode,
      onChange: function (v) { setMode(v); }
    }));

    /* Four figures */
    var s = m ? m.stillToSend : null;
    var stillHint = s ? [
      s.inChart + " in the chart",
      s.noDay ? s.noDay + " with no day" : null,
      s.passed ? s.passed + " with the day passed" : null,
      s.after ? s.after + " after " + OR.dayLabel(m.end, today) : null
    ].filter(Boolean).join(" · ") : null;
    var figures = h(BB.MetricGrid, { columns: 4 },
      h(BB.MetricCard, { label: "Still to send", value: s ? s.total : 0, loading: loading, hint: stillHint,
        help: "Every order in Shopify not yet sent. The same as Shopify's unfulfilled orders, leaving out test orders." }),
      h(BB.MetricCard, { label: "Busiest day", value: m && m.busiest ? m.busiest.total : 0, loading: loading,
        empty: m && !m.busiest ? "No orders in the next three weeks" : undefined,
        hint: m && m.busiest ? fullDay(m.busiest.day, today) : null,
        drill: m && m.busiest ? { label: "Show day", onClick: function () { setPicked(m.busiest.day); setShowing("day"); setTab("orders"); } } : null }),
      h(BB.MetricCard, { label: "Needs attention", value: m ? m.attention.length : 0, loading: loading,
        hint: "Overdue, Check dispatch, Check address, On hold or Weight not known",
        drill: m && m.attention.length ? { label: "Show orders", onClick: function () { setShowing("attention"); } } : null }),
      h(BB.MetricCard, { label: "No day set", value: m ? m.noDay.length : 0, loading: loading,
        hint: "Not sent, with no " + dayWordLower + " or more than one",
        drill: m && m.noDay.length ? { label: "Show orders", onClick: function () { setShowing("noday"); } } : null }));

    /* Bar chart */
    var chartData = m ? m.days.map(function (r) {
      return { day: r.day, label: shortDay(r.day), christmas: r.christmas, subscription: r.subscription, other: r.other };
    }) : [];
    var chart = h(BB.ChartCard, {
      title: "Orders by " + dayWordLower,
      description: m ? OR.dayLabel(m.today, today) + " to " + OR.dayLabel(m.end, today) + ". Click a bar to see that day." : null,
      loading: loading,
      skeletonHeight: 260
    }, h(BB.BarChart, {
      data: chartData, x: "label", stacked: true, height: 260, valueLabels: true,
      valueFormat: function (v) { return v ? String(v) : ""; },
      series: [
        { key: "christmas", label: "Christmas", slot: 1 },
        { key: "subscription", label: "Subscription box", slot: 2 },
        { key: "other", label: "Other", slot: 3 }
      ],
      onSelect: function (i) { setPicked(chartData[i].day); setShowing("day"); },
      ariaLabel: "Orders by " + dayWordLower + ", split into Christmas, subscription box and other"
    }));

    /* The picked day, or a figure's list */
    var section = null;
    if (m && picked) {
      var back = h(BB.Button, { variant: "secondary", size: "sm", icon: "arrow-left", onClick: function () { setShowing("day"); } },
        "Back to " + OR.dayLabel(picked, today));
      if (showing === "attention" || showing === "noday") {
        var list = showing === "attention" ? m.attention : m.noDay;
        section = h(BB.Card, {
          title: (showing === "attention" ? "Needs attention" : "No day set") + " · " + D.plural(list.length, "order", "orders"),
          description: showing === "attention"
            ? "Orders not yet sent that have a mark. They are still counted in their day's bar."
            : "Orders not yet sent with no " + dayWordLower + ", or more than one. They are not in the chart. Open the order in Shopify to set the day.",
          actions: back,
          flush: true
        }, h(OrderTable, { list: list, mode: mode, today: today, dayColumn: true, dayWord: dayWord, onOpen: setOpenOrder,
          empty: { title: "None", body: "No orders here just now." } }));
      } else {
        var row = m.byDay[picked];
        var orders = row ? row.orders : [];
        var toSend = orders.filter(function (o) { return !o.sent; });
        var packs = toSend.reduce(function (a, o) { return a + o.packCount; }, 0);
        var grams = toSend.reduce(function (a, o) { return a + o.grams; }, 0);
        var desc = orders.length
          ? dayWord + " · " + D.plural(orders.length, "order", "orders") + " · " + toSend.length + " to send · " +
            D.plural(packs, "pack", "packs") + " and " + D.kg(grams) + " kg still to send"
          : dayWord + " · no orders";
        section = h(BB.Card, { title: fullDay(picked, today), description: desc },
          h(BB.Tabs, {
            value: tab, onChange: setTab,
            tabs: [
              { value: "orders", label: "Orders", count: orders.length },
              { value: "pack", label: "Products to pack" },
              { value: "parcels", label: "Parcels" }
            ]
          }, function (active) {
            if (active === "pack") return h(PackTab, { orders: orders });
            if (active === "parcels") return h(ParcelTab, { orders: orders });
            return h(OrderTable, { list: orders, mode: mode, today: today, onOpen: setOpenOrder,
              empty: { title: "No orders with this " + dayWordLower, body: "Pick another day on the chart." } });
          }));
      }
    } else if (loading) {
      section = h(BB.Card, { title: "Loading the day" }, h(BB.Skeleton, { height: 160 }));
    }

    var foot = read ? h("p", { className: "bb-tone-text-neutral", style: { margin: 0 } },
      "This page only reads Shopify. It does not change any order. Cancelled and test orders are left out.") : null;

    return h(React.Fragment, null, header,
      h("div", { className: "bb-stack" }, top, sw, figures, chart, section, foot),
      h(OrderPanel, { order: openOrder, today: today, onClose: function () { setOpenOrder(null); } }));
  }

  window.BBDaysPage = DaysPage;
})();
