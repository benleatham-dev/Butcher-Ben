/* Delivery days: the app frame. One read of Shopify, shared by both pages.
   #check opens the Order read check; anything else opens Delivery days. */
(function () {
  "use strict";

  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var BB = window.BBInternal;
  var D = window.BBDelivery;
  var h = React.createElement;

  function pageFromHash() { return window.location.hash === "#check" ? "check" : "days"; }

  function App() {
    var read = D.useOrderRead();
    var pageSt = React.useState(pageFromHash()), page = pageSt[0], setPage = pageSt[1];

    React.useEffect(function () {
      function onHash() { setPage(pageFromHash()); }
      window.addEventListener("hashchange", onHash);
      return function () { window.removeEventListener("hashchange", onHash); };
    }, []);

    function go(p) {
      setPage(p);
      try { window.location.hash = p === "check" ? "check" : "days"; } catch (e) { /* the page still changes */ }
    }

    var props = { state: read[0], load: read[1] };
    return h(BB.AppShell, {
      appName: "Delivery days",
      nav: [
        { label: "Delivery days", icon: "truck", active: page === "days", onClick: function () { go("days"); } },
        { label: "Order read check", icon: "table", active: page === "check", onClick: function () { go("check"); } }
      ]
    }, page === "check" ? h(window.BBCheckPage, props) : h(window.BBDaysPage, props));
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
