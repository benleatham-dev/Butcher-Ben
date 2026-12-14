/* Order read check
   A plain screen for checking what the Order read gets from Shopify.
   The Delivery days page will replace it. */
(function () {
  "use strict";

  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var BB = window.BBInternal;
  var OR = window.BBOrderRead;
  var h = React.createElement;

  var SHOPIFY_ORDER_URL = "https://admin.shopify.com/store/xnvvpu-qe/orders/";

  /* ---------- Words ---------- */

  function clock(ms) {
    return new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hour12: false })
      .format(new Date(ms));
  }

  // "14:02", or "14:02 on Mon 14 Dec" when it was not today.
  function when(ms, today) {
    var day = OR.londonDay(new Date(ms));
    return clock(ms) + (day === today ? "" : " on " + OR.dayLabel(day, today));
  }

  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  var NOT_CONNECTED = ["server_not_connected", "selection_required", "server_not_found"];
  var NOT_ALLOWED = ["not_in_manifest", "blocked_by_policy", "approval_required", "consent_required",
    "not_granted", "capability_disabled", "capability_removed", "held_export"];
  var NO_ANSWER = ["server_unavailable", "upstream_error", "rate_limited", "cancelled"];
  // After these, orders already on screen are cleared: this page may no longer be allowed to show them.
  var CLEAR_AFTER = ["needs_reauth"].concat(NOT_CONNECTED, NOT_ALLOWED, ["no_connection", "user_changed"]);

  function explain(error) {
    var code = error.code;
    if (code === "no_connection") {
      return { title: "This page can't read Shopify from here",
        body: "Open it in Claude, signed in as someone who has the Shopify connector." };
    }
    if (code === "needs_reauth") {
      return { title: "Shopify needs reconnecting",
        body: "In Claude, open Settings, then Connectors, and reconnect Shopify. Then press Try again." };
    }
    if (NOT_CONNECTED.indexOf(code) >= 0) {
      return { title: "Shopify is not connected",
        body: "In Claude, open Settings, then Connectors, and connect Shopify. If more than one Shopify is listed, choose the Butcher Ben store. Then press Try again." };
    }
    if (NOT_ALLOWED.indexOf(code) >= 0) {
      return { title: "This page is not allowed to read Shopify",
        body: (code === "held_export" && error.message) ? error.message :
          "Claude asks for permission the first time the page reads Shopify. Press Try again and choose Allow." };
    }
    if (NO_ANSWER.indexOf(code) >= 0) {
      return { title: "Shopify did not answer", body: "Press Try again in a minute." };
    }
    return { title: "Shopify refused the read",
      body: (error.message ? "Shopify said: “" + error.message + "”. " : "") + "Pass this message to Claude so the page can be fixed." };
  }

  /* ---------- Small pieces ---------- */

  function OrderLinks(props) {
    var items = props.items; // [{order, note}]
    if (!items.length) return h("span", { className: "bb-tone-text-neutral" }, "None");
    var parts = [];
    items.forEach(function (item, i) {
      if (i) parts.push(", ");
      var o = item.order;
      parts.push(o.id
        ? h("a", { key: o.number, className: "bb-link", href: SHOPIFY_ORDER_URL + o.id, target: "_blank", rel: "noopener" }, o.number)
        : h("span", { key: o.number }, o.number));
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

  /* ---------- The page ---------- */

  var mcpPromise = null;
  function getMcp() {
    if (!mcpPromise) {
      mcpPromise = (window.claude && typeof window.claude.use === "function")
        ? Promise.resolve(window.claude.use("mcp")).catch(function () { return null; })
        : Promise.resolve(null);
    }
    return mcpPromise;
  }

  function App() {
    var modeState = React.useState("send");
    var mode = modeState[0], setMode = modeState[1];
    var st = React.useState({ reading: true, read: null, readAt: null, error: null, failedAt: null });
    var state = st[0], setState = st[1];
    var busy = React.useRef(false);

    var load = React.useCallback(function (refresh) {
      if (busy.current) return;
      busy.current = true;
      setState(function (s) { return Object.assign({}, s, { reading: true }); });
      getMcp()
        .then(function (mcp) { return OR.read(mcp, { refresh: refresh }); })
        .catch(function (e) { return { ok: false, error: { code: "upstream_error", message: (e && e.message) || "" }, read: null, readAt: null }; })
        .then(function (result) {
          busy.current = false;
          setState(function (prev) {
            if (result.ok) return { reading: false, read: result.read, readAt: result.readAt, error: null, failedAt: null };
            if (result.error.code === "user_changed") return { reading: false, read: null, readAt: null, error: null, failedAt: null };
            var keepOld = CLEAR_AFTER.indexOf(result.error.code) < 0;
            var read = result.read || (keepOld ? prev.read : null);
            var readAt = result.read ? result.readAt : (keepOld ? prev.readAt : null);
            return { reading: false, read: read, readAt: readAt, error: result.error, failedAt: Date.now() };
          });
        });
    }, []);

    React.useEffect(function () { load(false); }, [load]);

    var read = state.read;
    var today = read ? read.today : OR.londonDay(new Date());
    var view = React.useMemo(function () { return read ? OR.viewOf(read, mode) : null; }, [read, mode]);
    var dayWord = mode === "arrive" ? "Arrival day" : "Sending day";
    var dayWordLower = mode === "arrive" ? "arrival day" : "sending day";

    /* Header */
    var description;
    if (state.reading && !read) description = "Reading orders from Shopify…";
    else if (read) {
      description = "Read from Shopify at " + when(state.readAt, today) + " · " + plural(view.shown.length, "order", "orders") +
        (state.reading ? " · reading again…" : "");
    } else description = "No orders read";

    var header = h(BB.PageHeader, {
      title: "Order read check",
      description: description,
      secondaryActions: [{
        label: "Refresh", icon: "refresh",
        onClick: function () { load(true); },
        disabled: state.reading, disabledReason: "Reading from Shopify now"
      }]
    });

    /* Problem message */
    var alert = null;
    if (state.error) {
      var words = explain(state.error);
      var tryAgain = h(BB.Button, { variant: "secondary", size: "sm", loading: state.reading, onClick: function () { load(true); } }, "Try again");
      alert = read
        ? h(BB.Alert, { tone: "warning", title: words.title + " at " + clock(state.failedAt), action: tryAgain },
            "Showing the last read, from " + when(state.readAt, today) + ". Orders placed or sent since then are not included. " + words.body)
        : h(BB.Alert, { tone: "danger", title: words.title, action: tryAgain }, words.body);
    }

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
            plural(read.ordersRead, "order", "orders") + " read from Shopify. Left out: " +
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

    return h(BB.AppShell, {
      appName: "Delivery days",
      nav: [{ label: "Order read check", icon: "truck", active: true }]
    }, header, h("div", { className: "bb-stack-sm" }, alert, body));
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
