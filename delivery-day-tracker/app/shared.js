/* Shared pieces for the Delivery days pages: reading orders once for every page,
   the words used for problems, and small display helpers. */
(function () {
  "use strict";

  var React = window.React;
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

  function kg(grams) { return (grams / 1000).toFixed(1); }

  var TYPE_LABEL = { christmas: "Christmas", subscription: "Subscription box", other: "Other" };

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

  /* ---------- Reading orders, once for all pages ---------- */

  var mcpPromise = null;
  function getMcp() {
    if (!mcpPromise) {
      mcpPromise = (window.claude && typeof window.claude.use === "function")
        ? Promise.resolve(window.claude.use("mcp")).catch(function () { return null; })
        : Promise.resolve(null);
    }
    return mcpPromise;
  }

  // The mock-up sets window.__snapshot to orders saved from an earlier read; the live page reads Shopify.
  function readOrders(refresh) {
    var snap = window.__snapshot;
    if (snap) {
      return new Promise(function (resolve) {
        setTimeout(function () {
          resolve({ ok: true, read: OR.buildRead(snap.nodes, new Date(snap.now)), readAt: snap.readAt });
        }, 400);
      });
    }
    return getMcp().then(function (mcp) { return OR.read(mcp, { refresh: refresh }); });
  }

  function useOrderRead() {
    var st = React.useState({ reading: true, read: null, readAt: null, error: null, failedAt: null });
    var state = st[0], setState = st[1];
    var busy = React.useRef(false);

    var load = React.useCallback(function (refresh) {
      if (busy.current) return;
      busy.current = true;
      setState(function (s) { return Object.assign({}, s, { reading: true }); });
      readOrders(refresh)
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
    return [state, load];
  }

  /* ---------- Small pieces ---------- */

  // The problem message under the page header, or null.
  function ProblemAlert(props) {
    var state = props.state;
    if (!state.error) return null;
    var today = state.read ? state.read.today : OR.londonDay(new Date());
    var words = explain(state.error);
    var tryAgain = h(BB.Button, { variant: "secondary", size: "sm", loading: state.reading, onClick: function () { props.load(true); } }, "Try again");
    return state.read
      ? h(BB.Alert, { tone: "warning", title: words.title + " at " + clock(state.failedAt), action: tryAgain },
          "Showing the last read, from " + when(state.readAt, today) + ". Orders placed or sent since then are not included. " + words.body)
      : h(BB.Alert, { tone: "danger", title: words.title, action: tryAgain }, words.body);
  }

  function MockNote() {
    var snap = window.__snapshot;
    if (!snap) return null;
    return h(BB.Alert, { tone: "info", title: "Mock-up" },
      "Orders as read from Shopify at " + when(snap.readAt, OR.londonDay(new Date(snap.now))) + " on " +
      OR.dayLabel(OR.londonDay(new Date(snap.now))) + ". Nothing on this page is live: Refresh shows the same orders again.");
  }

  // An order number that opens the order in Shopify. Clicking it does not also click the row.
  function OrderLink(props) {
    var o = props.order;
    if (!o.id) return h("span", null, o.number);
    return h("a", {
      className: "bb-link", href: SHOPIFY_ORDER_URL + o.id, target: "_blank", rel: "noopener",
      onClick: function (e) { e.stopPropagation(); }
    }, o.number);
  }

  function headerDescription(state, extra) {
    var read = state.read;
    if (state.reading && !read) return "Reading orders from Shopify…";
    if (!read) return "No orders read";
    return "Read from Shopify at " + when(state.readAt, read.today) + (extra ? " · " + extra : "") +
      (state.reading ? " · reading again…" : "");
  }

  function refreshAction(state, load) {
    return {
      label: "Refresh", icon: "refresh",
      onClick: function () { load(true); },
      disabled: state.reading, disabledReason: "Reading from Shopify now"
    };
  }

  window.BBDelivery = {
    SHOPIFY_ORDER_URL: SHOPIFY_ORDER_URL, TYPE_LABEL: TYPE_LABEL,
    clock: clock, when: when, plural: plural, kg: kg, explain: explain,
    useOrderRead: useOrderRead, ProblemAlert: ProblemAlert, MockNote: MockNote, OrderLink: OrderLink,
    headerDescription: headerDescription, refreshAction: refreshAction
  };
})();
