/* @ds-bundle: {"format":4,"namespace":"BBInternal","components":[{"name":"AppShell"},{"name":"RecordLayout"},{"name":"HoverPreview"},{"name":"PreviewCard"},{"name":"Timeline"},{"name":"BinGrid"},{"name":"BandKey"},{"name":"FloorPlan"},{"name":"JobProgress"},{"name":"PageHelp"},{"name":"PageHeader"},{"name":"Button"},{"name":"IconButton"},{"name":"Input"},{"name":"Select"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"Switch"},{"name":"Table"},{"name":"StatTile"},{"name":"StatusPill"},{"name":"Badge"},{"name":"Tag"},{"name":"Card"},{"name":"Tabs"},{"name":"EmptyState"},{"name":"Skeleton"},{"name":"Dialog"},{"name":"Toast"},{"name":"Tooltip"},{"name":"Icon"},{"name":"FilterBar"},{"name":"DateRange"},{"name":"ChartCard"},{"name":"LineChart"},{"name":"BarChart"},{"name":"SplitBar"},{"name":"DonutChart"},{"name":"Heatmap"},{"name":"Meter"},{"name":"Sparkline"},{"name":"SegmentedControl"},{"name":"ScanField"},{"name":"WeightCapture"},{"name":"QuantityStepper"},{"name":"TaskFlow"},{"name":"RecordHeader"},{"name":"DetailList"},{"name":"ActivityLog"},{"name":"StatusBoard"},{"name":"CheckList"},{"name":"Combobox"},{"name":"BulkActionBar"},{"name":"LabelPreview"},{"name":"Alert"},{"name":"DateField"},{"name":"ConnectionStatus"},{"name":"FileUpload"},{"name":"BadgeSignIn"},{"name":"UserChip"},{"name":"PieceTree"},{"name":"PrinterStatus"},{"name":"PrintQueue"},{"name":"PickLine"},{"name":"FormSection"},{"name":"SaveBar"},{"name":"PrintPage"},{"name":"UndoToast"},{"name":"ErrorPage"},{"name":"FieldPicker"},{"name":"FilterRules"},{"name":"ReportView"},{"name":"ReportBuilder"},{"name":"SavedReports"},{"name":"SidePanel"},{"name":"MetricGrid"},{"name":"FilterChip"},{"name":"FilterSet"},{"name":"ConfirmDialog"},{"name":"EditableSection"},{"name":"RecordLink"},{"name":"StageTracker"},{"name":"TraceView"},{"name":"ChainTimeline"},{"name":"SavedViews"},{"name":"LayoutSwitcher"}]} */
(function () {
  "use strict";
  var R = function () { return window.React; };
  var h = function () { var r = R(); return r.createElement.apply(r, arguments); };
  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(" ");
  }
  function omit(o, keys) {
    var r = {};
    for (var k in o) { if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k]; }
    return r;
  }
  var uid = 0;
  function useId(prefix) {
    var ref = R().useRef(null);
    if (ref.current === null) { uid += 1; ref.current = (prefix || "bb") + "-" + uid; }
    return ref.current;
  }
  function norm(opt) { return typeof opt === "string" ? { value: opt, label: opt } : opt; }

  /* ---------- Icon: a small built-in line set, 1.75px stroke ---------- */
  var PATHS = {
    pause: "M9 5v14M15 5v14",
    star: "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z",
    board: "M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v7h-4z",
    "area-chart": "M3 20l5-7 4 3 5-8 4 5v7H3z",
    "line-chart": "M3 17l5-6 4 3 5-7 4 4M3 21h18",
    "hbar": "M4 5h12M4 10h16M4 15h8M4 20h14M4 3v19",
    "vbar": "M5 20V10M10 20V5M15 20v-8M20 20V8M3 21h19",
    trace: "M5 4a2 2 0 1 0 .01 0M12 10a2 2 0 1 0 .01 0M19 16a2 2 0 1 0 .01 0M6.4 7.4l4.2 3.2M13.4 13.4l4.2 3.2",
    home: "M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9",
    box: "M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9ZM3 7.5 12 12l9-4.5M12 12v9",
    truck: "M2 6h11v10H2zM13 9h4l4 4v3h-8M6.5 18.5a1.5 1.5 0 1 0 0-.01M17.5 18.5a1.5 1.5 0 1 0 0-.01",
    scale: "M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0L5 7ZM19 7l-3 7a3 3 0 0 0 6 0l-3-7ZM8 21h8",
    tag: "M3 3h8l10 10-8 8L3 11V3ZM7.5 7.5h.01",
    printer: "M6 9V3h12v6M6 18H4v-7h16v7h-2M6 14h12v7H6z",
    users: "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a3.5 3.5 0 1 0 0-.01M22 20v-2a4 4 0 0 0-3-3.9M16 3.1a3.5 3.5 0 0 1 0 6.8",
    chart: "M3 3v18h18M7 15l4-4 3 3 5-6",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.6a7.4 7.4 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.4 7.4 0 0 0 1.7 1L11 21h4l.4-2.6a7.4 7.4 0 0 0 1.7-1l2.4 1 2-3.4-2.1-1.6Z",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM21 21l-5-5",
    plus: "M12 5v14M5 12h14",
    lock: "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4",
    unlock: "M6 11h12v10H6zM8 11V7a4 4 0 0 1 7.5-2",
    message: "M4 5h16v11H9l-5 4V5Z",
    history: "M3 12a9 9 0 1 0 3-6.7M3 4v4h4M12 8v4l3 2",
    hash: "M9 3L7 21M17 3l-2 18M4 8h17M3 16h17",
    bars: "M4 20V12M10 20V5M16 20v-9M21 20H3",
    stack: "M6 20v-6h4v6M6 14V9h4v5M14 20v-9h4v9M14 11V6h4v5M3 20h18",
    splitbar: "M3 9h18v6H3zM10 9v6M15 9v6",
    "bars-compare": "M4 3v18M4 5h14M4 8.5h11M4 14h10M4 17.5h13",
    "vbar-grouped": "M3 21h18M5 21v-9M8 21v-6M13 21V7M16 21v-9",
    "hbar-grouped": "M3 3v18M3 5h15M3 8h10M3 14h17M3 17h8",
    "hbar-stack": "M3 3v18M3 6h10M15 6h5M3 12h7M12 12h5M3 18h4M9 18h3",
    "list-ranked": "M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h9M8 18h6",
    "list-metrics": "M4 6h8M4 12h6M4 18h9M16 6h4M16 12h4M16 18h4",
    funnel: "M3 5h18M5 10h14M8 15h8M10 20h4",
    waterfall: "M3 21h18M5 21V5h4M9 5v5h4M13 10v3h4M17 13v8",
    treemap: "M3 4h18v16H3zM12 4v16M12 12h9M16.5 12v8",
    histogram: "M3 21h18M4 21v-5h4v5M8 21V9h4v12M12 21V5h4v16M16 21v-8h4v8",
    "calendar-heat": "M3 5h18v16H3zM3 10h18M8 10v11M13 10v11M3 15.5h18",
    scatter: "M4 3v17h17M8 15h.01M11 11h.01M14 13h.01M16 8h.01M19 6h.01",
    "bar-line": "M3 21h18M6 21v-6M11 21v-9M16 21v-7M4 11l6-5 5 3 6-5",
    sunburst: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 3v5M21 12h-5M5.6 18.4l3.6-3.6",
    radar: "M12 3l8.5 6.2-3.2 10H6.7L3.5 9.2 12 3ZM12 8l4 3-1.5 5h-5L8 11l4-3Z",
    bubbles: "M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM17 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
    "map-pin": "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
    donut: "M12 3a9 9 0 1 0 9 9h-5a4 4 0 1 1-4-4V3ZM12 3v5M16 12h5",
    grid: "M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z",
    "chevron-up": "M6 15l6-6 6 6",
    maximize: "M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5",
    minimize: "M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5",
    sidebar: "M3 4h18v16H3zM9 4v16",
    columns: "M3 4h18v16H3zM9 4v16M15 4v16",
    "arrow-left": "M19 12H5M11 18l-6-6 6-6",
    "arrow-right": "M5 12h14M13 6l6 6-6 6",
    more: "M5 12h.01M12 12h.01M19 12h.01",
    refresh: "M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4",
    play: "M7 4v16l13-8L7 4Z",
    pencil: "M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4",
    copy: "M9 9h11v11H9zM5 15H4V4h11v1",
    trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
    filter: "M3 5h18l-7 8v6l-4 2v-8L3 5Z",
    check: "M4 12.5 9.5 18 20 6",
    x: "M6 6l12 12M18 6 6 18",
    "chevron-down": "M6 9l6 6 6-6",
    "chevron-right": "M9 6l6 6-6 6",
    "arrow-up": "M12 19V5M6 11l6-6 6 6",
    "arrow-down": "M12 5v14M6 13l6 6 6-6",
    menu: "M4 6h16M4 12h16M4 18h16",
    info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01",
    alert: "M12 3 2 20h20L12 3ZM12 10v4M12 17h.01",
    calendar: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
    download: "M12 4v11M7 10l5 5 5-5M4 20h16",
    table: "M3 5h18v14H3zM3 10h18M3 15h18M9 10v9",
    "chevron-left": "M15 6l-6 6 6 6",
    minus: "M5 12h14",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
    wifi: "M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01",
    "wifi-off": "M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 12.6a10 10 0 0 1 5.2-2.5M14 10a10 10 0 0 1 5 2.6M2 9a15 15 0 0 1 4.6-2.9M10.7 5.1A15 15 0 0 1 22 9M12 20h.01",
    camera: "M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
    file: "M6 3h8l4 4v14H6zM14 3v4h4",
    badge: "M5 4h14v16H5zM9 4V2h6v2M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM8 17.5c.8-1.6 2.2-2.5 4-2.5s3.2.9 4 2.5",
    scan: "M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4M7 8v8M10 8v8M13 8v8M17 8v8",
    layout: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z",
    send: "M21 3 10 14M21 3l-7 18-4-7-7-4z",
    pin: "M12 16v5M8 4h8l-1.5 5.5L18 13H6l3.5-3.5z",
    target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 12h.01",
    gauge: "M4 17a8 8 0 1 1 16 0M12 17l4-6M4 17h2M18 17h2M12 7V9"
  };
  function Icon(props) {
    var size = props.size || 18;
    var d = PATHS[props.name] || PATHS.box;
    return h("svg", {
      className: cx("bb-icon", props.className), width: size, height: size, viewBox: "0 0 24 24",
      fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round",
      "aria-hidden": props.label ? undefined : true, role: props.label ? "img" : undefined, "aria-label": props.label
    }, h("path", { d: d }));
  }
  Icon.names = Object.keys(PATHS);

  /* ================= Press ripple and scroll helpers ================= */
  var RIPPLE_SEL = ".bb-btn, .bb-iconbtn, .bb-qty-btn, .bb-seg-btn, .bb-tag-btn, .bb-nav-item, .bb-menu-item, .bb-scan-type, .bb-userchip-switch";
  function reduceMotion() { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  function addRipple(e) {
    if (e.button && e.button !== 0) return;
    var el = e.target && e.target.closest ? e.target.closest(RIPPLE_SEL) : null;
    if (!el || el.disabled || el.getAttribute("aria-disabled") === "true" || reduceMotion()) return;
    var r = el.getBoundingClientRect();
    var size = Math.max(r.width, r.height) * 2.2;
    var x = (e.clientX || r.left + r.width / 2) - r.left, y = (e.clientY || r.top + r.height / 2) - r.top;
    var s = document.createElement("span");
    s.className = "bb-ripple";
    s.style.width = s.style.height = size + "px";
    s.style.left = (x - size / 2) + "px"; s.style.top = (y - size / 2) + "px";
    el.appendChild(s);
    s.addEventListener("animationend", function () { if (s.parentNode) s.parentNode.removeChild(s); });
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 900);
  }
  if (typeof document !== "undefined" && !window.__bbRipple) {
    window.__bbRipple = true;
    document.addEventListener("pointerdown", addRipple, { passive: true });
  }

  function scrollToElement(target, opts) {
    var el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return false;
    el.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: (opts && opts.block) || "center" });
    if (!opts || opts.focus !== false) {
      var f = el.matches && el.matches("input, select, textarea, button, [tabindex]") ? el : el.querySelector && el.querySelector("input, select, textarea, button, [tabindex]");
      if (f && f.focus) setTimeout(function () { f.focus({ preventScroll: true }); }, reduceMotion() ? 0 : 350);
    }
    return true;
  }
  function scrollToFirstError(container) {
    var root = container || document;
    var bad = root.querySelector(".bb-field-invalid, [aria-invalid='true'], .bb-check-fail");
    return bad ? scrollToElement(bad) : false;
  }
  function scrollToTop() { window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" }); }

  function useScrolled(ref) {
    var React = R();
    var st = React.useState(false);
    React.useEffect(function () {
      var el = ref && ref.current;
      var target = el || window;
      function on() { var t = el ? el.scrollTop : (window.scrollY || document.documentElement.scrollTop); st[1](t > 2); }
      target.addEventListener("scroll", on, { passive: true }); on();
      return function () { target.removeEventListener("scroll", on); };
    }, [ref]);
    return st[0];
  }

  /* ---------- Actions ---------- */
  function Button(props) {
    var tipId = useId("bb-why");
    var variant = props.variant || "primary", size = props.size || "md";
    var rest = omit(props, ["variant", "size", "fullWidth", "icon", "iconRight", "loading", "className", "children", "type", "status", "savedLabel", "disabledReason"]);
    var loading = props.loading || props.status === "saving", saved = props.status === "saved";
    /* A greyed-out button with a reason stays focusable and says why on hover, focus or tap */
    var why = props.disabled && !loading && props.disabledReason;
    if (why) { rest.onClick = function (e) { e.preventDefault(); }; rest["aria-describedby"] = tipId; }
    var btn = h("button", Object.assign({}, rest, {
      type: props.type || "button",
      disabled: why ? undefined : (props.disabled || loading),
      "aria-disabled": why ? true : undefined,
      "aria-busy": loading ? true : undefined,
      className: cx("bb-btn", "bb-btn-" + variant, "bb-size-" + size, props.fullWidth && "bb-btn-full", loading && "bb-btn-loading", saved && "bb-btn-saved", props.status === "error" && "bb-btn-error", why && "bb-btn-blocked", props.className)
    }),
      saved ? h(Icon, { name: "check", size: size === "sm" ? 16 : 18, className: "bb-btn-tick" }) : props.icon ? h(Icon, { name: props.icon, size: size === "sm" ? 16 : 18 }) : null,
      h("span", { className: "bb-btn-label", "aria-live": props.status ? "polite" : undefined }, saved ? (props.savedLabel || "Saved") : props.children),
      props.iconRight ? h(Icon, { name: props.iconRight, size: size === "sm" ? 16 : 18 }) : null,
      loading ? h("span", { className: "bb-spinner", "aria-hidden": true }) : null
    );
    if (!why) return btn;
    return h("span", { className: cx("bb-tipwrap", "bb-btn-why", props.fullWidth && "bb-btn-full") }, btn, h("span", { role: "tooltip", id: tipId, className: "bb-tip" }, props.disabledReason));
  }

  function IconButton(props) {
    var variant = props.variant || "ghost", size = props.size || "md";
    var rest = omit(props, ["variant", "size", "label", "icon", "className", "children"]);
    return h("button", Object.assign({ type: "button" }, rest, {
      "aria-label": props.label, title: props.label,
      className: cx("bb-iconbtn", "bb-iconbtn-" + variant, "bb-size-" + size, props.className)
    }), props.icon ? h(Icon, { name: props.icon, size: size === "lg" ? 22 : 18 }) : props.children);
  }

  /* ---------- Forms ---------- */
  function Field(props) {
    return h("div", { className: cx("bb-field", props.error && "bb-field-invalid", props.className) },
      props.label ? h("label", { className: "bb-label", htmlFor: props.id }, props.label, props.required ? h("span", { className: "bb-req", "aria-hidden": true }, " *") : null) : null,
      props.children,
      props.error ? h("p", { className: "bb-error", id: props.id + "-msg" }, h(Icon, { name: "alert", size: 14 }), props.error)
        : props.hint ? h("p", { className: "bb-hint", id: props.id + "-msg" }, props.hint) : null
    );
  }

  function Input(props) {
    var autoId = useId("bb-input"); var id = props.id || autoId;
    var size = props.size || "md";
    var rest = omit(props, ["label", "hint", "error", "size", "className", "id", "prefix", "suffix", "icon"]);
    return h(Field, { id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, className: props.className },
      h("div", { className: cx("bb-inputwrap", "bb-size-" + size) },
        props.icon ? h(Icon, { name: props.icon, size: 18, className: "bb-input-icon" }) : null,
        props.prefix ? h("span", { className: "bb-affix" }, props.prefix) : null,
        h("input", Object.assign({}, rest, {
          id: id, className: "bb-input",
          "aria-invalid": props.error ? true : undefined,
          "aria-describedby": (props.error || props.hint) ? id + "-msg" : undefined
        })),
        props.suffix ? h("span", { className: "bb-affix" }, props.suffix) : null
      )
    );
  }

  function Select(props) {
    var autoId = useId("bb-select"); var id = props.id || autoId;
    var size = props.size || "md";
    var rest = omit(props, ["label", "hint", "error", "size", "className", "id", "options", "placeholder"]);
    var opts = (props.options || []).map(norm);
    return h(Field, { id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, className: props.className },
      h("div", { className: cx("bb-inputwrap", "bb-selectwrap", "bb-size-" + size) },
        h("select", Object.assign({}, rest, {
          id: id, className: "bb-input bb-select",
          "aria-invalid": props.error ? true : undefined,
          "aria-describedby": (props.error || props.hint) ? id + "-msg" : undefined
        }),
          props.placeholder ? h("option", { value: "", disabled: true }, props.placeholder) : null,
          opts.map(function (o) { return h("option", { key: o.value, value: o.value, disabled: o.disabled }, o.label); })
        ),
        h(Icon, { name: "chevron-down", size: 18, className: "bb-select-chevron" })
      )
    );
  }

  function Checkbox(props) {
    var rest = omit(props, ["label", "hint", "className"]);
    return h("label", { className: cx("bb-check", props.disabled && "bb-disabled", props.className) },
      h("input", Object.assign({ type: "checkbox" }, rest, { className: "bb-check-input" })),
      h("span", { className: "bb-check-box", "aria-hidden": true }, h(Icon, { name: "check", size: 14 })),
      h("span", { className: "bb-check-text" }, h("span", null, props.label), props.hint ? h("span", { className: "bb-hint" }, props.hint) : null)
    );
  }

  function Radio(props) {
    var rest = omit(props, ["label", "className"]);
    return h("label", { className: cx("bb-check", "bb-radio", props.disabled && "bb-disabled", props.className) },
      h("input", Object.assign({ type: "radio" }, rest, { className: "bb-check-input" })),
      h("span", { className: "bb-radio-dot", "aria-hidden": true }),
      h("span", { className: "bb-check-text" }, h("span", null, props.label))
    );
  }

  function RadioGroup(props) {
    var React = R();
    var autoName = useId("bb-radio"); var name = props.name || autoName;
    var st = React.useState(props.defaultValue);
    var value = props.value !== undefined ? props.value : st[0];
    var opts = (props.options || []).map(norm);
    return h("fieldset", { className: cx("bb-radiogroup", props.direction === "row" && "bb-row", props.className) },
      props.label ? h("legend", { className: "bb-label" }, props.label) : null,
      opts.map(function (o) {
        return h(Radio, {
          key: o.value, name: name, value: o.value, label: o.label, disabled: o.disabled,
          checked: value === o.value,
          onChange: function () { st[1](o.value); if (props.onChange) props.onChange(o.value); }
        });
      })
    );
  }

  function Switch(props) {
    var rest = omit(props, ["label", "className"]);
    return h("label", { className: cx("bb-switch", props.disabled && "bb-disabled", props.className) },
      h("input", Object.assign({ type: "checkbox", role: "switch" }, rest, { className: "bb-switch-input" })),
      h("span", { className: "bb-switch-track", "aria-hidden": true }, h("span", { className: "bb-switch-thumb" })),
      props.label ? h("span", null, props.label) : null
    );
  }

  /* ---------- Data ---------- */
  function Skeleton(props) {
    var lines = props.lines || 1, out = [];
    for (var i = 0; i < lines; i++) {
      out.push(h("span", {
        key: i, className: "bb-skeleton",
        style: { width: (lines > 1 && i === lines - 1) ? "60%" : (props.width || "100%"), height: props.height || 14, borderRadius: props.radius }
      }));
    }
    return h("span", { className: cx("bb-skeleton-group", props.className), "aria-hidden": true }, out);
  }

  function EmptyState(props) {
    return h("div", { className: cx("bb-empty", props.compact && "bb-empty-compact", props.className) },
      h("span", { className: "bb-empty-icon" }, h(Icon, { name: props.icon || "box", size: 24 })),
      h("p", { className: "bb-empty-title" }, props.title),
      props.children ? h("p", { className: "bb-empty-body" }, props.children) : null,
      props.action ? h("div", { className: "bb-empty-action" }, props.action) : null
    );
  }

  /* ================= Motion helpers: show what changed, never decorate ================= */
  function reducedMotion() { try { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  var NUMPART = /^([^\d\-]*)(-?[\d,]*\.?\d+)(.*)$/;
  function AnimatedValue(props) {
    var React = R();
    var v = props.value;
    var m = (typeof v === "string" || typeof v === "number") ? NUMPART.exec(String(v)) : null;
    var target = m ? Number(m[2].replace(/,/g, "")) : null;
    var dec = m && m[2].indexOf(".") >= 0 ? m[2].split(".")[1].length : 0, grouped = m && m[2].indexOf(",") >= 0;
    /* v2: figures count up from 0 the first time they show, and flash when they change */
    var countIn = props.countIn !== false && target != null && target !== 0 && !reducedMotion();
    var shown = React.useState(countIn ? 0 : target), prev = React.useRef(countIn ? 0 : target), raf = React.useRef(0), flash = React.useState(0), first = React.useRef(true);
    React.useEffect(function () {
      if (target == null) return;
      var from = prev.current; prev.current = target;
      var wasFirst = first.current; first.current = false;
      if (!wasFirst && from != null && from !== target) flash[1](function (x) { return x + 1; });
      if (from == null || from === target || reducedMotion()) { shown[1](target); return; }
      var t0 = performance.now(), dur = props.duration || (wasFirst ? 700 : 500);
      cancelAnimationFrame(raf.current);
      function step(now) { var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); shown[1](from + (target - from) * e); if (p < 1) raf.current = requestAnimationFrame(step); }
      raf.current = requestAnimationFrame(step);
      return function () { cancelAnimationFrame(raf.current); };
    }, [target]);
    if (!m) return v == null ? null : v;
    var n = shown[0] == null ? target : shown[0];
    var txt = grouped ? Number(n).toLocaleString("en-GB", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : Number(n).toFixed(dec);
    return h("span", { key: flash[0], className: cx("bb-animnum", flash[0] > 0 && "bb-numflash"), "aria-label": String(v) }, m[1] + txt + m[3]);
  }
  /* v2: true for a moment after the figures change (not on first show, not on resize),
     so marks slide to their new place instead of jumping */
  function useTween(sig) {
    var React = R();
    var prev = React.useRef(sig), st = React.useState(false);
    React.useEffect(function () {
      if (prev.current === sig) return;
      prev.current = sig;
      if (reducedMotion()) return;
      st[1](true); var t = setTimeout(function () { st[1](false); }, 600);
      return function () { clearTimeout(t); };
    }, [sig]);
    return st[0];
  }
  function useReveal(loading) {
    var React = R();
    var was = React.useRef(!!loading), st = React.useState(false);
    React.useEffect(function () {
      if (was.current && !loading) { st[1](true); var t = setTimeout(function () { st[1](false); }, 400); was.current = false; return function () { clearTimeout(t); }; }
      was.current = !!loading;
    }, [loading]);
    return st[0];
  }
  function FlashOnChange(props) {
    var React = R();
    var key = JSON.stringify(props.value == null ? null : props.value), prev = React.useRef(key), st = React.useState(0);
    React.useEffect(function () { if (prev.current !== key) { prev.current = key; st[1](function (x) { return x + 1; }); } }, [key]);
    return h(props.as || "span", { key: st[0], className: cx(props.className, st[0] > 0 && "bb-flash") }, props.children);
  }
  function useSaveState() {
    var React = R();
    var st = React.useState("idle"), t = React.useRef(0);
    function run(fn) {
      clearTimeout(t.current); st[1]("saving");
      return Promise.resolve().then(fn).then(function (x) { st[1]("saved"); t.current = setTimeout(function () { st[1]("idle"); }, 1800); return x; },
        function (e) { st[1]("error"); t.current = setTimeout(function () { st[1]("idle"); }, 2400); throw e; });
    }
    React.useEffect(function () { return function () { clearTimeout(t.current); }; }, []);
    return [st[0], run];
  }
  function Collapse(props) {
    return h("div", { className: cx("bb-collapse", props.open && "bb-collapse-open", props.className), "aria-hidden": props.open ? undefined : true, inert: props.open ? undefined : "" },
      h("div", { className: "bb-collapse-inner" }, props.children));
  }
  function Collapsible(props) {
    var React = R();
    var st = React.useState(props.defaultOpen !== false), open = props.open !== undefined ? props.open : st[0], id = useId("bb-coll");
    function toggle() { st[1](!open); if (props.onToggle) props.onToggle(!open); }
    return h("section", { className: cx("bb-collapsible", open && "bb-collapsible-open", props.className) },
      h("button", { type: "button", className: "bb-collapsible-head", "aria-expanded": open, "aria-controls": id, onClick: toggle },
        h(Icon, { name: "chevron-right", size: 16, className: "bb-collapsible-chev" }),
        h("span", { className: "bb-collapsible-title" }, props.title),
        props.meta ? h("span", { className: "bb-collapsible-meta" }, props.meta) : null),
      h("div", { id: id }, h(Collapse, { open: open }, h("div", { className: "bb-collapsible-body" }, props.children))));
  }
  function LoadingBar(props) {
    var React = R();
    var st = React.useState("off"), t = React.useRef(0);
    React.useEffect(function () {
      clearTimeout(t.current);
      if (props.active) { st[1]("run"); }
      else if (st[0] === "run") { st[1]("done"); t.current = setTimeout(function () { st[1]("off"); }, 450); }
      return function () { clearTimeout(t.current); };
    }, [props.active]);
    if (st[0] === "off") return null;
    return h("div", { className: cx("bb-loadbar", "bb-loadbar-" + st[0]), role: "progressbar", "aria-label": props.label || "Loading", "aria-busy": st[0] === "run" }, h("span", { className: "bb-loadbar-fill" }));
  }
  function LiveDot(props) {
    return h("span", { className: cx("bb-live", props.paused && "bb-live-paused", props.className), role: "status" },
      h("span", { className: "bb-live-dot", "aria-hidden": true }),
      h("span", { className: "bb-live-label" }, props.paused ? (props.pausedLabel || "Paused") : (props.label || "Live")),
      props.updated && !props.paused ? h("span", { className: "bb-live-when" }, " · updated ", h(Time, { value: props.updated })) : null);
  }

  /* InfoTip: a small (i) with a one-line definition */
  function InfoTip(props) {
    var React = R();
    var open = React.useState(false), id = useId("bb-info");
    var ref = usePopover(open);
    return h("span", { className: cx("bb-info", props.className), ref: ref, onMouseEnter: function () { open[1](true); }, onMouseLeave: function () { open[1](false); } },
      h("button", { type: "button", className: "bb-info-btn", "aria-label": props.label ? "About " + props.label : "More information", "aria-describedby": open[0] ? id : undefined, "aria-expanded": open[0],
        onClick: function (e) { e.stopPropagation(); open[1](!open[0]); }, onFocus: function () { open[1](true); }, onBlur: function () { open[1](false); } }, h(Icon, { name: "info", size: 14 })),
      open[0] ? h("span", { role: "tooltip", id: id, className: cx("bb-info-pop", props.align === "right" && "bb-info-right") }, props.children) : null);
  }

  /* Times: "2 hours ago", exact time on hover. Older than 7 days shows the date. */
  var TFMT = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  var HMFMT = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
  /* "2026-11-02" (no time) is a date only: read it as that day, and never show a time for it */
  function isDateOnly(v) { return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v); }
  function toDate(v) { if (v instanceof Date) return v; if (isDateOnly(v)) { var p = v.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); } return new Date(v); }
  function formatWhen(value, now, dateOnly) {
    var d = toDate(value); if (isNaN(d)) return "";
    if (dateOnly || isDateOnly(value)) {
      var n0 = now || new Date(), dd = dayDiff(d, n0);
      if (dd === 0) return "Today"; if (dd === 1) return "Yesterday"; if (dd === -1) return "Tomorrow";
      if (dd > 1 && dd < 7) return dd + " days ago";
      return d.getFullYear() === n0.getFullYear() ? DFMT.format(d) : DFMT_Y.format(d);
    }
    var n = now || new Date(), secs = Math.round((n - d) / 1000);
    if (secs < 0) { var ahead = -secs; if (ahead < 3600) return "in " + Math.max(1, Math.round(ahead / 60)) + " min"; if (startOfDay(d).getTime() === startOfDay(n).getTime()) return "Today " + HMFMT.format(d); if (dayDiff(n, d) === 1) return "Tomorrow " + HMFMT.format(d); return DFMT_Y.format(d); }
    if (secs < 60) return "Just now";
    if (secs < 3600) { var m = Math.round(secs / 60); return m + (m === 1 ? " minute ago" : " minutes ago"); }
    if (secs < 6 * 3600) { var hh = Math.floor(secs / 3600); return hh + (hh === 1 ? " hour ago" : " hours ago"); }
    var days = dayDiff(d, n);
    if (days === 0) return "Today " + HMFMT.format(d);
    if (days === 1) return "Yesterday " + HMFMT.format(d);
    if (days < 7) return days + " days ago";
    return d.getFullYear() === n.getFullYear() ? DFMT.format(d) : DFMT_Y.format(d);
  }
  function Time(props) {
    var React = R();
    var tick = React.useState(0);
    React.useEffect(function () { if (props.live === false || props.now) return; var t = setInterval(function () { tick[1](function (x) { return x + 1; }); }, 60000); return function () { clearInterval(t); }; }, [props.live, props.now]);
    var d = toDate(props.value), only = props.dateOnly || isDateOnly(props.value);
    if (isNaN(d)) return h("span", { className: "bb-time bb-detail-empty" }, "–");
    return h("time", { className: cx("bb-time", props.className), dateTime: only ? isoDay(d) : d.toISOString(), title: only ? DFMT_Y.format(d) : TFMT.format(d) }, formatWhen(d, props.now, only));
  }

  /* Remembering pages: filters in the address, scroll position per page */
  function readUrlParam(name) { try { var v = new URLSearchParams(window.location.search).get(name); return v == null ? null : JSON.parse(v); } catch (e) { return null; } }
  function writeUrlParam(name, value, initial) {
    try {
      var u = new URL(window.location.href);
      if (value == null || JSON.stringify(value) === JSON.stringify(initial)) u.searchParams.delete(name); else u.searchParams.set(name, JSON.stringify(value));
      window.history.replaceState(window.history.state, "", u.toString());
    } catch (e) {}
  }
  function usePageState(name, initial) {
    var React = R();
    var st = React.useState(function () { var u = readUrlParam(name); if (u != null) return u; var s2 = readSession("bb-ps:" + location.pathname + ":" + name); return s2 != null ? s2 : initial; });
    function set(v) { var nv = typeof v === "function" ? v(st[0]) : v; st[1](nv); writeUrlParam(name, nv, initial); writeSession("bb-ps:" + location.pathname + ":" + name, nv); }
    return [st[0], set];
  }
  function readSession(k) { try { var v = window.sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function writeSession(k, v) { try { window.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function useRememberScroll(key, ready) {
    var React = R();
    var k = "bb-scroll:" + (key || location.pathname + location.search);
    React.useEffect(function () {
      if (ready === false) return;
      var y = readSession(k); if (y) window.requestAnimationFrame(function () { window.scrollTo(0, y); });
      var t = null;
      function onScroll() { clearTimeout(t); t = setTimeout(function () { writeSession(k, window.scrollY); }, 150); }
      window.addEventListener("scroll", onScroll, { passive: true });
      return function () { writeSession(k, window.scrollY); window.removeEventListener("scroll", onScroll); };
    }, [k, ready]);
  }

  /* Since your last visit */
  function useLastSeen(key) {
    var React = R();
    var k = "bb-seen:" + key;
    var prev = React.useState(function () { var v = readStore(k, null); return v ? new Date(v) : null; })[0];
    React.useEffect(function () { return function () { writeStore(k, new Date().toISOString()); }; }, [k]);
    return { lastSeen: prev, markSeen: function () { writeStore(k, new Date().toISOString()); } };
  }
  function SinceLastVisit(props) {
    if (!props.count) return null;
    return h("div", { className: cx("bb-since", props.className), role: "status" },
      h("span", { className: "bb-since-dot", "aria-hidden": true }),
      h("span", null, h("strong", null, props.count + " " + (props.count === 1 ? (props.noun || "new item") : (props.nounPlural || (props.noun ? props.noun + "s" : "new items")))),
        " since you last looked", props.lastSeen ? h("span", { className: "bb-since-when" }, " (", h(Time, { value: props.lastSeen, live: false }), ")") : null),
      props.onShow ? h("button", { type: "button", className: "bb-linkbtn", onClick: props.onShow }, props.showing ? "Show all" : "Show only new") : null,
      props.onDismiss ? h(IconButton, { icon: "x", label: "Dismiss", size: "sm", variant: "ghost", onClick: props.onDismiss }) : null);
  }

  /* Inline cell editing */
  function EditCell(props) {
    var React = R();
    var c = props.column, r = props.row, ed = c.edit, editing = React.useState(false), val = React.useState(""), busy = React.useState(false), err = React.useState(null), saved = React.useState(0);
    React.useEffect(function () { if (!saved[0]) return; var t = setTimeout(function () { saved[1](0); }, 1800); return function () { clearTimeout(t); }; }, [saved[0]]);
    var opts = ed.options ? optList(typeof ed.options === "function" ? ed.options(r) : ed.options) : null;
    function start(e) { e.stopPropagation(); val[1](r[c.key] == null ? "" : String(r[c.key])); err[1](null); editing[1](true); }
    function save(v) {
      var nv = ed.type === "number" ? (v === "" ? null : Number(v)) : v;
      if (String(nv) === String(r[c.key])) { editing[1](false); return; }
      if (ed.validate) { var m = ed.validate(nv, r); if (m) { err[1](m); return; } }
      busy[1](true);
      Promise.resolve(ed.onSave(r, nv)).then(function () { busy[1](false); editing[1](false); saved[1](Date.now()); }, function (e2) { busy[1](false); err[1]((e2 && e2.message) || "Could not save. Try again."); });
    }
    var raw = r[c.key], isEmptyVal = raw == null || raw === "";
    var display = c.render ? c.render(r) : isEmptyVal ? null : c.format ? c.format(raw, r) : raw;
    if (!editing[0]) return h("button", { type: "button", key: saved[0] || "e", className: cx("bb-editcell", saved[0] && "bb-flash"), onClick: start, "aria-label": "Change " + (typeof c.label === "string" ? c.label.toLowerCase() : c.key) + " for " + (r[props.rowKey] || "this row") },
      h("span", { className: "bb-editcell-val" }, display == null || display === "" ? h("span", { className: c.emptyText ? "bb-review-missing" : "bb-detail-empty" }, c.emptyText || "–") : display),
      saved[0] ? h("span", { className: "bb-savedtag", role: "status" }, h(Icon, { name: "check", size: 12 }), "Saved") : h(Icon, { name: "pencil", size: 14, className: "bb-editcell-icon" }));
    var common = { autoFocus: true, disabled: busy[0], "aria-label": typeof c.label === "string" ? c.label : c.key, "aria-invalid": err[0] ? true : undefined, onClick: function (e) { e.stopPropagation(); },
      onKeyDown: function (e) { e.stopPropagation(); if (e.key === "Escape") editing[1](false); if (e.key === "Enter" && !opts) save(e.target.value); } };
    return h("div", { className: "bb-editcell-on", onClick: function (e) { e.stopPropagation(); } },
      opts ? h("select", Object.assign({ className: "bb-input bb-editcell-input", value: val[0], onChange: function (e) { val[1](e.target.value); save(e.target.value); }, onBlur: function () { if (!busy[0]) editing[1](false); } }, common),
          opts.map(function (o) { return h("option", { key: String(o.value), value: o.value }, o.label); }))
        : h("input", Object.assign({ className: "bb-input bb-editcell-input", type: ed.type === "number" ? "number" : "text", value: val[0], onChange: function (e) { val[1](e.target.value); }, onBlur: function (e) { if (!busy[0]) save(e.target.value); } }, common)),
      err[0] ? h("span", { className: "bb-editcell-err", role: "alert" }, err[0]) : null);
  }

  function useFullscreen(ctrl, onChange) {
    var React = R();
    var st = React.useState(false);
    var controlled = ctrl !== undefined && ctrl !== null;
    var on = controlled ? !!ctrl : st[0];
    function set(v) { if (!controlled) st[1](v); if (onChange) onChange(v); }
    var setRef = React.useRef(set); setRef.current = set;
    React.useEffect(function () {
      if (!on) return;
      function onKey(e) { if (e.key === "Escape" && !document.querySelector(".bb-modal-root")) setRef.current(false); }
      document.addEventListener("keydown", onKey);
      document.documentElement.classList.add("bb-noscroll");
      return function () { document.removeEventListener("keydown", onKey); document.documentElement.classList.remove("bb-noscroll"); };
    }, [on]);
    return [on, set];
  }
  function FullscreenButton(props) {
    return h(IconButton, { icon: props.on ? "minimize" : "maximize", label: props.on ? "Exit full screen (Esc)" : "Full screen", size: "sm", variant: "outline", onClick: function () { props.set(!props.on); }, "aria-pressed": props.on });
  }
  function readStore(key, fallback) { try { var v = key && window.localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } }
  function writeStore(key, v) { try { if (key) window.localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function ColumnPicker(props) {
    var React = R();
    var open = React.useState(false), ref = usePopover(open);
    var all = props.columns, vis = props.visible;
    var hiddenCount = all.length - vis.length;
    function toggle(k) {
      var on = vis.indexOf(k) >= 0;
      if (on && vis.length === 1) return;
      props.onChange(on ? vis.filter(function (x) { return x !== k; }) : all.map(function (c) { return c.key; }).filter(function (x) { return x === k || vis.indexOf(x) >= 0; }));
    }
    return h("div", { className: "bb-chipwrap", ref: ref },
      h(Button, { size: "sm", variant: "secondary", icon: "columns", "aria-haspopup": "dialog", "aria-expanded": open[0], onClick: function () { open[1](!open[0]); } }, hiddenCount ? "Columns (" + hiddenCount + " hidden)" : "Columns"),
      open[0] ? h("div", { className: "bb-menu bb-menu-right bb-fvals", role: "dialog", "aria-label": "Choose columns" },
        h("div", { className: "bb-fvals-head" }, h("span", { className: "bb-fvals-title" }, "Show columns"),
          h("span", { className: "bb-fvals-quick" },
            h("button", { type: "button", className: "bb-linkbtn", onClick: function () { props.onChange(all.map(function (c) { return c.key; })); } }, "Show all"),
            h("button", { type: "button", className: "bb-linkbtn", onClick: props.onReset }, "Reset"))),
        h("ul", { className: "bb-fvals-list" }, all.map(function (c) {
          var on = vis.indexOf(c.key) >= 0, last = on && vis.length === 1;
          return h("li", { key: c.key }, h("label", { className: cx("bb-fvals-opt", on && "bb-on", last && "bb-disabled") },
            h("input", { type: "checkbox", className: "bb-fvals-box", checked: on, disabled: last, onChange: function () { toggle(c.key); } }),
            h("span", { className: "bb-fvals-tick", "aria-hidden": true }, on ? h(Icon, { name: "check", size: 14 }) : null),
            h("span", { className: "bb-fvals-label" }, typeof c.label === "string" ? c.label : c.key),
            c.hidden ? h("span", { className: "bb-fvals-count" }, "Extra") : null));
        })),
        h("div", { className: "bb-fvals-foot" }, h("span", { className: "bb-hint" }, "Your choice is kept on this device"), h(Button, { size: "sm", onClick: function () { open[1](false); } }, "Done"))) : null);
  }

  function Table(props) {
    var React = R();
    var allCols = props.columns || [];
    var defaultVis = allCols.filter(function (c) { return !c.hidden; }).map(function (c) { return c.key; });
    var storeKey = props.storageKey ? "bb-cols:" + props.storageKey : null;
    var visSt = React.useState(function () { return readStore(storeKey, null) || defaultVis; });
    /* Columns that arrive after the table is first drawn (a metric added in Explore) show straight away, unless the page controls which columns show. */
    var knownCols = React.useRef(allCols.map(function (c) { return c.key; }));
    var lateCols = props.visibleColumns ? [] : defaultVis.filter(function (k) { return knownCols.current.indexOf(k) < 0; });
    var visible = (props.visibleColumns || visSt[0].concat(lateCols)).filter(function (k) { return allCols.some(function (c) { return c.key === k; }); });
    if (!visible.length) visible = defaultVis;
    function setVisible(v) { knownCols.current = allCols.map(function (c) { return c.key; }); visSt[1](v); writeStore(storeKey, v); if (props.onVisibleColumnsChange) props.onVisibleColumnsChange(v); }
    var cols = allCols.filter(function (c) { return visible.indexOf(c.key) >= 0; });
    var full = useFullscreen();
    var st = React.useState(props.defaultSort || null);
    var sort = props.sort !== undefined ? props.sort : st[0];
    var q = React.useState("");
    var pg = React.useState(0);
    // New results (a filter or view changed): go back to the first page, as Shopify does.
    var rowSig = (props.rows || []).map(function (r) { return r[props.rowKey || "id"]; }).join("|");
    React.useEffect(function () { pg[1](0); }, [rowSig]);
    function setSort(key) {
      var next = sort && sort.key === key ? { key: key, dir: sort.dir === "asc" ? "desc" : "asc" } : { key: key, dir: "asc" };
      st[1](next); pg[1](0); if (props.onSortChange) props.onSortChange(next);
    }
    var rows = (props.rows || []).slice();
    var query = q[0].trim().toLowerCase();
    if (query) {
      rows = rows.filter(function (r) {
        return allCols.some(function (c) { var v = r[c.key]; return v != null && String(v).toLowerCase().indexOf(query) >= 0; });
      });
    }
    if (sort && !props.onSortChange) {
      rows.sort(function (a, b) {
        var x = a[sort.key], y = b[sort.key];
        var r = (typeof x === "number" && typeof y === "number") ? x - y : String(x).localeCompare(String(y), "en-GB", { numeric: true });
        return sort.dir === "asc" ? r : -r;
      });
    }
    var total = rows.length;
    var size = props.pageSize || 0;
    var pages = size ? Math.max(1, Math.ceil(total / size)) : 1;
    var page = Math.min(pg[0], pages - 1);
    var shown = size ? rows.slice(page * size, page * size + size) : rows;
    var selectable = !!props.selectable;
    var selKeys = props.selectedKeys || [];
    var rk = props.rowKey || "id";
    function toggleKey(k) {
      var next = selKeys.indexOf(k) >= 0 ? selKeys.filter(function (x) { return x !== k; }) : selKeys.concat([k]);
      if (props.onSelectionChange) props.onSelectionChange(next);
    }
    var pageKeys = shown.map(function (r) { return r[rk]; });
    var allOn = pageKeys.length > 0 && pageKeys.every(function (k) { return selKeys.indexOf(k) >= 0; });
    var someOn = !allOn && pageKeys.some(function (k) { return selKeys.indexOf(k) >= 0; });
    function toggleAll() {
      var next = allOn ? selKeys.filter(function (k) { return pageKeys.indexOf(k) < 0; }) : selKeys.concat(pageKeys.filter(function (k) { return selKeys.indexOf(k) < 0; }));
      if (props.onSelectionChange) props.onSelectionChange(next);
    }
    function selCell(tag, checked, onChange, label, indeterminate) {
      return h(tag, { className: "bb-td-sel" }, h("label", { className: "bb-check bb-check-cell" },
        h("input", { type: "checkbox", className: "bb-check-input", checked: checked, "aria-label": label, onChange: onChange, onClick: function (e) { e.stopPropagation(); },
          ref: indeterminate !== undefined ? function (el) { if (el) el.indeterminate = indeterminate; } : undefined }),
        h("span", { className: "bb-check-box", "aria-hidden": true }, h(Icon, { name: indeterminate ? "minus" : "check", size: 14 }))));
    }
    function cellValue(c, r) { return c.link ? h(RecordLink, { type: c.link.type, id: c.link.id ? c.link.id(r) : r[c.key], showType: c.link.showType }) : c.render ? c.render(r) : c.format ? c.format(r[c.key]) : r[c.key]; }
    var totalsRow = null;
    if (props.totals && rows.length && !props.loading) {
      totalsRow = cols.map(function (c, ci) {
        var t = props.totals[c.key];
        var v = null;
        if (typeof t === "function") v = t(rows);
        else if (t === "sum" || t === "avg") {
          var nums = rows.map(function (r) { return r[c.key]; }).filter(function (x) { return typeof x === "number"; });
          v = nums.reduce(function (a, b) { return a + b; }, 0);
          if (t === "avg") v = nums.length ? v / nums.length : null;
          if (v != null) v = c.format ? c.format(v) : FMT.format(Math.round(v * 100) / 100);
        } else if (t != null) v = t;
        if (ci === 0 && v == null) v = props.totalsLabel || (query ? "Total (filtered)" : "Total");
        return v;
      });
    }
    var rowKey = props.rowKey || "id";
    var seen = React.useRef(null);
    var tbodyRef = React.useRef(null), posRef = React.useRef({}), prevShownRef = React.useRef(null), prevPageRef = React.useRef(null), tick = React.useState(0);
    var motionOn = !reducedMotion() && shown.length <= 150 && props.animateRows !== false;
    var leavers = [];
    if (motionOn && prevShownRef.current && prevPageRef.current === page && !props.loading) {
      var nowKeys = {}; shown.forEach(function (r) { nowKeys[r[rowKey]] = 1; });
      prevShownRef.current.forEach(function (r, i) { if (!nowKeys[r[rowKey]]) leavers.push({ row: r, index: i }); });
      if (leavers.length > 20) leavers = [];
    }
    React.useLayoutEffect(function () {
      var tb = tbodyRef.current;
      prevShownRef.current = shown; prevPageRef.current = page;
      if (!tb) return;
      var trs = tb.querySelectorAll("tr[data-key]"), next = {};
      for (var i = 0; i < trs.length; i++) next[trs[i].getAttribute("data-key")] = trs[i].offsetTop;
      if (motionOn) {
        for (var j = 0; j < trs.length; j++) {
          var el = trs[j], k2 = el.getAttribute("data-key"), old = posRef.current[k2];
          if (old != null && old !== next[k2]) {
            var d = old - next[k2];
            el.style.transition = "none"; el.style.transform = "translateY(" + d + "px)";
            el.getBoundingClientRect();
            el.style.transition = "transform 240ms cubic-bezier(0.2, 0, 0, 1)"; el.style.transform = "";
          }
        }
      }
      posRef.current = next;
      if (leavers.length) { var t = setTimeout(function () { tick[1](function (x) { return x + 1; }); }, 200); return function () { clearTimeout(t); }; }
    });
    var reveal = useReveal(props.loading);
    var isNew = function () { return false; };
    if (seen.current) { var prev = seen.current; isNew = function (k) { return !prev[k]; }; }
    React.useEffect(function () { var m = {}; (props.rows || []).forEach(function (r) { m[r[rowKey]] = true; }); seen.current = m; });
    var body;
    if (props.loading) {
      body = [0, 1, 2, 3].map(function (i) {
        return h("tr", { key: "s" + i }, selectable ? h("td", { key: "sel" }) : null, cols.map(function (c) { return h("td", { key: c.key }, h(Skeleton, { width: c.align === "right" ? "50%" : "80%" })); }));
      });
    } else if (!shown.length) {
      var e = props.empty || {};
      body = h("tr", null, h("td", { colSpan: cols.length + (selectable ? 1 : 0) + (props.rowActions ? 1 : 0), className: "bb-td-empty" },
        query
          ? h(EmptyState, { compact: true, icon: "search", title: "Nothing matches “" + q[0].trim() + "”", action: h(Button, { variant: "secondary", size: "sm", onClick: function () { q[1](""); } }, "Clear search") })
          : h(EmptyState, { compact: !!e.compact, icon: e.icon || "box", title: e.title || "Nothing here yet", action: e.action }, e.body)));
    } else {
      var items = shown.map(function (r) { return { r: r }; });
      if (leavers.length) leavers.forEach(function (l) { items.splice(Math.min(l.index, items.length), 0, { r: l.row, ghost: true }); });
      body = items.map(function (item) {
        var r = item.r, ghost = item.ghost;
        var k = r[rowKey];
        var clickable = !!props.onRowClick && !ghost;
        return h("tr", {
          key: ghost ? "ghost-" + k : k, "data-key": ghost ? undefined : String(k), "aria-hidden": ghost || undefined,
          className: cx(ghost && "bb-row-leave", clickable && "bb-tr-click", (props.selectedKey === k || (selectable && selKeys.indexOf(k) >= 0)) && "bb-tr-selected", isNew(k) && "bb-row-new", props.isLocked && props.isLocked(r) && "bb-row-locked", props.highlightKeys && props.highlightKeys.indexOf(k) >= 0 && "bb-row-since"),
          onClick: clickable ? function () { props.onRowClick(r); } : undefined,
          tabIndex: clickable ? 0 : undefined,
          onKeyDown: clickable ? function (ev) { if (ev.key === "Enter") props.onRowClick(r); } : undefined,
          "aria-selected": props.selectedKey === k ? true : undefined
        }, selectable ? selCell("td", selKeys.indexOf(k) >= 0, function () { toggleKey(k); }, "Select " + k) : null, cols.map(function (c) {
          var tone = c.flag ? c.flag(r[c.key], r) : null;
          var lockedWhy = props.isLocked ? props.isLocked(r) : false;
          var content = !lockedWhy && c.edit && c.edit.onSave && (!c.edit.when || c.edit.when(r)) ? h(EditCell, { column: c, row: r, rowKey: rowKey }) : cellValue(c, r);
          if (lockedWhy && c === cols[0]) content = h("span", { className: "bb-lockcell" }, content, h("span", { className: "bb-lockcell-icon", title: typeof lockedWhy === "string" ? lockedWhy : "Locked", "aria-label": typeof lockedWhy === "string" ? "Locked: " + lockedWhy : "Locked" }, h(Icon, { name: "lock", size: 14 })));
          if (tone) content = h("span", { className: cx("bb-flag", "bb-flag-" + (tone.tone || tone)) }, content, tone.label ? h("span", { className: "bb-flag-label" }, tone.label) : null);
          return h("td", { key: c.key, className: cx(c.align === "right" && "bb-num", c.align === "center" && "bb-center", c.wrap && "bb-wrap", c.edit && "bb-td-edit") }, content);
        }), props.rowActions ? h("td", { className: "bb-td-actions", onClick: function (e) { e.stopPropagation(); } }, (function () { var items = props.rowActions(r) || []; return items.length ? h(MenuButton, { items: items, label: "Actions for " + k }) : null; })()) : null);
      });
    }
    var scrollRef = React.useRef(null);
    var scrolled = useScrolled(scrollRef);
    var xs = React.useState(false);
    var xm = React.useState(null);
    React.useEffect(function () {
      var el = scrollRef.current; if (!el) return;
      function on() {
        xs[1](el.scrollLeft > 2);
        var more = el.scrollWidth - el.clientWidth - el.scrollLeft > 2;
        var next = more ? { top: el.offsetTop, height: el.clientHeight } : null;
        xm[1](function (prev) { return (!prev && !next) || (prev && next && prev.top === next.top && prev.height === next.height) ? prev : next; });
      }
      on();
      el.addEventListener("scroll", on, { passive: true });
      var ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(on) : null;
      if (ro) { ro.observe(el); if (el.firstChild) ro.observe(el.firstChild); }
      return function () { el.removeEventListener("scroll", on); if (ro) ro.disconnect(); };
    }, []);
    var picker = props.columnPicker !== undefined ? props.columnPicker : allCols.some(function (c) { return c.hidden; });
    var canFull = props.fullscreen !== false && (props.fullscreen === true || allCols.length > 3);
    var hasToolbar = props.caption || props.searchable || props.toolbar || picker || canFull;
    return h("div", { className: cx("bb-tablewrap", full[0] && "bb-fullscreen", props.className), role: full[0] ? "dialog" : undefined, "aria-modal": full[0] || undefined, "aria-label": full[0] && typeof props.caption === "string" ? props.caption : undefined },
      hasToolbar ? h("div", { className: "bb-table-toolbar" },
        props.caption ? h("div", { className: "bb-table-caption" }, props.caption) : h("span", null),
        h("div", { className: "bb-table-tools" },
          props.toolbar,
          picker ? h(ColumnPicker, { columns: allCols, visible: visible.length ? cols.map(function (c) { return c.key; }) : defaultVis, onChange: setVisible, onReset: function () { setVisible(defaultVis); } }) : null,
          canFull ? h(FullscreenButton, { on: full[0], set: full[1] }) : null,
          props.searchable ? h("div", { className: "bb-inputwrap bb-size-sm bb-table-search" },
            h(Icon, { name: "search", size: 16, className: "bb-input-icon" }),
            h("input", {
              className: "bb-input", type: "search", value: q[0], "aria-label": "Search table",
              placeholder: typeof props.searchable === "string" ? props.searchable : "Search",
              onChange: function (ev) { q[1](ev.target.value); pg[1](0); }
            })) : null)) : null,
      xm[0] ? h("div", { className: "bb-xmore", "aria-hidden": true, style: { top: xm[0].top, height: xm[0].height } }) : null,
      h("div", { className: cx("bb-tablescroll", scrolled && "bb-scrolled", xs[0] && "bb-xscrolled"), ref: scrollRef, style: props.maxHeight && !full[0] ? { maxHeight: props.maxHeight, overflowY: "auto" } : undefined },
        h("table", { className: cx("bb-table", "bb-density-" + (props.density || "md"), props.stickyFirst !== false && "bb-sticky-first", selectable && "bb-has-sel") },
          h("thead", null, h("tr", null, selectable ? selCell("th", allOn || someOn, toggleAll, allOn ? "Clear selection on this page" : "Select all on this page", someOn) : null, cols.map(function (c) {
            var active = sort && sort.key === c.key;
            var inner = c.sortable
              ? h("button", { type: "button", className: "bb-th-sort", onClick: function () { setSort(c.key); } }, c.label,
                  h(Icon, { name: active && sort.dir === "desc" ? "arrow-down" : "arrow-up", size: 14, className: cx("bb-sort-icon", active && "bb-sort-on") }))
              : c.label;
            if (c.help) inner = h("span", { className: "bb-th-inner" }, inner, h(InfoTip, { label: typeof c.label === "string" ? c.label : c.key, align: c.align === "right" ? "right" : undefined }, c.help));
            return h("th", {
              key: c.key, scope: "col", style: c.width ? { width: c.width } : undefined,
              className: cx(c.align === "right" && "bb-num", c.align === "center" && "bb-center"),
              "aria-sort": active ? (sort.dir === "asc" ? "ascending" : "descending") : undefined
            }, inner);
          }), props.rowActions ? h("th", { className: "bb-td-actions", scope: "col" }, h("span", { className: "bb-sr-only" }, "Actions")) : null)),
          h("tbody", { ref: tbodyRef, className: reveal ? "bb-reveal" : undefined }, body),
          totalsRow ? h("tfoot", null, h("tr", null, selectable ? h("td", { className: "bb-td-sel" }) : null, totalsRow.map(function (v, i) {
            var c = cols[i];
            return h(i === 0 ? "th" : "td", { key: c.key, scope: i === 0 ? "row" : undefined, className: cx(c.align === "right" && "bb-num", c.align === "center" && "bb-center") }, v);
          }), props.rowActions ? h("td", { className: "bb-td-actions" }) : null)) : null
        )
      ),
      size && total > size ? h("div", { className: "bb-pager" },
        h("span", { className: "bb-pager-text", "aria-live": "polite" }, (page * size + 1) + "–" + Math.min(total, page * size + size) + " of " + FMT.format(total)),
        h(IconButton, { icon: "chevron-left", label: "Previous page", size: "sm", variant: "outline", disabled: page === 0, onClick: function () { pg[1](page - 1); } }),
        h(IconButton, { icon: "chevron-right", label: "Next page", size: "sm", variant: "outline", disabled: page >= pages - 1, onClick: function () { pg[1](page + 1); } })) : null
    );
  }

  /* ---------- Status & surfaces ---------- */
  function StatusPill(props) {
    var tone = props.tone || "neutral";
    return h("span", { className: cx("bb-pill", "bb-tone-" + tone, props.className) },
      props.dot === false ? null : h("span", { className: "bb-pill-dot", "aria-hidden": true }), props.children);
  }

  function Badge(props) {
    return h("span", { className: cx("bb-badge", props.tone && "bb-badge-" + props.tone, props.className) }, props.children);
  }

  function Tag(props) {
    var inner = [h("span", { key: "l" }, props.children)];
    if (props.onRemove) {
      inner.push(h("button", { key: "x", type: "button", className: "bb-tag-x", "aria-label": "Remove " + (typeof props.children === "string" ? props.children : ""), onClick: function (e) { e.stopPropagation(); props.onRemove(); } }, h(Icon, { name: "x", size: 14 })));
    }
    if (props.onClick) {
      return h("button", { type: "button", className: cx("bb-tag", "bb-tag-btn", props.active && "bb-tag-on"), "aria-pressed": !!props.active, onClick: props.onClick }, inner);
    }
    return h("span", { className: cx("bb-tag", props.active && "bb-tag-on") }, inner);
  }

  function Card(props) {
    return h("section", { className: cx("bb-card", props.flush && "bb-card-flush", props.className) },
      (props.title || props.actions) ? h("header", { className: "bb-card-head" },
        h("div", null,
          props.eyebrow ? h("p", { className: "bb-eyebrow" }, props.eyebrow) : null,
          props.title ? h("h3", { className: "bb-card-title" }, props.title) : null,
          props.description ? h("p", { className: "bb-card-desc" }, props.description) : null),
        props.actions ? h("div", { className: "bb-card-actions" }, props.actions) : null) : null,
      h("div", { className: "bb-card-body" }, props.children),
      props.footer ? h("footer", { className: "bb-card-foot" }, props.footer) : null
    );
  }

  function StatTile(props) {
    var reveal = useReveal(props.loading);
    var det = useChartDetail(props.loading ? null : props.detail, props.label);
    var trend = props.trend;
    var trendTone = props.trendTone || (trend === "up" ? "success" : trend === "down" ? "danger" : "neutral");
    return h("div", { className: cx("bb-stat", props.className) },
      h("p", { className: "bb-stat-label" }, props.icon ? h(Icon, { name: props.icon, size: 16 }) : null, props.label, props.help ? h(InfoTip, { label: props.label }, props.help) : null, det[0] ? h("span", { className: "bb-stat-tools" }, det[0]) : null),
      props.loading ? h(Skeleton, { width: "60%", height: 32 })
        : h("p", { className: cx("bb-stat-value", reveal && "bb-reveal") }, h(AnimatedValue, { value: props.value }), props.unit ? h("span", { className: "bb-stat-unit" }, props.unit) : null),
      (props.delta || props.hint) ? h("p", { className: "bb-stat-foot" },
        props.delta ? h("span", { className: cx("bb-stat-delta", "bb-tone-text-" + trendTone) },
          trend ? h(Icon, { name: trend === "down" ? "arrow-down" : "arrow-up", size: 14 }) : null, props.delta) : null,
        props.hint ? h("span", { className: "bb-stat-hint" }, props.hint) : null) : null,
      props.spark && props.spark.length > 1 && !props.loading ? h(Sparkline, { data: props.spark, className: "bb-stat-spark" }) : null,
      det[1]
    );
  }

  /* ---------- Navigation ---------- */
  function Tabs(props) {
    var React = R();
    var tabs = (props.tabs || []).map(norm);
    var st = React.useState(props.defaultValue || (tabs[0] && tabs[0].value));
    var active = props.value !== undefined ? props.value : st[0];
    var listRef = React.useRef(null);
    var ind = React.useState({ left: 0, width: 0 });
    React.useLayoutEffect(function () {
      var list = listRef.current; if (!list) return;
      var el = list.querySelector('[aria-selected="true"]');
      if (el) ind[1]({ left: el.offsetLeft, width: el.offsetWidth });
    }, [active, tabs.length]);
    function pick(v) { st[1](v); if (props.onChange) props.onChange(v); }
    function onKey(e) {
      var i = tabs.findIndex(function (t) { return t.value === active; });
      if (e.key === "ArrowRight") { pick(tabs[(i + 1) % tabs.length].value); e.preventDefault(); }
      if (e.key === "ArrowLeft") { pick(tabs[(i - 1 + tabs.length) % tabs.length].value); e.preventDefault(); }
    }
    var content = typeof props.children === "function" ? props.children(active) : props.children;
    return h("div", { className: cx("bb-tabs", props.className) },
      h("div", { className: "bb-tablist", role: "tablist", ref: listRef, onKeyDown: onKey },
        tabs.map(function (t) {
          var on = t.value === active;
          return h("button", { key: t.value, type: "button", role: "tab", "aria-selected": on, tabIndex: on ? 0 : -1, className: "bb-tab", onClick: function () { pick(t.value); } },
            t.label, t.count != null ? h(Badge, null, t.count) : null);
        }),
        h("span", { className: "bb-tab-ind", "aria-hidden": true, style: { transform: "translateX(" + ind[0].left + "px)", width: ind[0].width } })
      ),
      content != null ? h("div", { className: "bb-tabpanel", role: "tabpanel", key: active }, content) : null
    );
  }

  /* Back link and breadcrumbs. Back uses the browser history when the person came from
     inside the app (so filters and scroll come back); otherwise it goes to href. */
  function cameFromApp() {
    try {
      var st = window.history.state;
      if (st && typeof st.idx === "number") return st.idx > 0;
      return !!document.referrer && document.referrer.indexOf(window.location.origin) === 0 && window.history.length > 1;
    } catch (e) { return false; }
  }
  function goBack(b, e) {
    if (b.onClick) { if (e) e.preventDefault(); b.onClick(); return; }
    if (b.useHistory !== false && cameFromApp()) { if (e) e.preventDefault(); window.history.back(); }
  }
  function BackLink(props) {
    var b = props.back || props;
    return h("a", { href: b.href || "#", className: cx("bb-back", props.className), onClick: function (e) { if (!b.href && !b.onClick && !cameFromApp()) e.preventDefault(); goBack(b, e); } },
      h(Icon, { name: "arrow-left", size: 16 }), h("span", null, b.label || "Back"));
  }
  function Breadcrumbs(props) {
    var items = props.items || [];
    var parent = null; for (var i = items.length - 2; i >= 0; i--) { if (items[i].href || items[i].onClick) { parent = items[i]; break; } }
    return h("nav", { className: cx("bb-crumbs", props.className), "aria-label": "Breadcrumb" },
      parent ? h("a", { href: parent.href || "#", className: "bb-crumbs-up", "aria-label": "Back to " + parent.label, onClick: function (e) { goBack(parent, e); } }, h(Icon, { name: "arrow-left", size: 16 })) : null,
      h("ol", null, items.map(function (it, i) {
        var last = i === items.length - 1;
        return h("li", { key: i }, last ? h("span", { "aria-current": "page" }, it.label)
          : h("a", { href: it.href || "#", onClick: function (e) { if (it.onClick) { e.preventDefault(); it.onClick(); } } }, it.label),
          last ? null : h("span", { className: "bb-crumbs-sep", "aria-hidden": true }, "/"));
      })));
  }
  function headNav(props) {
    if (props.breadcrumbs && props.breadcrumbs.length) return h(Breadcrumbs, { items: props.breadcrumbs });
    if (props.back) return h(BackLink, { back: props.back });
    return null;
  }

  /* "More actions": tools for the whole page (Export, Import, Print, Archive). Danger items go last, after a line. */
  /* Menu rows shared by MenuButton (⋯ on rows and cards) and MoreActions (page and record headers).
     Danger items always go last, after a line, so nobody hits them by accident. */
  function menuRows(items, close) {
    items = (items || []).filter(Boolean);
    var safe = items.filter(function (it) { return it.tone !== "danger"; }), danger = items.filter(function (it) { return it.tone === "danger"; });
    function row(it, i) {
      return h(it.href ? "a" : "button", { key: i, type: it.href ? undefined : "button", href: it.href, role: "menuitem", disabled: it.disabled, title: it.disabled ? it.disabledReason : undefined,
          className: cx("bb-menu-item", it.tone === "danger" && "bb-menu-danger"), onClick: function () { close(); if (it.onClick) it.onClick(); } },
        it.icon ? h("span", { className: "bb-menu-check" }, h(Icon, { name: it.icon, size: 16 })) : null, it.label);
    }
    return safe.map(row).concat(safe.length && danger.length ? [h("div", { key: "sep", className: "bb-menu-sep", role: "separator" })] : [], danger.map(function (it, i) { return row(it, "d" + i); }));
  }
  /* "More actions": tools for the whole page (Export, Import, Print, Archive). */
  function MoreActions(props) {
    var React = R();
    var open = React.useState(false), ref = usePopover(open);
    if (!(props.items || []).filter(Boolean).length) return null;
    return h("div", { className: "bb-chipwrap bb-moreactions", ref: ref },
      h(Button, { size: props.size || "md", variant: "secondary", iconRight: "chevron-down", "aria-haspopup": "menu", "aria-expanded": open[0], onClick: function () { open[1](!open[0]); } }, props.label || "More actions"),
      open[0] ? h("div", { className: "bb-menu bb-menu-right", role: "menu" }, menuRows(props.items, function () { open[1](false); })) : null);
  }
  function headActions(props) {
    var sec = (props.secondaryActions || []).slice(0, 2);
    if (!props.actions && !sec.length && !(props.moreActions && props.moreActions.length)) return null;
    return h("div", { className: "bb-pagehead-actions" },
      sec.map(function (a, i) { return h(Button, { key: i, variant: "secondary", icon: a.icon, href: a.href, onClick: a.onClick, disabled: a.disabled, disabledReason: a.disabledReason }, a.label); }),
      props.moreActions && props.moreActions.length ? h(MoreActions, { items: props.moreActions, label: props.moreLabel }) : null,
      props.actions);
  }
  function PageHeader(props) {
    var scrolled = useScrolled(null);
    return h("header", { className: cx("bb-pagehead", props.sticky && "bb-pagehead-sticky", props.sticky && scrolled && "bb-scrolled", props.className) },
      h("div", { className: "bb-pagehead-text" },
        headNav(props),
        props.eyebrow ? h("p", { className: "bb-eyebrow" }, props.eyebrow) : null,
        props.help ? h("div", { className: "bb-pagehead-titlerow" }, h("h1", { className: "bb-pagehead-title" }, props.title), h(PageHelp, props.help)) : h("h1", { className: "bb-pagehead-title" }, props.title),
        props.description ? h("p", { className: "bb-pagehead-desc" }, props.description) : null),
      headActions(props)
    );
  }

  /* Display settings: kept per person, on this device */
  var DISPLAY_DEFAULT = { text: "normal", density: "roomy", theme: "light" };
  function getDisplay() { return Object.assign({}, DISPLAY_DEFAULT, readStore("bb-display", {})); }
  var mqDark = null, mqListener = null;
  function applyDisplay(d) {
    if (typeof document === "undefined") return;
    var root = document.documentElement;
    root.classList.toggle("bb-text-lg", d.text === "large");
    root.classList.toggle("bb-density-compact", d.density === "compact");
    if (!mqDark && window.matchMedia) mqDark = window.matchMedia("(prefers-color-scheme: dark)");
    if (mqDark && mqListener) { mqDark.removeEventListener("change", mqListener); mqListener = null; }
    if (d.theme === "device" && mqDark) {
      mqListener = function () { root.setAttribute("data-theme", mqDark.matches ? "dark" : "light"); };
      mqDark.addEventListener("change", mqListener); mqListener();
    } else root.setAttribute("data-theme", d.theme === "dark" ? "dark" : "light");
  }
  function useDisplaySettings() {
    var React = R();
    var st = React.useState(getDisplay);
    function set(patch) { var n = Object.assign({}, st[0], patch); st[1](n); writeStore("bb-display", n); applyDisplay(n); }
    return [st[0], set];
  }
  function DisplaySettings(props) {
    var d = props.value, set = props.onChange;
    return h("div", { className: "bb-display" },
      h("p", { className: "bb-display-title" }, "Display"),
      h("div", { className: "bb-display-row" }, h("span", null, "Text size"),
        h(SegmentedControl, { label: "Text size", value: d.text, onChange: function (v) { set({ text: v }); }, options: [{ value: "normal", label: "Normal" }, { value: "large", label: "Large" }] })),
      h("div", { className: "bb-display-row" }, h("span", null, "Table spacing"),
        h(SegmentedControl, { label: "Table spacing", value: d.density, onChange: function (v) { set({ density: v }); }, options: [{ value: "roomy", label: "Roomy" }, { value: "compact", label: "Compact" }] })),
      h("div", { className: "bb-display-row" }, h("span", null, "Theme"),
        h(SegmentedControl, { label: "Theme", value: d.theme, onChange: function (v) { set({ theme: v }); }, options: [{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }, { value: "device", label: "Device" }] })),
      h("p", { className: "bb-hint bb-display-note" }, "Saved on this device."));
  }
  function UserMenu(props) {
    var React = R();
    var open = React.useState(false), ref = usePopover(open);
    var disp = useDisplaySettings();
    var name = String(props.user || "");
    return h("div", { className: "bb-usermenu", ref: ref },
      open[0] ? h("div", { className: "bb-menu bb-usermenu-pop", role: "dialog", "aria-label": "Your settings" },
        h("div", { className: "bb-usermenu-who" }, h("strong", null, name), props.userDetail ? h("span", null, props.userDetail) : null),
        props.displaySettings !== false ? h(DisplaySettings, { value: disp[0], onChange: disp[1] }) : null,
        (props.items || []).length ? h("div", { className: "bb-usermenu-items" }, props.items.map(function (it, i) {
          return h("button", { key: i, type: "button", role: "menuitem", className: cx("bb-menu-item", it.tone === "danger" && "bb-menu-danger"), onClick: function () { open[1](false); if (it.onClick) it.onClick(); } },
            it.icon ? h("span", { className: "bb-menu-check" }, h(Icon, { name: it.icon, size: 16 })) : null, it.label);
        })) : null) : null,
      h("button", { type: "button", className: "bb-sidebar-foot bb-usermenu-btn", "aria-haspopup": "dialog", "aria-expanded": open[0], onClick: function () { open[1](!open[0]); } },
        h("span", { className: "bb-avatar", "aria-hidden": true }, name.split(" ").map(function (p) { return p[0]; }).join("").slice(0, 2)),
        h("span", { className: "bb-usermenu-name" }, name),
        h(Icon, { name: "settings", size: 16, className: "bb-usermenu-icon" })));
  }
  function CreateButton(props) {
    var React = R();
    var open = React.useState(false), ref = usePopover(open);
    var items = props.items || [];
    if (!items.length) return null;
    if (items.length === 1) { var it0 = items[0]; return h(Button, { className: "bb-navcreate", icon: "plus", fullWidth: true, onClick: it0.onClick, href: it0.href }, it0.label); }
    return h("div", { className: "bb-chipwrap bb-navcreate-wrap", ref: ref },
      h(Button, { className: "bb-navcreate", icon: "plus", fullWidth: true, "aria-haspopup": "menu", "aria-expanded": open[0], onClick: function () { open[1](!open[0]); } }, props.label || "New"),
      open[0] ? h("div", { className: "bb-menu bb-navcreate-menu", role: "menu" }, items.map(function (it, i) {
        return h(it.href ? "a" : "button", { key: i, type: it.href ? undefined : "button", href: it.href, role: "menuitem", className: "bb-menu-item bb-create-item", onClick: function () { open[1](false); if (it.onClick) it.onClick(); } },
          h("span", { className: "bb-cmd-icon" }, h(Icon, { name: it.icon || "plus", size: 16 })),
          h("span", { className: "bb-cmd-text" }, h("span", { className: "bb-cmd-label" }, it.label), it.hint ? h("span", { className: "bb-cmd-sub" }, it.hint) : null));
      })) : null);
  }

  function AppShell(props) {
    var React = R();
    var open = React.useState(false);
    var cmd = React.useState(false);
    /* 2.0: the command bar is on in every app. With no search given, it finds the app's own pages; search: false turns it off. */
    var search = props.search === false ? null : (props.search || { pages: (props.nav || []).filter(function (n) { return n.label && !n.section; }).map(function (n) { return { label: n.label, icon: n.icon, group: "Pages", href: n.href, onSelect: n.onClick ? function () { n.onClick(); } : undefined }; }) });
    React.useEffect(function () { if (props.displaySettings !== false) applyDisplay(getDisplay()); }, []);
    var hid = React.useState(function () { return props.navHidden != null ? props.navHidden : !!readStore("bb-nav-hidden", false); });
    function setHidden(v) { hid[1](v); writeStore("bb-nav-hidden", v); if (props.onNavHiddenChange) props.onNavHiddenChange(v); }
    React.useEffect(function () {
      function onKey(e) {
        if (e.key === "\\" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); setHidden(!hid[0]); }
        if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey) && search) { e.preventDefault(); cmd[1](true); }
      }
      document.addEventListener("keydown", onKey);
      return function () { document.removeEventListener("keydown", onKey); };
    }, [hid[0]]);
    var scrolled = useScrolled(null);
    /* A new page fades in: the content is keyed by the page that is open */
    var pageKey = ((props.nav || []).filter(function (n) { return n.active; })[0] || {}).label || "page";
    /* Pages that have scrolled get a shadow under the pinned filter bar */
    React.useEffect(function () {
      function on() { document.documentElement.classList.toggle("bb-page-scrolled", (window.scrollY || document.documentElement.scrollTop || 0) > 8); }
      on(); window.addEventListener("scroll", on, { passive: true });
      return function () { window.removeEventListener("scroll", on); };
    }, []);
    var nav = props.nav || [];
    var groups = [], cur = null;
    nav.forEach(function (n) {
      if (!cur || (n.section && n.section !== cur.section)) { cur = { section: n.section, items: [] }; groups.push(cur); }
      cur.items.push(n);
    });
    return h("div", { className: cx("bb-shell", open[0] && "bb-shell-open", hid[0] && "bb-shell-navhidden", props.className) },
      h("aside", { className: "bb-sidebar", "aria-hidden": hid[0] || undefined },
        h("div", { className: "bb-brand-row" },
          h("div", { className: "bb-brand" },
            h("span", { className: "bb-brand-house" }, "Butcher Ben"),
            h("span", { className: "bb-brand-app" }, props.appName)),
          h(IconButton, { icon: "sidebar", label: "Hide menu (Ctrl + \\)", size: "sm", variant: "ghost", className: "bb-navhide", onClick: function () { setHidden(true); } })),
        props.create ? h(CreateButton, { items: props.create, label: props.createLabel }) : null,
        search ? h("button", { type: "button", className: "bb-navsearch", onClick: function () { cmd[1](true); } }, h(Icon, { name: "search", size: 16 }), h("span", null, "Search"), h("kbd", { className: "bb-kbd" }, "Ctrl K")) : null,
        h("nav", { className: "bb-nav", "aria-label": props.appName ? props.appName + " navigation" : "Main" },
          groups.map(function (g, gi) {
            return h("div", { key: gi, className: "bb-nav-group" },
              g.section ? h("p", { className: "bb-nav-section" }, g.section) : null,
              g.items.map(function (n) {
                function item(x, sub) {
                  var tag = x.href ? "a" : "button";
                  return h(tag, {
                    key: x.label, href: x.href, type: x.href ? undefined : "button",
                    className: cx("bb-nav-item", sub && "bb-nav-subitem", x.active && "bb-nav-on"), "aria-current": x.active ? "page" : undefined,
                    onClick: function (e) { open[1](false); if (x.onClick) x.onClick(e); }
                  }, !sub && x.icon ? h(Icon, { name: x.icon, size: 18 }) : null, h("span", null, x.label),
                    x.count != null ? h("span", { className: "bb-nav-count" }, x.count) : null);
                }
                var kids = n.children || [];
                var showKids = kids.length && (n.active || n.expanded || kids.some(function (k) { return k.active; }));
                return h(R().Fragment, { key: n.label }, item(Object.assign({}, n, { active: n.active && !kids.some(function (k) { return k.active; }) }), false),
                  showKids ? h("div", { className: "bb-nav-sub" }, kids.map(function (k) { return item(k, true); })) : null);
              }));
          })),
        props.user ? h(UserMenu, { user: props.user, userDetail: props.userDetail, items: props.userMenu, displaySettings: props.displaySettings }) : null
      ),
      h("div", { className: cx("bb-topbar", scrolled && "bb-scrolled") },
        h(IconButton, { icon: "menu", label: "Open menu", variant: "ghost", className: "bb-topbar-menu", onClick: function () { open[1](!open[0]); } }),
        h("span", { className: "bb-topbar-app" }, props.appName)),
      h("div", { className: "bb-scrim-nav", onClick: function () { open[1](false); } }),
      h(LoadingBar, { active: !!props.loading }),
      search ? h(CommandSearch, Object.assign({}, search, { open: cmd[0], onClose: function () { cmd[1](false); } })) : null,
      hid[0] ? h(Button, { size: "sm", variant: "secondary", icon: "sidebar", className: "bb-navshow", onClick: function () { setHidden(false); }, title: "Show menu (Ctrl + \\)" }, "Menu") : null,
      h("main", { className: "bb-main" }, h("div", { key: pageKey, className: "bb-main-inner bb-enter" }, props.children))
    );
  }

  /* ---------- Feedback ---------- */
  /* ---------- FilterSet: "Add filter", then multi-select chips ---------- */
  function optList(o) { return (o || []).map(function (x) { return typeof x === "string" || typeof x === "number" ? { value: x, label: String(x) } : x; }); }
  /* Date filters on lists: relative choices, so a saved view stays current ("Next 7 days" moves every day).
     Days count from today: "Last 7 days" is today and the 6 days before; "Next 7 days" is today and the 6 after. */
  var DATE_CHOICES = {
    overdue: ["Before today", function (n) { return n < 0; }], today: ["Today", function (n) { return n === 0; }],
    tomorrow: ["Tomorrow", function (n) { return n === 1; }], next7: ["Next 7 days", function (n) { return n >= 0 && n <= 6; }],
    next30: ["Next 30 days", function (n) { return n >= 0 && n <= 29; }], yesterday: ["Yesterday", function (n) { return n === -1; }],
    last7: ["Last 7 days", function (n) { return n <= 0 && n >= -6; }], last30: ["Last 30 days", function (n) { return n <= 0 && n >= -29; }],
    thismonth: ["This month", function (n, d, t) { return d.getMonth() === t.getMonth() && d.getFullYear() === t.getFullYear(); }],
    lastmonth: ["Last month", function (n, d, t) { var m = new Date(t.getFullYear(), t.getMonth() - 1, 1); return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear(); }],
    none: ["No date", null]
  };
  var DATE_SETS = { upcoming: ["overdue", "today", "tomorrow", "next7", "next30", "none"], past: ["today", "yesterday", "last7", "last30", "thismonth", "lastmonth", "none"] };
  function withDateOptions(f) {
    if (!f || f.type !== "date" || f.options) return f;
    return Object.assign({}, f, { icon: f.icon || "calendar", single: f.single !== false, options: (f.choices || DATE_SETS[f.dates || "past"]).map(function (k) { return { value: k, label: DATE_CHOICES[k][0] }; }) });
  }
  function matchDate(cell, choices, now) {
    var d = cell == null || cell === "" ? null : toDate(cell);
    if (d && isNaN(d)) d = null;
    var t = startOfDay(now || new Date());
    return choices.some(function (k) {
      if (k === "none") return !d;
      if (typeof k === "string" && k.indexOf("range:") === 0) {
        if (!d) return false;
        var p = k.split(":"), from = p[1] ? toDate(p[1]) : null, to = p[2] ? toDate(p[2]) : null, day = startOfDay(d);
        return (!from || day >= from) && (!to || day <= to);
      }
      var c = DATE_CHOICES[k]; if (!c || !d) return false;
      return c[1](dayDiff(t, d), d, t);
    });
  }
  function matchFilters(rows, value, filters) {
    var defs = {}; (filters || []).forEach(function (f) { defs[f.key] = f; });
    return (rows || []).filter(function (r) {
      return (value || []).every(function (v) {
        if (!v.values || !v.values.length) return true;
        var f = defs[v.key] || {}, cell = f.get ? f.get(r) : r[f.field || v.key];
        if (f.type === "date") return matchDate(cell, v.values);
        if (Array.isArray(cell)) return cell.some(function (c) { return v.values.indexOf(c) >= 0; });
        return v.values.indexOf(cell) >= 0;
      });
    });
  }
  function shortDay(iso) { var d = toDate(iso); return d.getDate() + " " + ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]; }
  function rangeLabel(v) {
    var p = v.split(":");
    if (p[1] && p[2]) return p[1] === p[2] ? shortDay(p[1]) : shortDay(p[1]) + " – " + shortDay(p[2]);
    return p[1] ? "From " + shortDay(p[1]) : p[2] ? "Up to " + shortDay(p[2]) : "Custom range";
  }
  function filterSummary(f, vals) {
    var opts = optList(f.options);
    if (!vals || !vals.length) return "Any";
    var labels = vals.map(function (v) { if (typeof v === "string" && v.indexOf("range:") === 0) return rangeLabel(v); var o = opts.find(function (x) { return x.value === v; }); return o ? o.label : String(v); });
    if (labels.length === opts.length && opts.length > 1) return "All";
    return labels.length <= 2 ? labels.join(", ") : labels[0] + " +" + (labels.length - 1);
  }
  function FilterValues(props) {
    var React = R();
    var f = props.filter, vals = props.values || [], opts = optList(f.options);
    var q = React.useState(""), custom = React.useState(false);
    var rangeVal = vals.find(function (v) { return typeof v === "string" && v.indexOf("range:") === 0; });
    var shown = opts.filter(function (o) { return !q[0] || o.label.toLowerCase().indexOf(q[0].toLowerCase()) >= 0; });
    function toggle(v) { custom[1](false); if (f.single) { props.onChange(vals.indexOf(v) >= 0 ? [] : [v]); return; } props.onChange(vals.indexOf(v) >= 0 ? vals.filter(function (x) { return x !== v; }) : opts.map(function (o) { return o.value; }).filter(function (x) { return x === v || vals.indexOf(x) >= 0; })); }
    return h("div", { className: "bb-menu bb-fvals", role: "dialog", "aria-label": f.label },
      h("div", { className: "bb-fvals-head" },
        h("span", { className: "bb-fvals-title" }, f.label),
        f.single ? null : h("span", { className: "bb-fvals-quick" },
          h("button", { type: "button", className: "bb-linkbtn", onClick: function () { props.onChange(shown.map(function (o) { return o.value; }).concat(vals.filter(function (v) { return !shown.some(function (o) { return o.value === v; }); }))); } }, q[0] ? "Select these" : "Select all"),
          h("button", { type: "button", className: "bb-linkbtn", disabled: !vals.length, onClick: function () { props.onChange([]); } }, "Clear"))),
      opts.length > 7 ? h("div", { className: "bb-fvals-search" }, h(Input, { size: "sm", icon: "search", placeholder: "Search " + f.label.toLowerCase(), value: q[0], autoFocus: true, "aria-label": "Search " + f.label, onChange: function (e) { q[1](e.target.value); } })) : null,
      h("ul", { className: "bb-fvals-list" },
        shown.length ? shown.map(function (o) {
          var on = vals.indexOf(o.value) >= 0;
          return h("li", { key: String(o.value) },
            h("label", { className: cx("bb-fvals-opt", on && "bb-on") },
              h("input", { type: f.single ? "radio" : "checkbox", name: f.single ? "bb-fv-" + f.key : undefined, className: "bb-fvals-box", checked: on, onChange: function () { toggle(o.value); }, onClick: f.single && on ? function () { toggle(o.value); } : undefined }),
              h("span", { className: "bb-fvals-tick", "aria-hidden": true }, on ? h(Icon, { name: "check", size: 14 }) : null),
              h("span", { className: "bb-fvals-label" }, o.label),
              o.count != null ? h("span", { className: "bb-fvals-count" }, fmtNum(o.count)) : null));
        }) : h("li", { className: "bb-fieldpick-none" }, "Nothing matches “" + q[0] + "”"),
        f.type === "date" && f.custom !== false ? (function () {
          var cur = vals.find(function (v) { return typeof v === "string" && v.indexOf("range:") === 0; });
          var on = !!cur || custom[0];
          return h("li", { key: "custom" },
            h("label", { className: cx("bb-fvals-opt", on && "bb-on") },
              h("input", { type: "radio", name: "bb-fv-" + f.key, className: "bb-fvals-box", checked: on, onChange: function () { custom[1](true); props.onChange([]); } }),
              h("span", { className: "bb-fvals-tick", "aria-hidden": true }, on ? h(Icon, { name: "check", size: 14 }) : null),
              h("span", { className: "bb-fvals-label" }, "Custom range")),
            );
        })() : null),
      f.type === "date" && f.custom !== false && (custom[0] || rangeVal) ? (function () {
        var parts = (rangeVal || "range::").split(":");
        function setRange(a, b) { props.onChange(a || b ? ["range:" + (a || "") + ":" + (b || "")] : []); }
        return h("div", { className: "bb-fvals-range" },
          h(Input, { size: "sm", type: "date", label: "From", value: parts[1], max: parts[2] || undefined, onChange: function (e) { setRange(e.target.value, parts[2]); } }),
          h(Input, { size: "sm", type: "date", label: "To", value: parts[2], min: parts[1] || undefined, onChange: function (e) { setRange(parts[1], e.target.value); } }));
      })() : null,
      h("div", { className: "bb-fvals-foot" },
        h(Button, { size: "sm", variant: "ghost", icon: "trash", onClick: props.onRemove }, "Remove filter"),
        h(Button, { size: "sm", onClick: props.onDone }, "Done")));
  }
  function FilterSet(props) {
    var React = R();
    var filters = (props.filters || []).map(withDateOptions), value = props.value || [];
    var adding = React.useState(false), addRef = usePopover(adding);
    var openKey = React.useState(null);
    var q = React.useState("");
    var defs = {}; filters.forEach(function (f) { defs[f.key] = f; });
    function set(n) { if (props.onChange) props.onChange(n); }
    var available = filters.filter(function (f) { return !value.some(function (v) { return v.key === f.key; }); });
    var shownAvail = available.filter(function (f) { return !q[0] || f.label.toLowerCase().indexOf(q[0].toLowerCase()) >= 0; });
    var active = value.filter(function (v) { return v.values && v.values.length; }).length;
    return h("div", { className: cx("bb-fset", props.className), role: "group", "aria-label": props.label || "Filters" },
      value.map(function (v) {
        var f = defs[v.key]; if (!f) return null;
        return h(FilterSetChip, { key: v.key, filter: f, values: v.values, open: openKey[0] === v.key,
          setOpen: function (o) { openKey[1](o ? v.key : null); },
          onChange: function (vals) { set(value.map(function (x) { return x.key === v.key ? { key: x.key, values: vals } : x; })); },
          onRemove: function () { openKey[1](null); set(value.filter(function (x) { return x.key !== v.key; })); } });
      }),
      available.length ? h("div", { className: "bb-chipwrap", ref: addRef },
        h("button", { type: "button", className: "bb-chip bb-chip-add", "aria-haspopup": "menu", "aria-expanded": adding[0], onClick: function () { q[1](""); adding[1](!adding[0]); } },
          h(Icon, { name: "plus", size: 16 }), props.addLabel || "Add filter"),
        adding[0] ? h("div", { className: "bb-menu bb-fadd", role: "menu" },
          available.length > 7 ? h("div", { className: "bb-fvals-search" }, h(Input, { size: "sm", icon: "search", placeholder: "Search filters", "aria-label": "Search filters", value: q[0], onChange: function (e) { q[1](e.target.value); } })) : null,
          shownAvail.length ? shownAvail.map(function (f) {
            return h("button", { key: f.key, type: "button", role: "menuitem", className: "bb-menu-item", onClick: function () {
              adding[1](false); set(value.concat([{ key: f.key, values: [] }])); openKey[1](f.key);
            } }, h("span", { className: "bb-menu-check" }, h(Icon, { name: f.icon || "filter", size: 16 })), f.label);
          }) : h("p", { className: "bb-fieldpick-none" }, "No filters match")) : null) : null,
      value.length ? h("button", { type: "button", className: "bb-linkbtn bb-fset-clear", onClick: function () { openKey[1](null); set([]); } }, "Clear filters") : null,
      props.resultText ? h("span", { className: "bb-fset-result", "aria-live": "polite" }, props.resultText) : null);
  }
  function FilterSetChip(props) {
    var React = R();
    var f = props.filter, vals = props.values || [];
    var st = [props.open, props.setOpen], ref = usePopover(st);
    var set = vals.length > 0;
    return h("div", { className: "bb-chipwrap", ref: ref },
      h("span", { className: cx("bb-chip bb-chip-split", set && "bb-chip-set") },
        h("button", { type: "button", className: "bb-chip-main", "aria-haspopup": "dialog", "aria-expanded": props.open, onClick: function () { props.setOpen(!props.open); } },
          f.icon ? h(Icon, { name: f.icon, size: 16 }) : null,
          h("span", { className: "bb-chip-label" }, f.label + ":"),
          h("span", { className: "bb-btn-label" }, filterSummary(f, vals)),
          h(Icon, { name: "chevron-down", size: 16 })),
        h("button", { type: "button", className: "bb-chip-x", "aria-label": "Remove " + f.label + " filter", onClick: props.onRemove }, h(Icon, { name: "x", size: 14 }))),
      props.open ? h(FilterValues, { filter: f, values: vals, onChange: props.onChange, onRemove: props.onRemove, onDone: function () { props.setOpen(false); } }) : null);
  }

  /* ---------- CommandSearch: Ctrl + K from anywhere ---------- */
  function CommandSearch(props) {
    var React = R();
    var q = React.useState(""), act = React.useState(0), res = React.useState([]), loading = React.useState(false);
    var inputRef = React.useRef(null), listRef = React.useRef(null), seq = React.useRef(0);
    var recent = readStore("bb-recent-search", []);
    React.useEffect(function () { if (props.open) { q[1](""); act[1](0); setTimeout(function () { if (inputRef.current) inputRef.current.focus(); }, 0); } }, [props.open]);
    React.useEffect(function () {
      if (!props.open || !props.onSearch) return;
      var term = q[0].trim(); if (term.length < 2) { res[1]([]); loading[1](false); return; }
      var my = ++seq.current; loading[1](true);
      var t = setTimeout(function () {
        Promise.resolve(props.onSearch(term)).then(function (r) { if (my === seq.current) { res[1](r || []); loading[1](false); } }, function () { if (my === seq.current) { res[1]([]); loading[1](false); } });
      }, 180);
      return function () { clearTimeout(t); };
    }, [q[0], props.open]);
    if (!props.open) return null;
    var term = q[0].trim().toLowerCase();
    var pages = (props.pages || []).filter(function (p) { return !term || p.label.toLowerCase().indexOf(term) >= 0 || (p.keywords || "").toLowerCase().indexOf(term) >= 0; }).map(function (p) { return Object.assign({ group: "Pages" }, p); });
    var items = term ? res[0].concat(pages.slice(0, 6)) : recent.concat(pages.slice(0, 8));
    var groups = []; items.forEach(function (it) { var g = it.group || "Results"; var grp = groups.find(function (x) { return x.name === g; }); if (!grp) { grp = { name: g, items: [] }; groups.push(grp); } grp.items.push(it); });
    var flat = []; groups.forEach(function (g) { g.items.forEach(function (it) { flat.push(it); }); });
    var a = Math.min(act[0], Math.max(0, flat.length - 1));
    function choose(it) {
      if (!it) return;
      if (it.group !== "Pages" && it.group !== "Recent") writeStore("bb-recent-search", [Object.assign({}, it, { group: "Recent", onSelect: undefined })].concat(recent.filter(function (x) { return x.id !== it.id; })).slice(0, 5));
      props.onClose();
      if (it.onSelect) it.onSelect(it); else if (props.onSelect) props.onSelect(it); else if (it.href) window.location.href = it.href;
    }
    function onKey(e) {
      if (e.key === "ArrowDown") { e.preventDefault(); act[1]((a + 1) % Math.max(1, flat.length)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); act[1]((a - 1 + flat.length) % Math.max(1, flat.length)); }
      else if (e.key === "Enter") { e.preventDefault(); choose(flat[a]); }
      else if (e.key === "Escape") { e.preventDefault(); props.onClose(); }
    }
    var idx = -1;
    return h("div", { className: "bb-cmd-layer" },
      h("div", { className: "bb-dialog-scrim", onClick: props.onClose }),
      h("div", { className: "bb-cmd", role: "dialog", "aria-modal": true, "aria-label": "Search" },
        h("div", { className: "bb-cmd-input" },
          h(Icon, { name: "search", size: 18 }),
          h("input", { ref: inputRef, value: q[0], placeholder: props.placeholder || "Search orders, pieces, customers or pages", role: "combobox", "aria-expanded": true, "aria-controls": "bb-cmd-list", "aria-activedescendant": flat.length ? "bb-cmd-" + a : undefined,
            onChange: function (e) { q[1](e.target.value); act[1](0); }, onKeyDown: onKey }),
          loading[0] ? h("span", { className: "bb-cmd-busy", "aria-live": "polite" }, "Searching") : h("kbd", { className: "bb-kbd" }, "Esc")),
        h("div", { className: "bb-cmd-list", id: "bb-cmd-list", role: "listbox", ref: listRef },
          flat.length ? groups.map(function (g) {
            return h("div", { key: g.name, role: "group", "aria-label": g.name },
              h("p", { className: "bb-cmd-group" }, g.name),
              g.items.map(function (it) {
                idx++; var my = idx;
                return h("div", { key: (it.id || it.label) + my, id: "bb-cmd-" + my, role: "option", "aria-selected": my === a, className: cx("bb-cmd-item", my === a && "bb-on"),
                  onMouseMove: function () { if (act[0] !== my) act[1](my); }, onClick: function () { choose(it); } },
                  h("span", { className: "bb-cmd-icon" }, h(Icon, { name: it.icon || (g.name === "Pages" ? "arrow-right" : g.name === "Recent" ? "clock" : "file"), size: 16 })),
                  h("span", { className: "bb-cmd-text" }, h("span", { className: "bb-cmd-label" }, it.label), it.sub ? h("span", { className: "bb-cmd-sub" }, it.sub) : null),
                  it.status ? h(StatusPill, { tone: it.tone || "neutral" }, it.status) : null);
              }));
          }) : h("p", { className: "bb-cmd-none" }, term.length < 2 ? "Type at least 2 letters" : loading[0] ? "Searching…" : "Nothing found for “" + q[0].trim() + "”")),
        h("div", { className: "bb-cmd-foot" }, h("span", null, h("kbd", { className: "bb-kbd" }, "↑"), h("kbd", { className: "bb-kbd" }, "↓"), " to move"), h("span", null, h("kbd", { className: "bb-kbd" }, "Enter"), " to open"))));
  }


  /* ---------- RecordReview: a list on the left, the record on the right (like Airtable's record review) ---------- */
  function ReviewField(props) {
    var f = props.field, r = props.row, v = f.get ? f.get(r) : r[f.key];
    var empty = v == null || v === "" || (Array.isArray(v) && !v.length);
    var shown = empty ? null : f.render ? f.render(r) : f.format ? f.format(v, r) : v;
    var tone = f.flag ? f.flag(v, r) : null;
    var editable = !props.locked && f.edit && f.edit.onSave && (!f.edit.when || f.edit.when(r));
    var body = f.link && !empty && !editable ? h(RecordLink, { type: f.link.type, id: f.link.id ? f.link.id(v, r) : v, showType: f.link.showType }) : editable ? h(EditCell, { column: { key: f.key, label: f.label, edit: f.edit, render: f.render, format: f.format, emptyText: f.required ? "Missing" : null }, row: r, rowKey: props.rowKey })
      : empty ? h("span", { className: cx("bb-review-empty", f.required && "bb-review-missing") }, f.required ? "Missing" : "–")
      : shown;
    if (tone && !empty) body = h("span", { className: cx("bb-flag", "bb-flag-" + (tone.tone || tone)) }, body, tone.label ? h("span", { className: "bb-flag-label" }, tone.label) : null);
    return h("div", { className: cx("bb-review-field", f.wide && "bb-review-wide", f.big && "bb-review-big") },
      h("dt", null, f.label, f.unit ? " (" + f.unit + ")" : "", f.help ? h(InfoTip, { label: f.label }, f.help) : null),
      h("dd", null, body));
  }
  function RecordReview(props) {
    var React = R();
    var rows = props.rows || [], rowKey = props.rowKey || "id", it = props.item || {};
    var q = React.useState(""), filters = React.useState([]), sortSt = React.useState(props.defaultSort || (props.sorts && props.sorts[0] && props.sorts[0].value) || null);
    var collapsed = React.useState({}), selSt = React.useState(null), mobileDetail = React.useState(false);
    var listRef = React.useRef(null), detailRef = React.useRef(null);
    var sel = props.selectedKey !== undefined ? props.selectedKey : selSt[0];
    function select(k) { selSt[1](k); mobileDetail[1](true); if (props.onSelect) props.onSelect(k); if (detailRef.current) detailRef.current.scrollTop = 0; }
    var term = q[0].trim().toLowerCase();
    var list = matchFilters(rows, filters[0], props.filters || []).filter(function (r) {
      if (!term) return true;
      var hay = (props.searchKeys || [rowKey]).map(function (k) { return r[k]; }).concat([it.title ? it.title(r) : r[rowKey], it.sub ? it.sub(r) : ""]).join(" ").toLowerCase();
      return hay.indexOf(term) >= 0;
    });
    var sort = (props.sorts || []).find(function (s) { return s.value === sortSt[0]; });
    if (sort && sort.compare) list = list.slice().sort(sort.compare);
    var groups = [];
    if (props.groupBy) {
      list.forEach(function (r) { var g = props.groupBy.get(r); var gl = g == null || g === "" ? "(none)" : String(g); var grp = groups.find(function (x) { return x.key === gl; }); if (!grp) { grp = { key: gl, rows: [] }; groups.push(grp); } grp.rows.push(r); });
      if (props.groupBy.order) groups.sort(function (a, b) { var o = props.groupBy.order; var ia = o.indexOf(a.key), ib = o.indexOf(b.key); return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib); });
    } else groups.push({ key: "", rows: list });
    var flat = []; groups.forEach(function (g) { if (!collapsed[0][g.key]) g.rows.forEach(function (r) { flat.push(r); }); });
    var idx = flat.findIndex(function (r) { return r[rowKey] === sel; });
    if (sel == null && flat.length && props.autoSelect !== false) { idx = 0; }
    var cur = idx >= 0 ? flat[idx] : null;
    function move(d) { var n = idx + d; if (n >= 0 && n < flat.length) { select(flat[n][rowKey]); var el = listRef.current && listRef.current.querySelector('[data-key="' + String(flat[n][rowKey]).replace(/"/g, "") + '"]'); if (el) el.scrollIntoView({ block: "nearest" }); } }
    React.useEffect(function () {
      function onKey(e) {
        var t = e.target, tag = t && t.tagName;
        if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || (t && t.isContentEditable)) return;
        if (document.querySelector(".bb-cmd-layer, .bb-dialog-layer, .bb-panel-layer")) return;
        if (e.key === "ArrowDown" || e.key === "j") { e.preventDefault(); move(1); }
        if (e.key === "ArrowUp" || e.key === "k") { e.preventDefault(); move(-1); }
      }
      document.addEventListener("keydown", onKey);
      return function () { document.removeEventListener("keydown", onKey); };
    });
    var sections = cur ? (typeof props.sections === "function" ? props.sections(cur) : props.sections || []) : [];
    var lockInfo = cur && props.locked ? props.locked(cur) : null;
    if (typeof lockInfo === "string") lockInfo = { reason: lockInfo };
    var missing = cur ? sections.reduce(function (n, s) { return n + (s.fields || []).filter(function (f) { var v = f.get ? f.get(cur) : cur[f.key]; return f.required && (v == null || v === ""); }).length; }, 0) : 0;
    function itemTone(r) { return it.tone ? it.tone(r) : "neutral"; }
    return h("div", { className: cx("bb-review", mobileDetail[0] && "bb-review-showdetail", props.className), style: props.height ? { height: props.height } : undefined },
      h("section", { className: "bb-review-list", "aria-label": (props.title || "Records") + " list" },
        h("header", { className: "bb-review-listhead" },
          h("div", { className: "bb-review-titlerow" },
            h("h2", { className: "bb-review-title" }, props.title || "Records", h("span", { className: "bb-review-count" }, list.length)),
            props.onNew ? h(IconButton, { icon: "plus", label: props.newLabel || "New record", size: "sm", variant: "outline", onClick: props.onNew }) : null),
          h("div", { className: "bb-inputwrap bb-size-sm bb-review-search" }, h(Icon, { name: "search", size: 16, className: "bb-input-icon" }),
            h("input", { className: "bb-input", type: "search", placeholder: props.searchPlaceholder || "Search", "aria-label": "Search " + (props.title || "records").toLowerCase(), value: q[0], onChange: function (e) { q[1](e.target.value); } })),
          h("div", { className: "bb-review-tools" },
            props.filters && props.filters.length ? h(FilterSet, { filters: props.filters, value: filters[0], onChange: filters[1], addLabel: "Filter" }) : null,
            props.sorts && props.sorts.length > 1 ? h("label", { className: "bb-review-sort" }, h(Icon, { name: "arrow-down", size: 14 }), h("select", { "aria-label": "Sort", value: sortSt[0] || "", onChange: function (e) { sortSt[1](e.target.value); } },
              props.sorts.map(function (s) { return h("option", { key: s.value, value: s.value }, s.label); }))) : null)),
        h("div", { className: "bb-review-items", ref: listRef, role: "listbox", "aria-label": props.title || "Records" },
          !list.length ? h(EmptyState, { compact: !!rows.length, icon: rows.length ? "search" : (props.emptyIcon || "box"), title: rows.length ? "Nothing matches" : (props.emptyTitle || "No records yet"), action: rows.length ? null : (props.emptyAction || (props.onNew ? h(Button, { variant: "primary", icon: "plus", onClick: props.onNew }, props.newLabel || "Add") : null)) }, rows.length ? "Change the search or remove a filter." : props.emptyText) :
          groups.map(function (g) {
            var closed = !!collapsed[0][g.key];
            return h("div", { key: g.key, className: "bb-review-group" },
              props.groupBy ? h("button", { type: "button", className: "bb-review-grouphead", "aria-expanded": !closed, onClick: function () { var n = Object.assign({}, collapsed[0]); n[g.key] = !closed; collapsed[1](n); } },
                h(Icon, { name: closed ? "chevron-right" : "chevron-down", size: 14 }),
                h("span", { className: "bb-review-groupname" }, props.groupBy.label ? props.groupBy.label + ": " : "", h("strong", null, g.key)),
                h("span", { className: "bb-review-groupcount" }, g.rows.length)) : null,
              h(Collapse, { open: !closed }, g.rows.map(function (r) {
                var k = r[rowKey], on = cur && cur[rowKey] === k, tone = itemTone(r);
                return h("div", { key: k, "data-key": String(k), role: "option", "aria-selected": !!on, tabIndex: on ? 0 : -1, className: cx("bb-review-item", on && "bb-on"),
                  onClick: function () { select(k); }, onKeyDown: function (e) { if (e.key === "Enter") select(k); } },
                  h("span", { className: cx("bb-review-bar", "bb-tone-bar-" + tone), "aria-hidden": true }),
                  h("span", { className: "bb-review-itemtext" },
                    h("span", { className: "bb-review-itemtitle" }, it.title ? it.title(r) : k, props.locked && props.locked(r) ? h(Icon, { name: "lock", size: 13, className: "bb-review-lock" }) : null),
                    it.sub ? h("span", { className: "bb-review-itemsub" }, it.sub(r)) : null),
                  it.status ? h(StatusPill, { tone: tone }, it.status(r)) : it.right ? h("span", { className: "bb-review-itemright" }, it.right(r)) : null);
              })));
          }))),
      h("section", { className: "bb-review-detail", ref: detailRef, "aria-label": "Record details" },
        cur ? h(ctxOf("record").Provider, { value: { type: props.recordType, id: cur[rowKey], label: String(props.recordLabel ? props.recordLabel(cur) : it.title ? it.title(cur) : cur[rowKey]) } },
          h("div", { className: "bb-review-nav" },
            h(Button, { size: "sm", variant: "ghost", icon: "arrow-left", className: "bb-review-mobileback", onClick: function () { mobileDetail[1](false); } }, props.title || "Back"),
            h("div", { className: "bb-review-step" },
              h(IconButton, { icon: "chevron-up", label: "Previous record (Up arrow)", size: "sm", variant: "outline", disabled: idx <= 0, onClick: function () { move(-1); } }),
              h(IconButton, { icon: "chevron-down", label: "Next record (Down arrow)", size: "sm", variant: "outline", disabled: idx >= flat.length - 1, onClick: function () { move(1); } }),
              h("span", { className: "bb-review-pos" }, (idx + 1) + " of " + flat.length)),
            props.actions ? h("div", { className: "bb-review-actions" }, props.actions(cur)) : null),
          h("header", { className: "bb-review-head" },
            h("div", null,
              props.eyebrow ? h("p", { className: "bb-eyebrow" }, typeof props.eyebrow === "function" ? props.eyebrow(cur) : props.eyebrow) : null,
              h("h2", { className: "bb-review-recordtitle" }, props.detailTitle ? props.detailTitle(cur) : (it.title ? it.title(cur) : cur[rowKey])),
              it.sub ? h("p", { className: "bb-review-recordsub" }, it.sub(cur)) : null),
            it.status ? h(StatusPill, { tone: itemTone(cur) }, it.status(cur)) : null),
          lockInfo ? h(LockedNotice, Object.assign({ className: "bb-review-alert" }, lockInfo)) : null,
          missing && !lockInfo ? h(Alert, { tone: "warning", className: "bb-review-alert" }, missing + (missing === 1 ? " required field is missing." : " required fields are missing."), " They are marked below.") : null,
          props.stats ? h("dl", { className: "bb-panel-stats bb-review-stats" }, props.stats(cur).map(function (st, i) { return h("div", { key: i, className: "bb-panel-stat" }, h("dt", null, st.label), h("dd", null, st.value)); })) : null,
          sections.map(function (s, si) {
            return h("section", { key: si, className: "bb-review-section" },
              s.title ? h("h3", { className: "bb-review-sectiontitle" }, s.title) : null,
              s.fields ? h("dl", { className: cx("bb-review-fields", "bb-review-cols-" + (s.columns || 2)) }, s.fields.map(function (f) { return h(ReviewField, { key: f.key, field: f, row: cur, rowKey: rowKey, locked: !!lockInfo }); })) : null,
              s.render ? s.render(cur) : null);
          }),
          props.children ? props.children(cur) : null)
        : h(EmptyState, { icon: "file", title: "Choose a record" }, "Pick one from the list to see its details.")));
  }

  /* ================= Analytics views: build a chart from your data, add it to a dashboard ================= */
  /* Chart types, in the order people see them. "bar" (older views) draws vertical bars for dates and
     horizontal bars for categories; new views use "vbar" or "hbar". */
  var SHOW_AS = [
    { value: "number", label: "Number", icon: "hash", need: "" },
    { value: "gauge", label: "Target gauge", icon: "gauge", need: "gauge" },
    { value: "line", label: "Line", icon: "chart", need: "date" },
    { value: "area", label: "Area", icon: "area-chart", need: "date" },
    { value: "stackedline", label: "Stacked line", icon: "line-chart", need: "datesplit", adds: true },
    { value: "vbar", label: "Bar", icon: "vbar", need: "group" },
    { value: "lastperiod", label: "Bars with last period", icon: "bars-compare", need: "compare" },
    { value: "hbar", label: "Horizontal bar", icon: "hbar", need: "nodate" },
    { value: "grouped", label: "Grouped bar", icon: "vbar-grouped", need: "split" },
    { value: "groupedh", label: "Grouped horizontal bar", icon: "hbar-grouped", need: "splitnodate" },
    { value: "stacked", label: "Stacked bar", icon: "stack", need: "split", adds: true },
    { value: "stackedh", label: "Stacked horizontal bar", icon: "hbar-stack", need: "splitnodate", adds: true },
    { value: "split", label: "Split bar", icon: "splitbar", need: "category", adds: true },
    { value: "donut", label: "Doughnut", icon: "donut", need: "donut", adds: true },
    { value: "heatmap", label: "Heatmap", icon: "grid", need: "split" },
    { value: "toplist", label: "Top list", icon: "list-ranked", need: "one" },
    { value: "metriclist", label: "Metric list", icon: "list-metrics", need: "metrics" },
    { value: "funnel", label: "Funnel", icon: "funnel", need: "steps", adds: true },
    { value: "waterfall", label: "Waterfall", icon: "waterfall", need: "waterfall", adds: true },
    { value: "treemap", label: "Treemap", icon: "treemap", need: "treemap", adds: true },
    { value: "histogram", label: "Histogram", icon: "histogram", need: "bands", adds: true },
    { value: "calendar", label: "Calendar heatmap", icon: "calendar-heat", need: "day" },
    { value: "scatter", label: "Scatter", icon: "scatter", need: "scatter" },
    { value: "barline", label: "Bar and line", icon: "bar-line", need: "barline" },
    { value: "sunburst", label: "Sunburst", icon: "sunburst", need: "treemap", adds: true },
    { value: "radar", label: "Radar", icon: "radar", need: "radar" },
    { value: "bubble", label: "Bubble chart", icon: "bubbles", need: "bubble" },
    { value: "map", label: "Bubble map", icon: "map-pin", need: "map", adds: true },
    { value: "table", label: "Table", icon: "table", need: "group" }
  ];
  /* Compare is on when the view or the page compares with another period. Without a context it is not known, so it counts as on. */
  function compareOn(view, ctx) { if (!ctx) return true; var c = view.compare || ctx.compare || (ctx.range && ctx.range.compare); return !!c && c !== "none" && c !== "target"; }
  function chartTypeOf(view, fm, ctx) {
    /* Bars with last period shows as plain bars while Compare is off, and comes back when it is turned on. */
    if (view.show === "lastperiod" && !compareOn(view, ctx)) return (fm[view.groupBy] || {}).type === "date" ? "vbar" : "hbar";
    if (view.show !== "bar") return view.show;
    return (fm[view.groupBy] || {}).type === "date" ? "vbar" : "hbar";
  }
  /* Why a chart type does not suit the view, or null when it does. `distinct` is how many values the group has. */
  function showAllowed(s, view, fm, distinct, ctx) {
    if (!s) return null;
    var g = fm[view.groupBy], isDate = g && g.type === "date";
    var shape = showShape(s, view, g, isDate, distinct, ctx, fm);
    if (shape) return shape;
    /* Stacking, and steps that build on each other, only make sense for figures that add up (weights, counts), not a % or an average. */
    if (s.adds && view.measure && !canTotal(view.measure)) return "Needs a figure that adds up";
    return null;
  }
  /* The unit a metric is counted in, so a waterfall only mixes figures in the same unit. */
  function unitOf(m, fm) { if (!m) return ""; if (m.agg === "count" && !m.ratio) return "count"; return m.unit !== undefined ? m.unit : ((fm[m.field] || {}).unit || ""); }
  var EACH_OK = ["scatter", "bubble", "toplist", "table", "number", "metriclist", "waterfall"];
  /* Where a value of a field is: field.locations { value: [lat, lng] }. */
  function locOf(f, value) { var l = f && f.locations && f.locations[String(value)]; return l && l.length === 2 && !isNaN(l[0]) && !isNaN(l[1]) ? l : null; }
  function showShape(s, view, g, isDate, distinct, ctx, fm) {
    var ms = [view.measure].concat(view.measures || []);
    /* One row for each record suits only charts that can show hundreds of things. */
    if (g && g.type === "each" && EACH_OK.indexOf(s.value) < 0) return "Too many to show one by one";
    if (s.need === "waterfall") {
      if (g) return "Needs no dimension";
      if (ms.length < 3) return "Needs three or more metrics";
      if (!ms.every(function (m) { return canTotal(m); })) return "Needs figures that add up";
      if (fm && ms.some(function (m) { return unitOf(m, fm) !== unitOf(ms[0], fm); })) return "Needs figures in the same unit";
      return null;
    }
    if (s.need === "gauge") return g ? "Needs no dimension" : null;
    if (s.need === "treemap") return !g ? "Needs a dimension" : isDate ? "Suits categories, not dates" : null;
    if (s.need === "radar") return !g ? "Needs a dimension" : view.splitBy ? "Needs one dimension only" : ms.length < 3 ? "Needs three or more metrics" : ms.length > 8 ? "Eight metrics at most" : distinct != null && distinct > 5 ? "Needs 5 values or fewer" : null;
    if (s.need === "bubble") return !g ? "Needs a dimension" : view.splitBy ? "Needs one dimension only" : ms.length < 3 ? "Needs three metrics" : null;
    if (s.need === "map") return !g || !g.locations ? "Needs places with a location" : view.splitBy ? "Needs one dimension only" : null;
    if (s.need === "bands") return g && g.type === "number" && !g.group ? (view.splitBy ? "Needs one dimension only" : null) : "Needs number bands";
    if (s.need === "day") return isDate && (view.groupDate || "day") === "day" ? (view.splitBy ? "Needs one dimension only" : null) : "Needs dates by day";
    if (s.need === "scatter") return !g ? "Needs a dimension" : view.splitBy ? "Needs one dimension only" : (view.measures || []).length ? null : "Needs two metrics";
    if (s.need === "barline") return !g ? "Needs a dimension" : view.splitBy ? "Needs one dimension only" : (view.measures || []).length ? null : "Needs two metrics";
    if (s.need === "compare") return !g ? "Needs a dimension" : view.splitBy ? "Needs one dimension only" : compareOn(view, ctx) ? null : "Needs Compare on";
    if (s.need === "splitnodate") return g && !isDate && view.splitBy ? null : !g ? "Needs two dimensions" : isDate ? "Suits categories, not dates" : "Needs a second dimension";
    if (s.need === "one") return !g ? "Needs a dimension" : view.splitBy ? "Needs one dimension only" : null;
    if (s.need === "metrics") return g ? "Needs no dimension" : (view.measures || []).length ? null : "Needs two or more metrics";
    if (s.need === "steps") return !g ? "Needs a dimension" : !g.steps || isDate ? "Needs steps in a set order" : view.splitBy ? "Needs one dimension only" : null;
    if (s.need === "datesplit") return isDate && view.splitBy ? null : isDate ? "Needs a second dimension" : "Needs a date";
    if (s.need === "nodate") return g && !isDate ? null : g ? "Suits categories, not dates" : "Needs a dimension";
    if (s.need === "donut") return g && !isDate && !view.splitBy && (distinct == null || distinct <= 5) ? null : !g ? "Needs a dimension" : isDate ? "Suits categories, not dates" : view.splitBy ? "Needs one dimension only" : "Needs 5 values or fewer";
    if (s.need === "date") return isDate ? null : "Needs a date";
    if (s.need === "group") return g ? null : "Needs a dimension";
    if (s.need === "split") return g && view.splitBy ? null : g ? "Needs a second dimension" : "Needs two dimensions";
    if (s.need === "category") return g && !isDate && !view.splitBy ? null : !g ? "Needs a dimension" : isDate ? "Suits categories, not dates" : "Needs one dimension only";
    return null;
  }
  function viewRange(view, ctx) { return view.range || (ctx && ctx.range) || { preset: "30d" }; }
  function filterRowsFor(rows, view, fields, rng) {
    var fm = fieldMap(fields), from = isoDay(rng.from), to = isoDay(rng.to);
    return (rows || []).filter(function (r) {
      if (view.dateField) { var d = dayKey(r[view.dateField]); if (!d) return false; var a = isoDay(d); if (a < from || a > to) return false; }
      return (view.filters || []).every(function (rule) { return !rule.field || testRule(r, rule, fm[rule.field]); });
    });
  }
  /* ---- Named metrics ----
     A source can list named metrics: { key, label, category, description, formula, unit, decimals } plus either
     agg + field (count, sum, avg, min, max) or ratio: [top, bottom] (each { agg, field }) with percent: true for a %.
     A view's measure is { metric: "yield" } (named) or { agg, field } (older views). */
  function metricsOf(src) {
    if (!src) return [];
    if (src.metrics && src.metrics.length) return src.metrics;
    var cat = src.label || "Numbers", out = [{ key: "count", label: "Number of " + (src.noun || "records"), category: cat, agg: "count", description: "How many " + (src.noun || "records") + " there are." }];
    (src.fields || []).forEach(function (f) {
      if (f.type !== "number") return;
      var l = String(f.label || f.key).toLowerCase();
      out.push({ key: "sum_" + f.key, label: "Total " + l, category: cat, agg: "sum", field: f.key, unit: f.unit, decimals: f.decimals, description: "Every " + l + " added up." });
      out.push({ key: "avg_" + f.key, label: "Average " + l, category: cat, agg: "avg", field: f.key, unit: f.unit, decimals: f.decimals == null ? 1 : f.decimals, description: "The average " + l + " for each " + (src.nounOne || "record") + "." });
    });
    return out;
  }
  function resolveMeasure(m, src) {
    m = m || { agg: "count" };
    var list = metricsOf(src), def = null;
    if (m.metric) def = list.find(function (x) { return x.key === m.metric; });
    else if (!m.ratio) def = list.find(function (x) { return !x.ratio && x.agg === m.agg && (m.agg === "count" || x.field === m.field); });
    return def ? Object.assign({}, def, { metric: def.key }) : m;
  }
  function resolveView(v, src) { return Object.assign({}, v, { measure: resolveMeasure(v.measure, src), measures: (v.measures || []).map(function (m) { return resolveMeasure(m, src); }) }); }
  function mval(rows, m) {
    if (m.ratio) {
      var a = aggregate(rows, m.ratio[0].field, m.ratio[0].agg), b = aggregate(rows, m.ratio[1].field, m.ratio[1].agg);
      return a == null || !b ? null : Math.round(a / b * (m.percent ? 100 : 1) * 100) / 100;
    }
    return aggregate(rows, m.field, m.agg);
  }
  function canTotal(m) { return !!m && !m.ratio && (m.agg === "sum" || m.agg === "count"); }
  function fmtMeasure(v, view, fields) {
    if (v == null || isNaN(v)) return "–";
    var m = view.measure || { agg: "count" }, f = fieldMap(fields)[m.field] || {};
    if (m.ratio || m.unit !== undefined || m.decimals != null) f = { unit: m.unit !== undefined ? m.unit : (m.percent ? "%" : f.unit), decimals: m.decimals != null ? m.decimals : (m.ratio ? 1 : f.decimals) };
    if (m.agg === "count" && !m.ratio) return Math.round(Number(v)).toLocaleString("en-GB");
    var dp = m.agg === "avg" && f.decimals == null ? 1 : (f.decimals != null ? f.decimals : (Math.abs(v) < 100 ? 1 : 0));
    var money = f.unit === "£", pence = money && Math.abs(v) < 1000;
    var s = Number(v).toLocaleString("en-GB", { minimumFractionDigits: pence ? 2 : m.percent && m.decimals != null ? dp : 0, maximumFractionDigits: money ? (pence ? 2 : 0) : dp });
    if (f.unit === "£") return "£" + s;
    if (f.unit === "%") return s + "%";
    return f.unit ? s + " " + f.unit : s;
  }
  function measureName(view, fields) {
    var m = view.measure || { agg: "count" };
    if (m.label) return m.label;
    if (m.agg === "count") return "Number of rows";
    var f = fieldMap(fields)[m.field] || { label: m.field || "" };
    var a = (AGGS.find(function (x) { return x[0] === m.agg; }) || ["", "Total"])[1];
    return a + " " + String(f.label || "").toLowerCase();
  }
  /* Number bands: equal widths chosen to give about 8 bands (5 to 12), whole numbers for whole-number data. */
  function bandSpec(vals, f) {
    var nums = vals.filter(function (x) { return !isEmpty(x) && !isNaN(Number(x)); }).map(Number);
    if (!nums.length) return { w: 1, whole: true };
    var lo = Math.min.apply(null, nums), hi = Math.max.apply(null, nums), whole = nums.every(function (x) { return Math.round(x) === x; });
    var best = null;
    for (var k = -3; k <= 7; k++) [1, 2, 2.5, 4, 5].forEach(function (mm) {
      var w = mm * Math.pow(10, k); if (whole && Math.round(w) !== w) return;
      var n = Math.floor(hi / w + 1e-9) - Math.floor(lo / w + 1e-9) + 1, score = Math.abs(n - 8) + (n < 5 || n > 12 ? 20 : 0);
      if (!best || score < best.score) best = { w: w, score: score };
    });
    return { w: best.w, whole: whole };
  }
  function bandLabel(lo, band, f) {
    var dp = band.w < 1 ? String(band.w).split(".")[1].length : 0;
    var a = lo.toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp });
    var b = (band.whole ? lo + band.w - 1 : lo + band.w).toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp });
    var u = f && f.unit;
    if (u === "£") return "£" + a + "–£" + b;
    if (band.whole && band.w === 1) return a + (u ? " " + u : "");
    return a + "–" + b + (u && u !== "%" ? " " + u : u === "%" ? "%" : "");
  }
  /* The fields of a source plus "Each <record>", the dimension that gives every record its own row. */
  function withEach(src) {
    var fs = (src && src.fields) || [];
    if (fs.some(function (f) { return f.key === "__each"; })) return fs;
    return fs.concat([{ key: "__each", label: "Each " + String((src && (src.nounOne || src.noun)) || "record"), type: "each", filter: false }]);
  }
  function runView(rows, view, fields, ctx) {
    var fm = fieldMap(fields), now = ctx && ctx.now;
    var rv = Object.assign({}, viewRange(view, ctx)); if (view.compare || (ctx && ctx.compare)) rv.compare = view.compare || ctx.compare;
    var rng = resolveRange(rv, now);
    var m = view.measure || { agg: "count" };
    var cur = filterRowsFor(rows, view, fields, rng);
    var prevRows = rng.previous ? filterRowsFor(rows, view, fields, rng.previous) : null;
    var out = { range: rng, count: cur.length, value: mval(cur, m), prevValue: prevRows ? mval(prevRows, m) : null, groups: [], series: [], matrix: null, rows: cur, prevRows: prevRows, dateField: view.dateField };
    var gf = fm[view.groupBy];
    if (!gf) return out;
    var by = view.groupDate || "day", isDate = gf.type === "date";
    /* A number field (not marked group) is cut into bands; "each" gives every record its own row. */
    var each = gf.type === "each", banded = gf.type === "number" && !gf.group;
    var band = banded ? bandSpec(cur.map(function (r) { return r[view.groupBy]; }), gf) : null;
    if (band) out.band = band;
    function keyOf(r) {
      if (each) return String(r[view.rowKey || "id"]);
      if (banded) { var x = r[view.groupBy]; return isEmpty(x) || isNaN(Number(x)) ? "(blank)" : String(Math.round(Math.floor(Number(x) / band.w + 1e-9) * band.w * 1e6) / 1e6); }
      return groupSortKey(r[view.groupBy], gf, by);
    }
    function labelOf(r, k) { return each ? k : banded ? (k === "(blank)" ? k : bandLabel(Number(k), band, gf)) : groupLabel(r[view.groupBy], gf, by); }
    function groupRows(list) {
      var map = {}, order = [];
      list.forEach(function (r) { var k = keyOf(r); if (!map[k]) { map[k] = { key: String(k), label: labelOf(r, String(k)), rows: [] }; order.push(k); } map[k].rows.push(r); });
      return order.map(function (k) { return map[k]; });
    }
    var groups = groupRows(cur);
    groups.forEach(function (g) { g.value = mval(g.rows, m) || 0; });
    if (banded) {
      /* Empty bands between the lowest and highest still show, as nothing, so the spread is honest. */
      var ks = groups.filter(function (g) { return g.key !== "(blank)"; }).map(function (g) { return Number(g.key); });
      if (ks.length) { var have = {}; groups.forEach(function (g) { have[g.key] = 1; });
        for (var bk = Math.min.apply(null, ks); bk <= Math.max.apply(null, ks) + 1e-9; bk = Math.round((bk + band.w) * 1e6) / 1e6) { var kk = String(bk); if (!have[kk]) groups.push({ key: kk, label: bandLabel(bk, band, gf), rows: [], value: 0 }); } }
      groups.sort(function (a, b) { return (a.key === "(blank)" ? 1e15 : Number(a.key)) - (b.key === "(blank)" ? 1e15 : Number(b.key)); });
    }
    else if (isDate || gf.type === "number") groups.sort(function (a, b) { return a.key < b.key ? -1 : a.key > b.key ? 1 : 0; });
    else groups.sort(function (a, b) { return b.value - a.value; });
    if (each && groups.length > 500) { out.more = groups.length; groups = groups.slice(0, 500); }
    var limit = view.limit || (["split", "donut", "treemap", "sunburst"].indexOf(view.show) >= 0 ? 5 : view.show === "radar" ? 5 : view.show === "map" ? 200 : view.show === "funnel" || isDate || banded || each ? 0 : 12);
    if (limit && !isDate && groups.length > limit) {
      var rest = groups.slice(limit), other = { key: "__other", label: "Other", rows: [] };
      rest.forEach(function (g) { other.rows = other.rows.concat(g.rows); });
      other.value = mval(other.rows, m) || 0;
      groups = groups.slice(0, limit).concat([other]);
    }
    if (prevRows && isDate && !view.splitBy) {
      var pg = groupRows(prevRows); pg.sort(function (a, b) { return a.key < b.key ? -1 : 1; });
      var byKey = by === "dow" || by === "hour" || by === "moy";
      groups.forEach(function (g, i) { var q = byKey ? pg.find(function (x) { return x.key === g.key; }) : pg[i]; g.prev = q ? (mval(q.rows, m) || 0) : null; });
    }
    if (prevRows && !isDate) {
      var pc = groupRows(prevRows);
      groups.forEach(function (g) { if (g.key === "__other") return; var q = pc.find(function (x) { return x.key === g.key; }); g.prev = q ? mval(q.rows, m) : null; });
    }
    var sf = fm[view.splitBy];
    if (sf) {
      var tot = {}; cur.forEach(function (r) { var s = r[view.splitBy]; s = s == null || s === "" ? "(blank)" : String(s); tot[s] = (tot[s] || 0) + 1; });
      var names = Object.keys(tot).sort(function (a, b) { return tot[b] - tot[a]; });
      var top = names.slice(0, 5), hasOther = names.length > 5;
      /* Colour follows the thing, not its rank: with a list of options, each value keeps its slot (beef is always slot 1). */
      var optOrder = sf.options ? sf.options.map(function (o) { return String(o && o.value != null ? o.value : o); }) : null;
      if (optOrder) top.sort(function (a, b) { var ia = optOrder.indexOf(a), ib = optOrder.indexOf(b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
      out.series = top.map(function (n, i) { var oi = optOrder ? optOrder.indexOf(n) : -1; return { key: "s" + i, label: n, slot: Math.min(6, (oi >= 0 ? oi : i) + 1) }; });
      if (hasOther) out.series.push({ key: "s5", label: "Other" });
      groups.forEach(function (g) {
        out.series.forEach(function (s, i) {
          var rs = g.rows.filter(function (r) { var v = r[view.splitBy]; v = v == null || v === "" ? "(blank)" : String(v); return s.label === "Other" ? top.indexOf(v) < 0 : v === s.label; });
          g[s.key] = mval(rs, m) || 0;
        });
      });
      out.matrix = out.series.map(function (s) { return groups.map(function (g) { return g[s.key]; }); });
    }
    out.groups = groups;
    return out;
  }

  /* ---- Lists and funnel (chart batch A) ---- */
  /* The change from the period before, said the way each kind of figure is read:
     a % in points, a count in units, an average in its unit, a total as a % change. Lower is better where the metric says so. */
  function changeOf(cur, prev, m, fields) {
    if (cur == null || prev == null || isNaN(cur) || isNaN(prev)) return null;
    m = m || { agg: "count" };
    var d, text;
    if (m.percent) { d = Math.round((cur - prev) * 10) / 10; text = Math.abs(d).toFixed(1) + " points"; }
    else if (m.agg === "count" && !m.ratio) { d = cur - prev; text = Math.abs(d).toLocaleString("en-GB"); }
    else if (m.agg === "avg" || m.agg === "min" || m.agg === "max") { d = Math.round((cur - prev) * 100) / 100; text = fmtMeasure(Math.abs(d), { measure: Object.assign({}, m, { agg: "sum" }) }, fields); }
    else { if (!prev) return null; d = (cur - prev) / Math.abs(prev) * 100; text = Math.abs(d).toFixed(Math.abs(d) < 10 ? 1 : 0) + "%"; }
    var dir = Math.abs(d) < 0.05 ? "flat" : d > 0 ? "up" : "down";
    var good = dir === "flat" ? null : (dir === "up") === (m.better !== "lower");
    return { dir: dir, text: dir === "flat" ? "No change" : text, tone: dir === "flat" ? "neutral" : good ? "success" : "danger" };
  }
  function ChangeTag(c) {
    if (!c) return h("span", { className: "bb-chg" });
    return h("span", { className: cx("bb-chg", "bb-tone-text-" + c.tone) }, c.dir === "flat" ? null : h(Icon, { name: c.dir === "up" ? "arrow-up" : "arrow-down", size: 13, label: c.dir === "up" ? "Up" : "Down" }), c.text);
  }
  function TopList(props) {
    var rows = props.rows, max = Math.max.apply(null, rows.map(function (r) { return r.value || 0; }).concat([0]));
    return h("ol", { className: "bb-toplist", "aria-label": props.label }, rows.map(function (r, k) {
      var kids = [h("span", { key: "r", className: "bb-toplist-rank" }, k + 1), h("span", { key: "n", className: "bb-toplist-name" }, r.label),
        h("span", { key: "t", className: "bb-toplist-track", "aria-hidden": true }, h("i", { style: { width: (max > 0 ? Math.max(0, r.value) / max * 100 : 0) + "%" } })),
        h("span", { key: "f", className: "bb-toplist-fig" }, props.fmt(r.value)), h(R().Fragment, { key: "c" }, ChangeTag(r.change))];
      return h("li", { key: r.key }, props.onSelect ? h("button", { type: "button", className: "bb-toplist-row", onClick: function () { props.onSelect(r.i); } }, kids) : h("div", { className: "bb-toplist-row" }, kids));
    }));
  }
  function MetricList(props) {
    return h("ul", { className: "bb-metriclist", "aria-label": props.label }, props.rows.map(function (r) {
      return h("li", { key: r.key, className: "bb-metriclist-row" }, h("span", { className: "bb-metriclist-name" }, r.label), h("span", { className: "bb-metriclist-fig" }, r.value), ChangeTag(r.change));
    }));
  }
  /* A funnel's steps are the options of a field marked steps: true, in order. Each step counts the records that reached it:
     those at that step or any later one. */
  function funnelSteps(res, v, fields) {
    var g = fieldMap(fields)[v.groupBy]; if (!g || !g.options) return [];
    var opts = g.options.map(function (o) { return { value: String(o && o.value != null ? o.value : o), label: String(o && o.label != null ? o.label : o && o.value != null ? o.value : o) }; });
    var keys = opts.map(function (o) { return o.value; }), all = res.rows || [];
    return opts.map(function (o, i) {
      var rs = all.filter(function (r) { return keys.indexOf(String(r[v.groupBy])) >= i; });
      return { key: o.value, label: o.label, rows: rs, value: mval(rs, v.measure) || 0 };
    });
  }
  function FunnelChart(props) {
    var steps = props.steps, first = steps.length ? steps[0].value : 0, fmt = props.fmt;
    var firstName = steps.length ? String(steps[0].label).toLowerCase() : "";
    /* The name column grows to fit the longest step name (8 to 26 characters), so names are not cut off. */
    var longest = steps.reduce(function (a, st) { return Math.max(a, String(st.label).length); }, 0);
    var nameCol = Math.min(26, Math.max(8, longest + 1)) + "ch";
    /* Every row gets the same figure and share widths, so the tracks line up and bars share one scale (2.2). */
    var shareOf = function (st, i) { return i ? (first ? Math.round(st.value / first * 100) : 0) + "% of " + firstName : "The first step"; };
    var figCol = Math.max(3, steps.reduce(function (a, st) { return Math.max(a, String(fmt(st.value)).length); }, 0) + 1) + "ch";
    var shareCol = Math.ceil(steps.reduce(function (a, st, i) { return Math.max(a, shareOf(st, i).length); }, 0) * 0.92 + 1) + "ch";
    return h("ol", { className: "bb-funnel", "aria-label": props.label, style: { "--bb-funnel-label": nameCol, "--bb-funnel-figw": figCol, "--bb-funnel-sharew": shareCol } }, steps.map(function (st, i) {
      var prev = i ? steps[i - 1] : null, lost = prev ? prev.value - st.value : 0;
      var kids = [h("span", { key: "l", className: "bb-funnel-label" }, st.label),
        h("span", { key: "t", className: "bb-funnel-track", "aria-hidden": true }, h("i", { style: { width: (first > 0 ? st.value / first * 100 : 0) + "%" } })),
        h("span", { key: "f", className: "bb-funnel-fig" }, fmt(st.value)),
        h("span", { key: "s", className: "bb-funnel-share" }, shareOf(st, i))];
      return h("li", { key: st.key },
        /* Between steps: how many dropped off, and what share of the step before that is. Nothing when nobody dropped out. */
        prev && lost > 0 && prev.value > 0 ? h("p", { className: "bb-funnel-drop" }, h(Icon, { name: "arrow-down", size: 13 }), fmt(lost) + " dropped off (" + Math.round(lost / prev.value * 100) + "%)") : null,
        props.onSelect ? h("button", { type: "button", className: "bb-funnel-row", onClick: function () { props.onSelect(i); } }, kids) : h("div", { className: "bb-funnel-row" }, kids));
    }));
  }

  /* ---- Chart batch B: waterfall, treemap, calendar heatmap, scatter, bar and line ---- */
  var SLOTVAR = function (slot) { return slot ? "var(--chart-" + slot + ")" : "var(--chart-other)"; };
  function WaterfallChart(props) {
    var React = R();
    var steps = props.steps, wm = useWidth(), wrapRef = wm[0], W = wm[1], hov = React.useState(null), idx = hov[0];
    var H = props.height || 320, mT = 28, mB = 44, run = 0, bars = [];
    steps.forEach(function (st) {
      var top, bot;
      if (st.kind === "total") { top = st.value; bot = 0; run = st.value; }
      else if (st.kind === "minus") { top = run; bot = run - st.value; run = bot; }
      else { bot = run; top = run + st.value; run = top; }
      bars.push({ top: Math.max(top, bot), bot: Math.min(top, bot), st: st, after: run });
    });
    var maxV = Math.max.apply(null, bars.map(function (b) { return b.top; }).concat([1]));
    var vt = niceTicks(0, maxV, 4), v1 = vt[vt.length - 1], tFmt = function (v) { return fmtNum(v, v1 >= 10000); };
    var mL = Math.max.apply(null, vt.map(function (t) { return textW(tFmt(t)); })) + 14, pw = Math.max(10, W - mL - 8), ph = H - mT - mB, band = pw / Math.max(1, steps.length);
    function Y(v) { return mT + ph - v / v1 * ph; }
    var bw = Math.min(96, band * 0.56), col = { total: "var(--chart-1)", minus: "var(--chart-3)", plus: "var(--chart-2)" };
    var kinds = {}; steps.forEach(function (st) { kinds[st.other ? "other" : st.kind] = 1; });
    var legend = [["total", "Total", col.total], ["minus", "Taken away", col.minus], ["plus", "Added", col.plus], ["other", "Other", "var(--chart-other)"]].filter(function (k) { return kinds[k[0]]; });
    return h("div", { className: "bb-chart bb-waterfall" },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H } },
        W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg", "aria-label": props.ariaLabel || "Waterfall chart. The table lists each step.", onPointerLeave: function () { hov[1](null); } },
          vt.map(function (t) { return h("g", { key: t }, h("line", { x1: mL, x2: mL + pw, y1: Y(t), y2: Y(t), className: t === 0 ? "bb-axis" : "bb-grid" }), h("text", { x: mL - 8, y: Y(t), dy: "0.32em", textAnchor: "end", className: "bb-tick" }, tFmt(t))); }),
          bars.map(function (b, i) {
            var x = mL + i * band + (band - bw) / 2, st = b.st, fill = st.other ? "var(--chart-other)" : col[st.kind];
            var hgt = Math.max(1, Y(b.bot) - Y(b.top)), next = bars[i + 1];
            return h("g", { key: i },
              st.kind === "total" ? h("path", { d: barPath(x, Y(b.top), bw, hgt, false, true), fill: fill, className: cx("bb-bar", idx != null && idx !== i && "bb-bar-dim") }) : h("rect", { x: x, y: Y(b.top), width: bw, height: hgt, rx: 3, fill: fill, className: cx("bb-bar", idx != null && idx !== i && "bb-bar-dim") }),
              next ? h("line", { x1: x + bw, x2: x + band, y1: Y(b.after), y2: Y(b.after), className: "bb-wf-link" }) : null,
              h("text", { x: x + bw / 2, y: Y(b.top) - 8, textAnchor: "middle", className: "bb-vlabel bb-vlabel-strong" }, (st.kind === "minus" ? "−" : st.kind === "plus" ? "+" : "") + props.fmt(st.value)),
              h("text", { x: mL + (i + 0.5) * band, y: H - 26, textAnchor: "middle", className: "bb-tick" }, clip(st.label, band)),
              st.kind !== "total" && props.start ? h("text", { x: mL + (i + 0.5) * band, y: H - 10, textAnchor: "middle", className: "bb-tick" }, (st.value / props.start * 100).toFixed(1) + "% of the start") : null,
              h("rect", { className: "bb-hit", x: mL + i * band, y: mT, width: band, height: ph, onPointerEnter: function () { hov[1](i); }, style: props.onSelect ? { cursor: "pointer" } : undefined, onClick: props.onSelect ? function () { props.onSelect(i); } : undefined }));
          })) : null),
      h(ChartLegend, { items: legend.map(function (k) { return { key: k[0], label: k[1], color: k[2], kind: "box" }; }) }));
  }
  function clip(str, width) { str = String(str); var max = Math.max(4, Math.floor((width - 8) / 7)); return str.length > max ? str.slice(0, max - 1) + "…" : str; }
  /* Squarified treemap layout: rectangles close to square, largest first. */
  function squarify(items, x, y, w, hgt) {
    var total = items.reduce(function (a, it) { return a + Math.max(0, it.value); }, 0), out = [];
    if (!total || w <= 0 || hgt <= 0) return out;
    var rest = items.filter(function (it) { return it.value > 0; }).map(function (it) { return { it: it, a: it.value * w * hgt / total }; });
    function worst(row, side) { var sm = row.reduce(function (a, r) { return a + r.a; }, 0); return Math.max.apply(null, row.map(function (r) { return Math.max(side * side * r.a / (sm * sm), sm * sm / (side * side * r.a)); })); }
    while (rest.length) {
      var side = Math.min(w, hgt), row = [rest[0]], i = 1;
      while (i < rest.length && worst(row.concat([rest[i]]), side) <= worst(row, side)) { row.push(rest[i]); i++; }
      var sm = row.reduce(function (a, r) { return a + r.a; }, 0);
      if (w >= hgt) { var cw = sm / hgt, yy = y; row.forEach(function (r) { var hh = r.a / cw; out.push({ it: r.it, x: x, y: yy, w: cw, h: hh }); yy += hh; }); x += cw; w -= cw; }
      else { var ch = sm / w, xx = x; row.forEach(function (r) { var ww = r.a / ch; out.push({ it: r.it, x: xx, y: y, w: ww, h: ch }); xx += ww; }); y += ch; hgt -= ch; }
      rest = rest.slice(i);
    }
    return out;
  }
  function TreemapChart(props) {
    var React = R();
    var wm = useWidth(), wrapRef = wm[0], W = wm[1], H = props.height || 380, hov = React.useState(null);
    var total = props.groups.reduce(function (a, g) { return a + Math.max(0, g.value); }, 0) || 1;
    var nested = props.groups.some(function (g) { return g.kids && g.kids.length; });
    var marks = [];
    if (W) squarify(props.groups, 0, 0, W, H).forEach(function (o) {
      var g = o.it, fill = SLOTVAR(g.slot), share = Math.round(g.value / total * 100) + "%";
      function block(key, x, y, w, hh, label, value, i, skey, light) {
        var fits = w > 72 && hh > 40, small = !fits && w > 48 && hh > 22;
        marks.push(h("g", { key: key, className: "bb-tm-block", style: props.onSelect ? { cursor: "pointer" } : undefined,
            onPointerEnter: function () { hov[1]({ x: x + w / 2, y: y + 8, title: label, value: value, share: Math.round(value / total * 100) + "%" }); },
            onClick: props.onSelect ? function () { props.onSelect(i, skey); } : undefined },
          h("rect", { x: x + 1, y: y + 1, width: Math.max(0, w - 2), height: Math.max(0, hh - 2), rx: 3, fill: fill }),
          fits ? h("text", { x: x + 9, y: y + 16, className: "bb-tm-label" }, clip(label, w)) : small ? h("text", { x: x + 7, y: y + 14, className: "bb-tm-label bb-tm-small" }, clip(label, w)) : null,
          fits ? h("text", { x: x + 9, y: y + 32, className: "bb-tm-value" }, props.fmt(value)) : null));
      }
      if (nested && g.kids && g.kids.length) {
        marks.push(h("rect", { key: "o" + g.key, x: o.x + 1, y: o.y + 1, width: Math.max(0, o.w - 2), height: Math.max(0, o.h - 2), rx: 4, fill: fill, opacity: 0.18 }));
        var head = [g.label + " · " + props.fmt(g.value) + " · " + share, g.label + " · " + share, g.label].find(function (t) { return t.length * 7.6 < o.w - 16; }) || clip(g.label, o.w);
        marks.push(h("text", { key: "t" + g.key, x: o.x + 10, y: o.y + 14, className: "bb-tm-head" }, head));
        squarify(g.kids, o.x + 2, o.y + 24, o.w - 4, o.h - 26).forEach(function (k) { block(g.key + "|" + k.it.key, k.x, k.y, k.w, k.h, k.it.label, k.it.value, g.i, k.it.skey); });
      } else block(g.key, o.x, o.y, o.w, o.h, g.label, g.value, g.i, null);
    });
    var tip = hov[0];
    return h("div", { className: "bb-chart bb-treemap" },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H }, onPointerLeave: function () { hov[1](null); } },
        W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg", "aria-label": props.ariaLabel || "Treemap. Each block is sized by its share of the total. The table lists every figure." }, marks) : null,
        h(Tip, { show: !!tip && W, x: tip ? tip.x : 0, y: tip ? tip.y : 0, width: W, title: tip ? tip.title : "", rows: tip ? [{ kind: "box", color: "transparent", value: props.fmt(tip.value), label: tip.share + " of the total" }] : [] })));
  }
  function CalendarHeat(props) {
    var React = R();
    var wm = useWidth(), wrapRef = wm[0], W = wm[1], hov = React.useState(null);
    var to = startOfDay(props.to), from = startOfDay(props.from);
    var first = new Date(to); first.setDate(first.getDate() - 370); if (from > first) first = new Date(from);
    first.setDate(first.getDate() - ((first.getDay() + 6) % 7));
    var byKey = {}; props.days.forEach(function (d) { byKey[d.key] = d; });
    var maxV = Math.max.apply(null, props.days.map(function (d) { return d.value || 0; }).concat([1]));
    var weeks = Math.ceil(((to - first) / 864e5 + 1) / 7), mL = 40, mT = 22;
    var cs = Math.max(8, Math.min(22, Math.floor((W - mL - 4) / Math.max(1, weeks)) - 3)), gap = 3, cells = [], months = [];
    for (var d = new Date(first), i = 0; d <= to; d.setDate(d.getDate() + 1), i++) {
      if (d < from) continue;
      var k = iso(d), wk = Math.floor(i / 7), wd = (d.getDay() + 6) % 7, rec = byKey[k], v = rec ? rec.value : 0;
      var x = mL + wk * (cs + gap), y = mT + wd * (cs + gap), lvl = v > 0 ? Math.min(4, Math.ceil(v / maxV * 4)) : 0;
      if (d.getDate() <= 7 && wd === 0) months.push(h("text", { key: "m" + k, x: x, y: mT - 8, className: "bb-tick" }, MONTHS[d.getMonth()]));
      (function (k, x, y, v, rec, label) {
        cells.push(h("rect", { key: k, x: x, y: y, width: cs, height: cs, rx: 3, className: cx("bb-cal-cell", "bb-cal-" + lvl), style: rec && props.onSelect ? { cursor: "pointer" } : undefined,
          onPointerEnter: function () { hov[1]({ x: x + cs / 2, y: y + cs + 4, title: label, value: v }); },
          onClick: rec && props.onSelect ? function () { props.onSelect(rec.i); } : undefined }));
      })(k, x, y, v, rec, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][wd] + " " + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear());
    }
    var H = mT + 7 * (cs + gap) + 4, tip = hov[0];
    return h("div", { className: "bb-chart bb-calheat" },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H }, onPointerLeave: function () { hov[1](null); } },
        W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg", "aria-label": props.ariaLabel || "Calendar heatmap: one square per day, darker for a higher figure. The table lists every day." },
          ["Mon", "", "Wed", "", "Fri", "", "Sun"].map(function (l, r) { return l ? h("text", { key: "d" + r, x: mL - 8, y: mT + r * (cs + gap) + cs / 2, dy: "0.32em", textAnchor: "end", className: "bb-tick" }, l) : null; }),
          months, cells) : null,
        h(Tip, { show: !!tip && W, x: tip ? tip.x : 0, y: tip ? tip.y : 0, width: W, title: tip ? tip.title : "", rows: tip ? [{ kind: "box", color: "transparent", value: tip.value ? props.fmt(tip.value) : "Nothing", label: props.valueLabel }] : [] })),
      h("div", { className: "bb-cal-key" }, h("span", null, "Less"), [1, 2, 3, 4].map(function (l) { return h("i", { key: l, className: "bb-cal-" + l }); }), h("span", null, "More"),
        h("i", { className: "bb-cal-0 bb-cal-none" }), h("span", null, "Nothing")));
  }
  function ScatterChart(props) {
    var React = R();
    var wm = useWidth(), wrapRef = wm[0], W = wm[1], H = props.height || 360, hov = React.useState(null);
    var pts = props.points.filter(function (p) { return p.x != null && p.y != null && !isNaN(p.x) && !isNaN(p.y); });
    function span(vals) { var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals), pad = (hi - lo) * 0.06 || Math.abs(hi) * 0.05 || 1; return niceTicks(lo - pad, hi + pad, 5); }
    var xt = pts.length ? span(pts.map(function (p) { return p.x; })) : [0, 1], yt = pts.length ? span(pts.map(function (p) { return p.y; })) : [0, 1];
    var mL = Math.max.apply(null, yt.map(function (t) { return textW(props.fmtY(t)); })) + 16, mR = 16, mT = 26, mB = 46, pw = Math.max(10, W - mL - mR), ph = H - mT - mB;
    function X(v) { return mL + (v - xt[0]) / (xt[xt.length - 1] - xt[0]) * pw; }
    function Y(v) { return mT + ph - (v - yt[0]) / (yt[yt.length - 1] - yt[0]) * ph; }
    function near(e) {
      var box = e.currentTarget.getBoundingClientRect(), mx = e.clientX - box.left, my = e.clientY - box.top, best = null, bd = 400;
      pts.forEach(function (p) { var dd = Math.pow(X(p.x) - mx, 2) + Math.pow(Y(p.y) - my, 2); if (dd < bd) { bd = dd; best = p; } });
      return best;
    }
    var on = hov[0];
    return h("div", { className: "bb-chart bb-scatter" },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H } },
        W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg", "aria-label": props.ariaLabel || "Scatter chart. The table lists every figure.",
            onPointerMove: function (e) { hov[1](near(e)); }, onPointerLeave: function () { hov[1](null); },
            onClick: props.onSelect ? function (e) { var p = near(e); if (p) props.onSelect(p.i); } : undefined, style: props.onSelect ? { cursor: "pointer" } : undefined },
          xt.map(function (t) { return h("g", { key: "x" + t }, h("line", { x1: X(t), x2: X(t), y1: mT, y2: mT + ph, className: "bb-grid" }), h("text", { x: X(t), y: mT + ph + 16, textAnchor: "middle", className: "bb-tick" }, props.fmtX(t))); }),
          yt.map(function (t) { return h("g", { key: "y" + t }, h("line", { x1: mL, x2: mL + pw, y1: Y(t), y2: Y(t), className: t === yt[0] ? "bb-axis" : "bb-grid" }), h("text", { x: mL - 8, y: Y(t), dy: "0.32em", textAnchor: "end", className: "bb-tick" }, props.fmtY(t))); }),
          h("text", { x: 4, y: 12, className: "bb-tick bb-axis-title" }, "↑ " + props.yName),
          h("text", { x: mL + pw, y: H - 6, textAnchor: "end", className: "bb-tick bb-axis-title" }, props.xName + " →"),
          pts.map(function (p) { return h("circle", { key: p.i, cx: X(p.x), cy: Y(p.y), r: on === p ? 7 : 5, className: cx("bb-dot", on === p && "bb-dot-on") }); })) : null,
        h(Tip, { show: !!on && W, x: on ? X(on.x) : 0, y: on ? Y(on.y) + 8 : 0, width: W, title: on ? on.label : "",
          rows: on ? [{ kind: "box", color: "transparent", value: props.fmtX(on.x), label: props.xName }, { kind: "box", color: "transparent", value: props.fmtY(on.y), label: props.yName }] : [] })));
  }
  function BarLineChart(props) {
    var React = R();
    var wm = useWidth(), wrapRef = wm[0], W = wm[1], H = props.height || 300, hov = React.useState(null), idx = hov[0];
    var data = props.data, n = data.length;
    var at = niceTicks(0, Math.max.apply(null, data.map(function (d) { return d.a || 0; }).concat([1])), 4);
    var bv = data.map(function (d) { return d.b; }).filter(function (x) { return x != null && !isNaN(x); });
    var blo = bv.length ? Math.min.apply(null, bv) : 0, bhi = bv.length ? Math.max.apply(null, bv) : 1, bpad = (bhi - blo) * 0.4 || Math.abs(bhi) * 0.05 || 1;
    var bt = niceTicks(blo >= 0 ? Math.max(0, blo - bpad) : blo - bpad, bhi + bpad, 4);
    var mL = Math.max.apply(null, at.map(function (t) { return textW(props.fmtA(t)); })) + 14, mR = Math.max.apply(null, bt.map(function (t) { return textW(props.fmtB(t)); })) + 14;
    var mT = 30, mB = 26, pw = Math.max(10, W - mL - mR), ph = H - mT - mB, band = pw / Math.max(1, n), bw = Math.min(40, band * 0.6);
    function YA(v) { return mT + ph - v / at[at.length - 1] * ph; }
    function YB(v) { return mT + ph - (v - bt[0]) / (bt[bt.length - 1] - bt[0]) * ph; }
    var step = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(pw / 64))));
    var line = data.map(function (d, i) { return d.b == null ? null : (mL + (i + 0.5) * band) + "," + YB(d.b); }).filter(Boolean).join(" ");
    var last = data.length - 1;
    return h("div", { className: "bb-chart bb-barline" },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H }, onPointerLeave: function () { hov[1](null); } },
        W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg", "aria-label": props.ariaLabel || ("Bars for " + props.aName + " on the left scale, a line for " + props.bName + " on the right scale. The table lists every figure.") },
          at.map(function (t) { return h("g", { key: "a" + t }, h("line", { x1: mL, x2: mL + pw, y1: YA(t), y2: YA(t), className: t === 0 ? "bb-axis" : "bb-grid" }), h("text", { x: mL - 8, y: YA(t), dy: "0.32em", textAnchor: "end", className: "bb-tick" }, props.fmtA(t))); }),
          bt.map(function (t) { return h("text", { key: "b" + t, x: mL + pw + 8, y: YB(t), dy: "0.32em", className: "bb-tick" }, props.fmtB(t)); }),
          h("rect", { x: 0, y: 4, width: 12, height: 12, rx: 2, fill: "var(--chart-1)" }), h("text", { x: 18, y: 10, dy: "0.32em", className: "bb-bl-name" }, props.aName),
          h("rect", { x: W - 14 - textW(props.bName, 13) - 18, y: 9, width: 14, height: 3, rx: 1.5, fill: "var(--chart-2)" }), h("text", { x: W - 14, y: 10, dy: "0.32em", textAnchor: "end", className: "bb-bl-name" }, props.bName),
          idx != null ? h("rect", { className: "bb-band-hover", x: mL + idx * band, y: mT, width: band, height: ph }) : null,
          data.map(function (d, i) { var x = mL + i * band + (band - bw) / 2, hh = mT + ph - YA(d.a || 0); return h("g", { key: i }, hh > 0 ? h("path", { d: barPath(x, YA(d.a || 0), bw, hh, false, true), fill: "var(--chart-1)", className: cx("bb-bar", idx != null && idx !== i && "bb-bar-dim") }) : null,
            i % step === 0 ? h("text", { x: mL + (i + 0.5) * band, y: H - 8, textAnchor: "middle", className: "bb-tick" }, d.label) : null); }),
          h("polyline", { points: line, fill: "none", stroke: "var(--chart-2)", strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }),
          data.map(function (d, i) { return d.b == null ? null : h("circle", { key: "p" + i, cx: mL + (i + 0.5) * band, cy: YB(d.b), r: 4, className: "bb-bl-dot" }); }),
          last >= 0 && data[last].b != null ? h("text", { x: mL + (last + 0.5) * band, y: YB(data[last].b) - 12, textAnchor: "middle", className: "bb-vlabel bb-vlabel-strong" }, props.fmtB(data[last].b)) : null,
          data.map(function (d, i) { return h("rect", { key: "h" + i, className: "bb-hit", x: mL + i * band, y: mT, width: band, height: ph, onPointerEnter: function () { hov[1](i); }, style: props.onSelect ? { cursor: "pointer" } : undefined, onClick: props.onSelect ? function () { props.onSelect(i); } : undefined }); })) : null,
        h(Tip, { show: idx != null && W, x: idx != null ? mL + (idx + 0.5) * band : 0, y: mT, width: W, title: idx != null && data[idx] ? data[idx].label : "",
          rows: idx != null && data[idx] ? [{ kind: "box", color: "var(--chart-1)", value: props.fmtA(data[idx].a), label: props.aName }, { color: "var(--chart-2)", value: props.fmtB(data[idx].b), label: props.bName }] : [] })));
  }
  /* The steps of a waterfall: the first metric, the ones between taken away (or added, adds: true), an Other step for any gap, the last metric. */
  function waterfallSteps(res, v, fields) {
    var ms = [v.measure].concat(v.measures || []), vals = ms.map(function (m) { return mval(res.rows || [], m) || 0; });
    var nm = function (m) { return measureName({ measure: m }, fields); };
    var steps = [{ key: "start", label: nm(ms[0]), value: vals[0], kind: "total" }], run = vals[0];
    ms.slice(1, -1).forEach(function (m, i) { var val = vals[i + 1]; steps.push({ key: "s" + i, label: nm(m), value: Math.abs(val), kind: m.adds ? "plus" : "minus" }); run += m.adds ? val : -val; });
    var end = vals[vals.length - 1], gap = Math.round((run - end) * 100) / 100;
    if (Math.abs(gap) > Math.abs(vals[0]) * 0.001) steps.push({ key: "other", label: "Other", value: Math.abs(gap), kind: gap > 0 ? "minus" : "plus", other: true });
    steps.push({ key: "end", label: nm(ms[ms.length - 1]), value: end, kind: "total" });
    return steps;
  }

  /* ---- Chart batch C: sunburst, radar, bubble chart, bubble map ---- */
  function arcPath(cx, cy, r0, r1, a0, a1) {
    var p = function (r, a) { var t = (a - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
    var lg = a1 - a0 > 180 ? 1 : 0, A = p(r1, a0), B = p(r1, a1), C = p(r0, a1), D = p(r0, a0);
    return "M" + A[0] + " " + A[1] + "A" + r1 + " " + r1 + " 0 " + lg + " 1 " + B[0] + " " + B[1] + "L" + C[0] + " " + C[1] + "A" + r0 + " " + r0 + " 0 " + lg + " 0 " + D[0] + " " + D[1] + "Z";
  }
  function SunburstChart(props) {
    var React = R();
    var wm = useWidth(), wrapRef = wm[0], W = wm[1], H = props.height || 380, hov = React.useState(null);
    var groups = props.groups.filter(function (g) { return g.value > 0; }), total = groups.reduce(function (a, g) { return a + g.value; }, 0) || 1;
    var R1 = Math.max(60, Math.min(W / 2, H / 2) - 8), cx = Math.min(W / 2, R1 + 16), cy = H / 2, r0 = R1 * 0.36, r1 = R1 * 0.66, r2 = R1 * 0.68;
    var nested = groups.some(function (g) { return g.kids && g.kids.length; }), marks = [], a = 0, gap = 0.6;
    function tangent(x, y, ang, label, cls) { var rot = ang < 90 || ang > 270 ? ang : ang - 180; return h("text", { key: "l" + label + ang, x: x, y: y, textAnchor: "middle", dy: "0.32em", className: cls, transform: "rotate(" + rot + " " + x + " " + y + ")" }, label); }
    groups.forEach(function (g) {
      var w = g.value / total * 360, fill = SLOTVAR(g.slot), inner = nested ? r1 : R1;
      marks.push(h("path", { key: "g" + g.key, d: arcPath(cx, cy, r0, inner, a + gap, a + w - gap), fill: fill, className: "bb-sb-part", style: props.onSelect ? { cursor: "pointer" } : undefined,
        onPointerEnter: function () { hov[1]({ x: cx, y: 8, title: g.label, value: g.value, share: Math.round(g.value / total * 100) + "% of the total" }); }, onClick: props.onSelect ? function () { props.onSelect(g.i, null); } : undefined }));
      var mid = (a + w / 2 - 90) * Math.PI / 180, rm = (r0 + inner) / 2;
      if (w * Math.PI / 180 * rm > textW(g.label, 12) + 10) { marks.push(h("text", { key: "n" + g.key, x: cx + rm * Math.cos(mid), y: cy + rm * Math.sin(mid) - 7, textAnchor: "middle", className: "bb-tm-label" }, g.label)); marks.push(h("text", { key: "p" + g.key, x: cx + rm * Math.cos(mid), y: cy + rm * Math.sin(mid) + 9, textAnchor: "middle", className: "bb-tm-value" }, Math.round(g.value / total * 100) + "%")); }
      if (nested && g.kids) {
        var b = a;
        g.kids.filter(function (k) { return k.value > 0; }).forEach(function (k) {
          var kw = k.value / total * 360, km = (b + kw / 2), kr = (r2 + R1) / 2, kt = (km - 90) * Math.PI / 180;
          marks.push(h("path", { key: "k" + g.key + k.key, d: arcPath(cx, cy, r2, R1, b + gap, b + kw - gap), fill: fill, opacity: 0.62, className: "bb-sb-part", style: props.onSelect ? { cursor: "pointer" } : undefined,
            onPointerEnter: function () { hov[1]({ x: cx, y: 8, title: g.label + " · " + k.label, value: k.value, share: Math.round(k.value / (g.value || 1) * 100) + "% of " + String(g.label).toLowerCase() + ", " + Math.round(k.value / total * 100) + "% of the total" }); },
            onClick: props.onSelect ? function () { props.onSelect(g.i, k.skey); } : undefined }));
          var arcLen = kw * Math.PI / 180 * kr, lab = textW(k.label, 11) + 10 < arcLen ? k.label : textW(String(k.label).split(" ")[0], 11) + 10 < arcLen ? String(k.label).split(" ")[0] : "";
          if (lab) marks.push(tangent(cx + kr * Math.cos(kt), cy + kr * Math.sin(kt), km, lab, "bb-tm-label bb-tm-small"));
          b += kw;
        });
      }
      a += w;
    });
    var tip = hov[0];
    return h("div", { className: "bb-chart bb-sunburst" },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H }, onPointerLeave: function () { hov[1](null); } },
        W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg", "aria-label": props.ariaLabel || "Sunburst chart. The table lists every figure." }, marks,
          h("text", { x: cx, y: cy - 8, textAnchor: "middle", className: "bb-sb-total" }, props.fmt(total)), h("text", { x: cx, y: cy + 14, textAnchor: "middle", className: "bb-tick" }, props.totalLabel || "total")) : null,
        h(Tip, { show: !!tip && W, x: Math.min(W - 40, cx * 2 + 20), y: 8, width: W, title: tip ? tip.title : "", rows: tip ? [{ kind: "box", color: "transparent", value: props.fmt(tip.value), label: tip.share }] : [] })),
      h(ChartLegend, { items: groups.map(function (g) { return { key: g.key, label: g.label, color: SLOTVAR(g.slot), kind: "box" }; }) }));
  }
  /* Radar: each spoke runs from 0 to the best value on it (the largest, or for a lower-is-better metric the smallest, turned round). */
  function RadarChart(props) {
    var React = R();
    var wm = useWidth(), wrapRef = wm[0], W = wm[1], H = props.height || 400, hov = React.useState(null), hid = React.useState({});
    var ms = props.metrics, things = props.things, k = ms.length;
    var best = ms.map(function (m, j) { var vs = things.map(function (t) { return t.values[j]; }).filter(function (x) { return x != null && x > 0; }); return vs.length ? (m.better === "lower" ? Math.min.apply(null, vs) : Math.max.apply(null, vs)) : null; });
    function sc(v, j) { if (v == null || !best[j]) return 0; return ms[j].better === "lower" ? (v > 0 ? best[j] / v : 0) : v / best[j]; }
    var cx = Math.min(W, 680) / 2, cy = H / 2 + 4, Rr = Math.max(40, Math.min(cx - 130, H / 2 - 44));
    function pt(j, f) { var a = (j * 360 / k - 90) * Math.PI / 180; return [cx + Rr * f * Math.cos(a), cy + Rr * f * Math.sin(a)]; }
    var grid = [0.25, 0.5, 0.75, 1].map(function (f) { return h("polygon", { key: "g" + f, points: ms.map(function (m, j) { return pt(j, f).join(","); }).join(" "), className: "bb-radar-grid" }); });
    var spokes = ms.map(function (m, j) { var e = pt(j, 1), l = pt(j, 1 + 30 / Rr), c = Math.cos((j * 360 / k - 90) * Math.PI / 180), an = Math.abs(c) < 0.3 ? "middle" : c > 0 ? "start" : "end";
      return h("g", { key: "s" + j }, h("line", { x1: cx, y1: cy, x2: e[0], y2: e[1], className: "bb-radar-grid" }),
        h("text", { x: l[0], y: l[1] - 7, textAnchor: an, className: "bb-radar-name" }, m.name),
        h("text", { x: l[0], y: l[1] + 9, textAnchor: an, className: "bb-tick" }, best[j] == null ? "" : (m.better === "lower" ? "lowest " : "highest ") + m.fmt(best[j]) + (m.better === "lower" ? " · turned round" : ""))); });
    var shapes = things.filter(function (t) { return !hid[0][t.key]; }).map(function (t) {
      var col = SLOTVAR(t.slot), pts = ms.map(function (m, j) { return pt(j, sc(t.values[j], j)); });
      return h("g", { key: t.key }, h("polygon", { points: pts.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: col, strokeWidth: 2, strokeLinejoin: "round" }),
        pts.map(function (p, j) { return h("circle", { key: j, cx: p[0], cy: p[1], r: 4, fill: col, className: "bb-radar-dot", style: props.onSelect ? { cursor: "pointer" } : undefined,
          onPointerEnter: function () { hov[1]({ x: p[0], y: p[1] + 8, title: t.label, value: ms[j].fmt(t.values[j]), label: ms[j].name, color: col }); }, onClick: props.onSelect ? function () { props.onSelect(t.i, null); } : undefined }); }));
    });
    var tip = hov[0];
    return h("div", { className: "bb-chart bb-radar" },
      h(ChartLegend, { items: things.map(function (t) { return { key: t.key, label: t.label, color: SLOTVAR(t.slot), kind: "box" }; }), hidden: hid[0], onToggle: function (key) { var n = Object.assign({}, hid[0]); n[key] = !n[key]; hid[1](n); } }),
      h("div", { className: "bb-radar-wrap" },
        h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H }, onPointerLeave: function () { hov[1](null); } },
          W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg", "aria-label": props.ariaLabel || "Radar chart. Each spoke runs from 0 to the best value on it. The table lists every figure." }, grid, spokes, shapes) : null,
          h(Tip, { show: !!tip && W, x: tip ? tip.x : 0, y: tip ? tip.y : 0, width: W, title: tip ? tip.title : "", rows: tip ? [{ kind: "box", color: tip.color, value: tip.value, label: tip.label }] : [] })),
        h("p", { className: "bb-radar-note" }, "Each spoke runs from 0 to the best value on it, because the metrics are in different units. Compare along a spoke, not one spoke with another." + (ms.some(function (m) { return m.better === "lower"; }) ? " Lower-is-better metrics are turned round: further out is always better." : ""))));
  }
  function BubbleChart(props) {
    var React = R();
    var wm = useWidth(), wrapRef = wm[0], W = wm[1], H = props.height || 380, hov = React.useState(null);
    var pts = props.points.filter(function (p) { return p.x != null && p.y != null && !isNaN(p.x) && !isNaN(p.y); });
    var smax = Math.max.apply(null, pts.map(function (p) { return p.s || 0; }).concat([1])), RM = props.each ? 14 : 32;
    function rad(v) { return Math.max(2, RM * Math.sqrt(Math.max(0, v || 0) / smax)); }
    function span(vals) { var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals), pad = (hi - lo) * 0.12 || Math.abs(hi) * 0.05 || 1; return niceTicks(lo - pad, hi + pad, 5); }
    var xt = pts.length ? span(pts.map(function (p) { return p.x; })) : [0, 1], yt = pts.length ? span(pts.map(function (p) { return p.y; })) : [0, 1];
    var labelW = props.each ? 0 : Math.max.apply(null, pts.map(function (p) { return textW(p.label, 13); }).concat([0]));
    var mL = Math.max.apply(null, yt.map(function (t) { return textW(props.fmtY(t)); })) + 16, mR = Math.min(160, labelW + 12), mT = 26, mB = 46, pw = Math.max(10, W - mL - mR), ph = H - mT - mB;
    function X(v) { return mL + (v - xt[0]) / (xt[xt.length - 1] - xt[0]) * pw; }
    function Y(v) { return mT + ph - (v - yt[0]) / (yt[yt.length - 1] - yt[0]) * ph; }
    var on = hov[0], sorted = pts.slice().sort(function (a, b) { return (b.s || 0) - (a.s || 0); });
    var keyVals = niceTicks(0, smax, 3).filter(function (v) { return v > 0; }).slice(-3);
    return h("div", { className: "bb-chart bb-bubble" },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H }, onPointerLeave: function () { hov[1](null); } },
        W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg", "aria-label": props.ariaLabel || "Bubble chart. The table lists every figure." },
          xt.map(function (t) { return h("g", { key: "x" + t }, h("line", { x1: X(t), x2: X(t), y1: mT, y2: mT + ph, className: "bb-grid" }), h("text", { x: X(t), y: mT + ph + 16, textAnchor: "middle", className: "bb-tick" }, props.fmtX(t))); }),
          yt.map(function (t) { return h("g", { key: "y" + t }, h("line", { x1: mL, x2: mL + pw, y1: Y(t), y2: Y(t), className: t === yt[0] ? "bb-axis" : "bb-grid" }), h("text", { x: mL - 8, y: Y(t), dy: "0.32em", textAnchor: "end", className: "bb-tick" }, props.fmtY(t))); }),
          h("text", { x: 4, y: 12, className: "bb-tick bb-axis-title" }, "↑ " + props.yName),
          h("text", { x: mL + pw, y: H - 6, textAnchor: "end", className: "bb-tick bb-axis-title" }, props.xName + " →"),
          sorted.map(function (p) { var r = rad(p.s); return h("g", { key: p.i },
            h("circle", { cx: X(p.x), cy: Y(p.y), r: r, fill: props.each ? "var(--chart-1)" : SLOTVAR(p.slot), className: cx("bb-bubble-dot", on === p && "bb-dot-on"), style: props.onSelect ? { cursor: "pointer" } : undefined,
              onPointerEnter: function () { hov[1](p); }, onClick: props.onSelect ? function () { props.onSelect(p.i); } : undefined }),
            props.each ? null : h("text", { x: X(p.x) + r + 6, y: Y(p.y), dy: "0.32em", className: "bb-bl-name" }, p.label)); })) : null,
        h(Tip, { show: !!on && W, x: on ? X(on.x) : 0, y: on ? Y(on.y) + 10 : 0, width: W, title: on ? on.label : "",
          rows: on ? [{ kind: "box", color: "transparent", value: props.fmtX(on.x), label: props.xName }, { kind: "box", color: "transparent", value: props.fmtY(on.y), label: props.yName }, { kind: "box", color: "transparent", value: props.fmtS(on.s), label: props.sName }] : [] })),
      h("div", { className: "bb-sizekey" }, h("b", null, "Size: " + props.sName), keyVals.map(function (v) { var r = rad(v); return h("span", { key: v }, h("svg", { width: 2 * r + 4, height: 2 * r + 4, "aria-hidden": true }, h("circle", { cx: r + 2, cy: r + 2, r: r, className: "bb-sizekey-ring" })), props.fmtS(v)); })));
  }
  /* Outline of Great Britain: Natural Earth (public domain) 1:10m, simplified; rings of [lng, lat] x100, delta-encoded. */
  var GB_OUTLINE = "-267,5162 -4,-3 -15,-4 -8,-1 -4,2 -4,-3 -7,-2 -5,-5 -3,-1 1,-2 -2,-3 -4,0 -7,-2 -25,2 -12,8 -4,-1 -4,2 -3,7 -7,6 -15,-1 -1,-2 2,-3 -5,-1 -2,2 -2,-1 -5,1 -5,-3 -3,1 -1,-1 -8,2 -1,1 2,1 -1,4 3,0 2,3 0,-2 2,-1 13,2 2,4 -4,-2 -9,3 -11,-1 -7,5 7,0 -5,1 -1,2 1,1 -1,2 -3,-3 -4,1 1,-2 -3,-1 -11,0 -8,-1 -3,-1 -3,-7 -3,1 -2,-1 -10,-1 -8,-4 -8,2 -3,1 1,1 -1,2 -7,2 8,0 0,1 5,0 15,2 -3,3 -1,2 5,4 -10,-2 2,-1 0,-2 2,-1 -2,-2 -8,-1 -16,1 -2,-1 1,-1 -2,-1 0,2 -7,2 4,1 10,4 -1,8 -10,2 -9,-2 1,1 1,5 6,0 3,2 8,2 3,2 0,2 2,0 -1,2 1,1 5,0 6,-2 5,1 -1,1 8,-1 0,3 6,1 6,5 5,-1 0,3 3,1 13,0 14,7 6,1 11,6 6,5 4,6 2,6 2,4 0,4 4,-1 7,3 0,1 -3,0 -7,-2 -7,6 0,3 1,2 5,3 0,2 7,3 -6,-1 -10,8 0,2 3,1 -1,6 7,3 -2,1 -2,-2 -2,2 -3,-1 -8,0 -11,-3 -9,0 -5,-4 -2,-2 1,-3 -3,-1 -8,3 -3,-2 -13,-1 2,4 14,10 8,1 16,9 2,8 2,-1 14,12 6,1 5,0 9,3 15,3 -5,5 7,-2 4,0 5,-3 12,0 23,6 8,-1 20,-11 1,5 -10,10 -1,1 13,5 5,-2 7,-11 6,-2 13,2 0,2 5,2 -6,-1 -4,-2 -13,3 -5,4 -12,17 8,9 12,9 -9,0 -3,1 -3,2 0,3 1,8 -2,3 4,2 11,2 2,0 3,2 -1,1 3,2 1,2 -7,-2 -2,4 6,4 5,2 1,2 -5,7 4,2 1,4 -2,-3 -8,-3 -4,-4 -6,1 -2,3 1,1 -1,1 -3,1 -1,-6 -6,-5 -2,-1 0,-4 -4,3 -6,2 1,3 -2,3 3,1 1,8 -1,0 -2,-4 1,-2 -8,-1 -10,9 0,7 -3,0 -4,4 -15,12 4,6 3,7 5,8 7,4 0,4 5,8 4,2 4,-1 5,1 -6,2 4,2 7,1 9,-2 10,2 -7,0 0,1 7,2 -3,0 -8,-1 -37,2 -3,-1 -4,2 -1,-3 1,-3 -1,-6 -14,0 -2,-2 -7,1 1,-1 -2,0 -1,1 1,1 1,-1 -1,2 -2,-2 0,-2 -2,-1 3,-1 0,-1 -14,-5 -4,0 -4,1 0,4 -1,1 -3,-2 1,-3 -4,-1 -5,2 -4,4 1,4 -4,-3 -3,0 -9,3 -3,3 -1,1 -3,-4 3,-4 4,-1 2,-3 -2,-2 2,-1 -2,-2 1,-4 -3,-2 -12,2 -10,7 -18,6 -2,3 -6,1 -5,-2 -5,-4 2,-4 5,-7 2,-1 0,-4 1,-2 -10,3 0,7 -3,1 -1,3 -3,1 -13,10 -2,7 1,6 5,1 1,1 5,-5 -1,-4 2,-2 4,-1 1,1 1,2 -6,9 0,2 4,9 14,8 3,6 1,5 6,4 2,4 10,4 3,5 -3,4 -4,0 2,2 0,3 -2,2 -13,3 1,1 -11,6 6,5 -2,6 -1,7 0,3 4,3 5,1 13,-3 16,-1 3,1 -19,3 -6,4 -7,3 -3,5 -1,0 0,-2 6,-7 -2,-1 -5,1 -2,3 0,5 4,5 8,7 0,2 -10,-10 -3,1 -1,5 -3,0 3,-9 -2,-3 2,-6 -7,1 5,-4 -7,-9 -6,1 -3,8 -5,5 -2,-1 5,-7 0,-3 -8,4 -1,3 -3,-5 -3,-3 4,-6 -10,2 -4,6 2,5 -2,4 14,12 10,3 6,7 10,3 2,3 -5,-3 -9,-2 -4,-5 -13,-5 -8,-7 -3,-1 -3,-4 -6,0 -2,2 -1,-8 3,0 4,-8 -2,0 8,-6 1,-3 -2,-2 -5,-1 -6,-4 -2,-6 -2,-1 1,-1 0,-2 2,-2 0,-1 -3,-1 1,-2 -3,-3 0,-4 -1,0 -4,-5 -3,0 4,-2 4,-4 -1,-1 -10,-5 -6,0 -5,-1 -4,0 -1,1 -2,7 1,2 7,5 0,6 1,3 -1,2 5,8 0,2 -1,1 5,3 3,4 9,5 5,6 -14,-9 -1,0 0,2 -5,2 -2,5 11,8 -10,-4 -1,0 -2,3 11,9 2,3 -6,-2 0,-1 -5,-3 -1,-4 -2,0 1,4 12,12 5,-1 -3,4 5,6 -3,-1 -7,-4 6,8 -1,1 7,3 -2,1 -8,-2 -1,2 4,7 2,1 4,0 5,1 -9,0 3,4 3,1 2,3 14,1 11,0 9,6 6,5 -14,-10 -15,1 -3,-1 -1,0 -2,4 -5,-3 -1,1 4,6 7,-2 12,4 -12,-3 -5,1 5,7 6,4 -2,1 10,3 7,-1 15,4 -16,-2 -8,2 1,2 8,4 3,4 -11,-6 -4,-5 -7,-2 -26,-16 -8,-3 -1,1 -8,3 2,3 -4,-3 -7,1 -14,7 -1,2 8,1 9,-2 1,0 -4,2 0,1 11,4 11,-2 11,2 -12,-1 -9,2 -15,-4 -6,2 -14,1 -6,-2 -5,1 -3,3 6,4 15,0 5,2 3,0 10,-3 -1,2 -3,1 5,0 4,1 4,-1 -7,3 -2,2 12,1 7,3 -3,1 -4,-3 -5,1 4,3 -18,0 7,1 -3,2 6,9 9,1 5,-4 5,0 11,2 -11,-1 -6,2 1,3 -6,0 -5,2 7,6 7,1 9,-3 16,1 -2,1 -12,-1 -5,2 -9,3 5,6 -1,1 6,4 4,0 9,-5 4,1 -5,2 -4,3 6,4 -3,0 -4,-2 -7,-2 -8,1 -6,-1 -1,2 3,3 5,2 1,-1 3,0 11,3 4,2 1,3 -2,0 -9,-6 -8,1 3,2 -2,3 -8,-6 -7,-1 -3,0 -2,4 2,1 -2,2 2,2 -5,1 -1,4 2,3 0,4 2,0 -1,2 2,0 17,-7 1,0 -1,2 14,1 -8,2 -7,-2 -3,3 1,1 -4,0 -4,5 -5,1 0,2 3,2 -1,2 6,1 4,-2 1,2 -3,2 -10,1 1,6 -1,3 3,4 5,0 5,-1 2,-7 5,-2 -2,2 4,0 0,4 -6,5 1,1 -1,1 4,3 2,-1 4,0 -1,-3 7,-3 3,-1 2,5 2,1 20,-6 -10,5 -7,2 0,2 2,-1 0,1 7,-3 4,1 6,-2 8,-3 5,-4 -3,4 -12,5 3,2 -1,2 -9,2 -7,3 1,1 -2,1 -6,0 2,2 -4,3 2,2 4,-1 2,-2 3,1 4,-1 2,2 -1,3 1,1 -2,0 6,2 -6,1 0,1 -3,1 1,2 -3,1 -4,3 0,2 10,-2 8,2 4,-1 4,2 6,-2 7,0 7,-3 -5,3 5,1 -8,1 -4,-1 -5,2 -7,7 2,0 -1,2 2,5 8,-3 4,0 -3,1 -1,2 -4,0 1,1 -2,1 6,1 5,-1 -11,5 0,2 8,3 2,8 2,1 15,-3 4,-4 -2,-4 3,2 1,7 5,-3 7,-2 -1,-3 -4,-2 -5,-6 15,7 3,5 2,1 13,-3 0,-3 -2,-1 -4,-6 6,3 0,2 9,4 3,1 7,-3 -1,1 3,2 5,0 2,2 7,-1 5,4 2,-3 11,0 9,0 11,4 10,2 6,-1 -2,-1 3,-1 8,1 9,-1 1,2 -6,3 3,3 2,0 2,-3 13,1 6,-2 13,0 -3,-5 -8,-8 1,-3 5,0 2,-1 -8,-10 -9,-6 -17,-5 -5,-2 -3,-5 -5,-2 -22,-10 -7,-2 -4,-5 -14,-4 -1,-2 -2,0 0,1 -6,1 0,-2 6,-1 3,-2 -2,-2 0,-2 -6,0 -4,-2 -11,2 -8,-1 -9,5 8,-6 4,0 6,1 6,-3 2,0 -1,2 10,-3 6,2 5,-1 -2,-2 3,0 8,2 4,4 2,-1 -1,-3 -20,-13 -3,0 -1,1 1,1 -2,2 -13,-5 -12,-1 -2,-2 -9,-5 -3,-3 5,1 5,4 13,5 10,-2 9,3 0,-1 -2,-2 -9,-7 1,-1 -6,-1 -2,-1 1,-1 -8,0 0,-1 5,0 -4,-4 5,-1 17,7 -5,3 24,0 16,6 6,1 -3,-2 6,0 -2,3 7,-1 4,2 1,3 8,1 12,0 21,-5 9,1 7,2 16,0 3,-1 7,1 12,-2 1,-1 3,1 7,-1 7,1 3,-1 3,3 9,-2 8,2 13,0 3,-2 4,0 10,-7 2,-5 2,-2 -1,-1 4,-3 -2,0 0,-2 2,-1 -7,-4 -2,-4 -13,-7 -10,-17 3,-3 -14,-14 -1,-3 1,-2 0,-2 -3,-4 -5,-2 -6,-6 -9,-4 -7,-10 0,-3 -2,-3 -11,-5 -2,-2 -6,-2 -4,-3 -2,1 -30,-3 -7,-2 -11,-6 -8,0 3,-2 6,1 34,10 4,-2 4,0 1,-1 -1,-4 -3,-2 3,-1 1,-1 12,-2 10,-5 -7,-5 -16,-4 -8,2 -7,-1 -17,-8 -3,-6 -9,0 -9,-3 -8,-1 -16,3 -9,0 -8,2 -7,4 -2,0 8,-4 4,-4 3,0 2,-2 9,1 18,-3 7,0 3,-1 18,-1 4,-2 14,2 6,4 2,0 -1,2 5,3 19,0 6,-4 -1,-2 5,0 2,1 20,-8 17,-2 1,-2 5,-2 7,-8 13,-10 6,-5 4,1 3,-3 -2,-1 7,0 7,-2 -1,-3 2,-1 -1,-1 3,-2 -1,-1 2,-3 0,-10 3,-5 -1,-4 6,-9 -1,-4 2,-3 2,-4 2,-1 5,-8 5,-3 0,-7 8,-15 5,-3 6,-2 -2,-1 3,-4 -5,-2 1,-1 3,1 2,-2 1,4 4,-3 31,-6 23,-8 4,-3 0,-3 7,-5 3,-7 3,-2 -1,-1 3,-2 9,-3 2,-4 3,-2 16,-5 -9,-3 -4,-2 -2,-4 7,-12 29,-26 1,-3 -1,-3 -3,-2 3,5 -8,3 -3,1 -8,-2 -6,1 -15,10 -29,-3 -3,2 -6,0 -9,-3 4,-1 1,1 6,1 9,-3 4,1 18,2 3,0 9,-9 9,-4 5,-1 15,-8 5,-1 2,-4 8,-5 9,-16 2,-8 -2,-6 -18,-8 -8,-7 -6,-3 -1,-2 10,0 6,-3 8,-6 8,0 5,-3 0,2 6,5 4,9 9,4 10,0 -1,1 3,1 15,-2 13,-2 4,1 -4,1 31,-4 12,-4 24,-11 6,-5 5,-10 0,-10 2,-4 -9,-17 -5,-5 0,-7 -5,-12 -9,-3 -2,1 -1,-3 -13,-9 -6,5 -11,4 3,-3 8,-2 0,-2 -7,-1 -6,2 -7,-2 21,0 0,-2 -8,-5 7,-2 2,2 -1,-4 -11,-5 -11,-1 -2,0 -6,6 -2,-3 -7,-3 -2,-3 -3,-2 -7,1 -7,-2 5,-1 1,-2 17,5 2,-1 -1,-2 1,-3 -2,-4 -2,-2 4,0 -3,-3 -15,-6 -12,1 -8,-3 -5,1 -6,-1 -3,-4 -5,-2 7,1 2,2 6,1 17,-1 2,-3 -8,-1 -8,-3 3,-2 12,-1 -1,3 0,1 3,0 4,-6 21,-1 12,2 32,2 3,-1 -2,-4 -1,-1 -4,0 3,-11 -3,-7 -2,-2 -13,-3 -6,-2 -10,-2 -10,-8 1,-6 -3,-1 -15,3 -4,-1 -10,-6 -4,-1 -25,-4 -10,-7 -15,1 -4,2 -25,5 -6,-1 -4,1 -13,-3 -17,0 -16,-3 -3,1 -1,-1 0,-2 -2,-2 -12,5 5,3 -5,2 -2,-1 1,2 -2,0 -8,0 -4,-6 -2,0 -2,1 3,5 -9,0 3,-2 0,-3 -2,-1 -15,6 -4,3 -13,5 15,-9 0,-3 -10,-1 1,-2 -8,-1 -3,0 -4,-4 -13,2 -8,-2 -9,1 -8,-4 -1,2 -7,1 -2,2 -4,-4 4,1 4,-3 5,0 0,-3 2,-1 -4,-2 1,-2 -12,0 -8,2 -24,3 -4,-1 -2,-3 0,-2 3,-3 -2,-3 -1,4 -2,2 -21,10 -17,4 -10,-1 -4,-1 -6,0 -7,-3 -4,1 -9,-2 -4,-3 -7,-2 -5,1 -5,5 0,-1 4,-6 -5,-4 -2,-5 1,-6 -4,0 -3,-3 3,-2 4,-1 -1,-2 -2,0 -1,-3 -1,-1 -3,2 -1,-3 -5,-2 -2,-4 0,-4 -1,-1 -6,-1 -5,1 -2,-1 -17,11 -6,-2 -4,0 -1,1 1,1 -5,2 -1,1 1,2 -6,1 -2,4 3,4 -4,0 -4,-2 2,-2 -1,-2 -6,0 2,-2 5,1 3,-1 -4,-1 5,-1 -2,-2 1,-2 -2,0 -4,4 -9,1 -4,0 -11,-4 -18,-1 -2,2 -7,-2 1,-2 -3,-2 0,-2 -1,-2 -6,-1 -10,-3 -5,-6 -2,5 -3,1 -1,-4 2,-2 -4,-1 -1,-2 -3,-1 5,-1 1,-3 -4,-5 -5,0 -4,-5 -5,3 -1,4 -5,5 -17,5 -7,-2 0,-3 -4,-2 -9,-2 -3,1 -2,3 3,2 -2,3 2,3 18,6 2,0 5,-3 2,1 3,4 7,1 17,10 0,5 10,3 3,11 7,2 2,-4 1,1 8,-2 -8,4 0,4 13,1 4,4 0,3 9,4 2,3 6,3 3,4 -1,9 4,7 -1,4 21,-1 11,8 -5,7 5,0 0,1 -2,3 8,2 33,3 3,1 36,-4 4,-2 33,2 3,1 1,-1 -2,-1 2,-1 2,3 -1,9 -1,1 3,0 3,5 -2,1 3,2 3,-1 12,9 8,2 11,11 3,1 2,4 10,7 7,2 0,2 -1,1 0,-2 -2,-1 -6,-1 -4,-3 -6,-3 -9,-6|-108,5071 2,-3 -10,-3 -1,-5 -11,-2 -22,9 -5,-1 -2,0 2,3 4,2 9,2 0,-1 2,0 8,5 21,-4 3,-2|91,5141 3,-3 -3,-2 -12,1 -3,2 -3,2 2,4 16,-4|-458,5327 2,-2 -1,-1 -6,4 -4,0 -2,3 2,1 4,0 3,-1 2,-4|-410,5331 6,-1 -6,-5 -10,-3 -2,-2 0,-2 -12,-5 -7,0 0,3 2,2 -1,1 -5,-3 -4,2 0,1 -1,2 -7,7 1,8 -1,3 2,1 12,3 10,-1 5,-2 1,-3 3,-1 0,-2 4,-4 6,0 2,2 2,-1|-507,5551 -2,-1 1,-4 -1,-1 -7,-2 -10,2 -8,3 -2,5 2,2 -6,6 2,6 6,4 3,0 -1,1 10,-1 5,-6 3,-4 -2,-2 4,-2 1,-3 -3,0 0,-2 5,-1|-503,5575 2,-2 -2,-1 -2,3 -6,3 -3,6 -4,2 -2,5 3,1 9,-4 1,-2 2,-1 3,-4 1,-4 -2,-2|-603,5573 1,-5 -4,-2 0,1 -7,-4 -9,0 -1,-3 -6,-2 -2,0 -1,5 8,3 -4,4 -4,2 0,1 7,5 -5,1 -5,-2 -4,-5 -7,-5 -3,0 -1,1 1,4 -1,0 5,6 -3,1 2,1 1,5 12,4 1,0 -2,-4 3,-3 -1,3 2,2 16,7 2,-1 2,-13 5,-3 -1,-3 3,-1|-620,5610 2,0 0,2 4,1 1,-2 -4,-3 -1,-4 -1,0 -8,0 7,6|-580,5611 8,4 3,0 0,-4 -5,-3 -15,-19 -6,-3 -1,-6 -7,0 -3,1 -2,3 -1,6 1,2 8,3 8,1 3,2 -9,-1 -2,2 1,2 7,5 5,1 7,4|-563,5626 2,0 -1,-2 -2,-5 -3,3 4,4|-616,5647 -8,0 -2,1 2,2 2,0 6,-3|-682,5654 8,1 1,-2 -1,-1 -6,-1 -1,-1 -6,-2 -2,-2 1,-2 -2,0 -6,2 -3,4 17,4|-569,5643 3,-3 -4,-1 -2,2 -2,0 -1,-2 -3,-2 0,0 7,1 1,0 -2,-3 -13,-4 -3,2 3,1 0,1 -2,1 -3,-1 -1,-2 -15,-4 -4,1 -5,-2 -9,0 -2,-1 -2,-1 -7,3 -2,3 1,2 7,1 4,-4 2,2 -2,0 6,0 10,2 7,3 -13,-2 -5,1 0,2 4,2 2,3 12,2 2,2 -2,2 -11,-2 -6,4 -10,1 -5,2 5,2 -3,4 6,1 3,-1 1,2 7,2 9,-1 0,-2 3,0 6,-8 1,-1 11,-1 2,-1 4,1 3,-3 5,0 3,-4 3,0 0,-2 -4,0|-646,5668 -4,-5 -3,0 -9,-6 -5,1 -1,-2 -2,3 5,1 6,5 8,4 5,0 1,0 -1,-1|-739,5701 2,-3 -3,0 -6,-4 -10,1 3,3 2,1 -2,2 7,2 1,3 4,-2 -3,-2 5,-1|-632,5706 7,-3 -2,-2 3,0 -2,-4 -2,-2 -6,-1 -4,3 -8,3 6,4 8,2|-596,5728 -5,2 0,2 2,1 6,-2 1,-2 -4,-1|-725,5733 4,-3 2,1 -4,-4 -3,-3 -9,0 8,-2 1,-4 -1,-3 -8,0 7,0 6,-3 -2,-2 -8,1 -3,-1 -3,2 -4,6 1,4 -3,1 -1,1 6,7 -4,8 8,2 9,-4 -4,0 8,-3 -5,0 -10,5 -2,-1 2,-3 5,0 3,-2 4,0|-726,5748 0,-1 2,1 4,-2 -6,-1 0,-1 5,-1 -8,-2 -11,2 0,3 3,3 11,-1|-606,5735 -2,2 2,8 4,1 -2,3 4,0 -1,2 2,0 1,-1 -4,-8 0,-3 3,-4 -6,-2 -2,0 1,2|-713,5765 5,0 1,-2 -3,-2 -7,3 -5,0 0,-1 2,0 0,-2 3,0 1,-2 6,0 -3,-2 -11,-2 -2,2 -5,-2 0,-1 17,1 1,-1 -3,-3 -13,0 -6,3 3,1 -12,3 -2,-1 -8,3 2,1 4,5 9,0 -2,-1 1,-1 9,5 -2,-3 5,-1 2,0 -2,1 10,3 1,-2 -2,-1 6,-1|-656,5735 -2,-1 -11,2 -3,2 -1,4 -4,1 -1,3 6,0 -3,3 3,2 7,-5 4,-2 0,2 1,1 -3,3 2,1 5,-1 -4,4 -5,1 2,3 -1,3 7,-3 1,-2 10,-5 4,1 -2,-3 4,3 9,-6 -1,4 -7,5 3,4 -4,1 0,1 -2,4 5,1 3,4 3,0 16,-11 2,-11 -2,-5 -4,-4 6,2 1,-1 -2,-3 0,-1 4,-3 -5,-2 8,0 3,-1 -4,-2 7,1 10,-3 2,-2 2,2 5,0 5,2 12,-1 -1,-3 0,-2 -7,-5 -5,0 -2,-5 -5,-2 -8,-6 -8,-1 -2,1 0,2 3,2 0,2 1,2 5,4 10,3 -15,-2 -1,3 -4,3 2,-3 -3,-3 1,-1 -5,-3 -4,7 -1,-1 -4,1 2,-1 -2,-1 -14,-2 4,4 -7,-1 -3,3 3,2 -6,0 -5,4 -2,3 6,2 8,-3 3,0 -1,1 -9,4 -5,0 1,1 -2,1 1,0 -2,2 1,1 -6,-2 1,2 -1,2 -4,-3 1,-4|-687,5822 1,0 -2,2 0,2 2,-1 5,-2 2,-2 -8,1|-695,5774 -3,-1 -15,10 3,1 2,-3 9,5 8,1 -5,3 8,1 5,-1 -4,2 3,2 -17,2 -3,0 0,2 -3,-1 -4,2 6,2 -1,2 12,2 -12,-1 1,1 2,0 -2,1 2,2 -5,-2 -3,4 0,1 -2,1 4,5 -2,1 9,1 -3,1 0,3 2,1 12,-2 -3,-1 1,-1 3,-3 1,-3 3,-3 0,2 -3,4 2,2 7,1 6,-3 3,2 -3,1 -2,3 -2,0 -3,3 1,2 -2,1 10,5 16,3 3,2 18,7 8,5 5,-1 5,-8 -2,-1 -3,-4 5,-2 -8,-4 0,-1 -7,-3 -1,-3 -4,0 2,-2 8,0 8,3 4,1 -2,-3 1,-1 -7,-4 -17,3 3,-5 0,-2 -7,-1 -5,-3 -4,1 -9,-2 4,-1 17,3 4,-5 -3,-1 5,-1 -7,-4 -13,2 1,-2 7,-1 1,-2 -5,-3 -4,0 1,-2 -2,0 -7,4 -1,-1 3,-3 -1,0 -4,1 -4,5 -1,2 2,3 2,2 8,1 -10,0 0,-2 -7,-4 3,-4 6,-3 -2,-1 2,-1 1,-3 -13,2 -2,-2 5,-1 2,-4 -5,0 1,-2 -7,2 -1,0 2,-2 -5,-2 2,-1 -8,-4|-295,5884 6,-1 0,-1 -3,-2 1,-5 -3,-2 -5,3 1,1 -4,4 4,0 1,1 -7,0 9,2|-325,5879 12,2 -3,-2 -5,-1 -9,0 -3,4 -5,3 0,2 -4,0 -1,1 2,3 6,2 10,-3 6,-5 -2,-1 4,-2 -5,-1 -3,-2|-273,5897 2,0 0,-4 -7,-2 -4,-3 -11,2 -5,6 -4,-2 -6,0 1,-1 -3,0 -2,-1 -8,0 -3,1 -1,2 2,4 1,1 -2,4 -2,-1 1,-2 -3,0 1,-3 -3,-3 -3,1 -3,2 -2,4 3,3 -1,5 3,3 4,1 12,0 4,-2 5,0 2,-1 -2,-1 8,-3 -2,0 2,-1 -7,-1 -3,-3 -4,-2 1,0 6,-1 5,3 3,-2 5,1 3,-2 2,1 -1,-2 3,-1 8,2 0,-2 -6,-2 4,-2 3,0 -3,3 7,1|-254,5912 0,-2 3,-1 -2,-1 -7,-1 0,3 -3,1 -2,-1 0,-1 -2,-1 -2,1 2,2 5,1 0,1 -4,2 5,1 -1,-1 5,-1 -2,0 1,-2 4,0|-300,5913 -7,0 -5,3 0,2 2,1 5,1 1,-2 9,0 -3,-2 0,-3 -2,0|-283,5920 5,0 -1,4 1,1 2,0 -1,-1 4,-1 0,-1 -3,-3 0,-3 3,-1 -6,-1 -1,3 -3,1 0,2|-245,5929 4,3 2,-4 -7,0 -4,-5 -1,0 0,2 -7,-3 1,2 -3,0 -6,-3 -2,0 -1,-2 0,1 6,6 4,0 0,2 -2,1 9,2 -6,-4 2,-1 7,3 4,0|-305,5932 -3,1 7,0 5,3 1,-1 -1,-1 0,-1 -3,-1 9,-2 3,-3 3,-1 1,-1 -6,-2 2,3 -8,3 -3,0 2,-2 -5,0 -4,5|-78,6062 2,-1 0,-2 -3,-1 -8,1 1,-2 -2,0 -6,6 12,0 1,-2 3,1|-110,6042 3,2 3,1 -9,-7 1,-1 5,3 0,-4 -10,-1 10,-3 -7,-3 0,-1 5,-1 -6,-2 -4,2 -1,0 1,-2 -3,-1 4,-1 -2,-2 4,2 -3,-5 4,1 1,0 -2,-2 3,-2 -2,0 1,-1 -6,-1 1,-1 -2,-2 2,-1 -1,-1 1,-1 3,-1 -3,-2 -3,0 3,-4 -1,-1 -5,1 1,-4 -3,-4 -1,1 2,-2 -2,-3 2,-1 -2,-2 -1,2 -2,0 1,2 -6,1 -2,1 2,1 0,3 4,0 -3,3 3,0 -1,2 3,3 4,9 -1,2 -2,2 2,2 -4,0 4,7 -2,0 -4,-4 -3,3 -5,2 6,-5 -1,-1 -4,1 -1,-3 -2,0 -2,-2 -5,1 -3,2 2,2 4,1 -3,2 -4,-3 -1,2 -6,-1 -5,1 -3,5 3,3 6,0 5,-2 -1,2 4,-1 -1,1 5,1 1,-1 1,-3 1,1 -1,2 2,0 -1,1 3,1 5,-2 1,-2 2,2 -2,1 2,3 8,1 -8,1 0,3 -3,-2 -3,1 2,3 -6,1 -1,6 -3,-3 -2,1 2,2 -13,-1 1,3 4,0 1,3 2,2 2,0 2,-3 3,-2 4,-1 4,1 -10,3 3,3 4,1 -1,1 1,1 -1,1 5,0 5,-2 1,1 -2,1 1,1 2,2 1,-2 0,-2 -2,-1 1,-3 -4,-3 2,0 -2,0 2,-1 -2,-3 5,0 -2,-2 0,-1 -2,-1 -4,-5 5,1 0,2 2,1 7,0 -6,3 3,1 0,-1 4,3 3,-2 0,-1 2,-1 1,-2 0,0 1,-1 -4,0 -4,-2 4,1 -1,-2 4,1 2,-2 4,4 0,-1|-99,6070 -1,-1 2,-3 -1,-2 -7,2 5,-4 -6,0 6,-4 0,-2 -3,-1 2,-2 0,-3 -8,2 -1,-1 1,-2 -3,1 -4,3 0,12 3,0 1,-3 3,0 -3,4 2,2 -1,3 3,3 1,0 1,-2 3,1 5,0 -1,-3 1,0|-91,6068 -6,1 0,4 2,-1 0,3 2,2 -1,3 7,5 1,-1 0,-3 -3,-2 3,1 3,4 1,1 5,-2 1,-2 -3,0 3,-1 -5,-2 1,-2 -2,0 2,-1 -5,-3 3,-4 -2,0 -7,0|-106,6016 1,0 -2,-5 -5,1 0,4 -2,2 4,0 2,1 2,-3|-92,6039 0,-1 -6,-4 -3,-1 -3,1 2,1 1,2 9,2";
  var gbRings = null;
  function gbOutline() {
    if (gbRings) return gbRings;
    gbRings = GB_OUTLINE.split("|").map(function (r) { var x = 0, y = 0; return r.split(" ").map(function (p) { var d = p.split(","); x += +d[0]; y += +d[1]; return [x / 100, y / 100]; }); });
    return gbRings;
  }
  function BubbleMap(props) {
    var React = R();
    var wm = useWidth(), wrapRef = wm[0], W = wm[1], H = props.height || 420, hov = React.useState(null);
    var pl = props.places;
    if (!pl.length) return h(EmptyState, { compact: true, icon: "map-pin", title: "No places with a location" }, "Give each farm or customer a latitude and longitude.");
    function grow(a, b, mn) { var c = (a + b) / 2, hh = Math.max((b - a) / 2 * 1.4, mn / 2); return [c - hh, c + hh]; }
    var la = grow(Math.min.apply(null, pl.map(function (p) { return p.lat; })), Math.max.apply(null, pl.map(function (p) { return p.lat; })), 0.9);
    var lo = grow(Math.min.apply(null, pl.map(function (p) { return p.lng; })), Math.max.apply(null, pl.map(function (p) { return p.lng; })), 1.8);
    var kk = Math.cos((la[0] + la[1]) / 2 * Math.PI / 180), sx = W / ((lo[1] - lo[0]) * kk), sy = H / (la[1] - la[0]), s = Math.min(sx, sy) || 1;
    var ox = (W - (lo[1] - lo[0]) * kk * s) / 2, oy = (H - (la[1] - la[0]) * s) / 2;
    function P(lat, lng) { return [ox + (lng - lo[0]) * kk * s, oy + (la[1] - lat) * s]; }
    var vmax = Math.max.apply(null, pl.map(function (p) { return p.value || 0; }).concat([1])), on = hov[0];
    function rad(v) { return Math.max(3, 30 * Math.sqrt(Math.max(0, v || 0) / vmax)); }
    return h("div", { className: "bb-chart bb-bmap" },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H }, onPointerLeave: function () { hov[1](null); } },
        W ? h("svg", { width: W, height: H, role: "img", className: "bb-chart-svg bb-bmap-svg", style: { overflow: "hidden" }, "aria-label": props.ariaLabel || "Bubble map: a bubble on each place, sized by the figure. The table lists every figure." },
          h("rect", { x: 0, y: 0, width: W, height: H, className: "bb-bmap-sea" }),
          gbOutline().map(function (r, i) { return h("path", { key: i, d: "M" + r.map(function (c) { return P(c[1], c[0]).map(function (n) { return n.toFixed(1); }).join(","); }).join("L") + "Z", className: "bb-bmap-land" }); }),
          pl.slice().sort(function (a, b) { return (b.value || 0) - (a.value || 0); }).map(function (p) { var c = P(p.lat, p.lng), r = rad(p.value); return h("g", { key: p.i },
            h("circle", { cx: c[0], cy: c[1], r: r, className: cx("bb-bubble-dot bb-bmap-dot", on === p && "bb-dot-on"), style: props.onSelect ? { cursor: "pointer" } : undefined,
              onPointerEnter: function () { hov[1](p); }, onClick: props.onSelect ? function () { props.onSelect(p.i); } : undefined }),
            h("text", { x: c[0] + r + 5, y: c[1], dy: "0.32em", className: "bb-bl-name" }, p.label)); })) : null,
        h(Tip, { show: !!on && W, x: on ? P(on.lat, on.lng)[0] : 0, y: on ? P(on.lat, on.lng)[1] + 10 : 0, width: W, title: on ? on.label : "", rows: on ? [{ kind: "box", color: "transparent", value: props.fmt(on.value), label: props.valueLabel }] : [] })),
      props.missing ? h("p", { className: "bb-hint" }, props.missing + (props.missing === 1 ? " place has" : " places have") + " no location, so they are left off the map. The table lists them.") : null);
  }
  /* A number tile's trend line (2.2): the measure for each hour when the dates are one day, else for each day
     (each week past 90 days), from the first hour or day with data up to now. Null when there are under 2 points. */
  function sparkSeries(rows, view, rng) {
    if (!view.dateField || !rows || !rows.length || !rng || !rng.from || !rng.to) return null;
    var m = view.measure || { agg: "count" }, now = new Date(), from = new Date(rng.from), to = new Date(rng.to);
    var oneDay = iso(from) === iso(to), buckets = {}, keys = [];
    rows.forEach(function (r) {
      var d = dayKey(r[view.dateField]); if (!d) return;
      var k = oneDay ? d.getHours() : Math.floor((new Date(iso(d) + "T00:00:00") - new Date(iso(from) + "T00:00:00")) / 864e5);
      (buckets[k] = buckets[k] || []).push(r);
    });
    var have = Object.keys(buckets).map(Number); if (!have.length) return null;
    var lo = Math.min.apply(null, have), hi;
    if (oneDay) hi = iso(to) === iso(now) ? now.getHours() : 23;
    else hi = Math.floor((new Date(iso(to < now ? to : now) + "T00:00:00") - new Date(iso(from) + "T00:00:00")) / 864e5);
    hi = Math.max(hi, Math.max.apply(null, have));
    var step = !oneDay && hi - lo > 90 ? 7 : 1;
    for (var k = lo; k <= hi; k += step) {
      var rs = []; for (var j = k; j < k + step && j <= hi; j++) if (buckets[j]) rs = rs.concat(buckets[j]);
      var val = rs.length ? mval(rs, m) : (m.ratio ? null : 0); keys.push(val == null ? 0 : val);
    }
    return keys.length > 1 ? keys : null;
  }
  function ViewChart(props) {
    var v = props.view, res = props.result, fields = props.fields, show = v.show || "number";
    var fmt = function (x) { return fmtMeasure(x, v, fields); };
    var data = res.groups.map(function (g, gi) { var o = { group: g.label, value: g.value, prev: g.prev }; res.series.forEach(function (s) { o[s.key] = g[s.key]; }); if (res.groupTargets && res.groupTargets[gi]) o.__target = res.groupTargets[gi].value; return o; });
    var mname = measureName(v, fields);
    var tk = res.groupTargets && !v.splitBy ? { targetKey: "__target", targetLower: !!(v.measure && v.measure.better === "lower"), targetBand: (res.groupTargets.find(Boolean) || {}).band, targetGap: function (val, t) { return tgtGap(val, { value: t }, v, fields); } } : {};
    if (show === "number") {
      var delta = null, trend = null;
      if (res.prevValue != null && res.value != null && res.prevValue !== 0) { var pct = (res.value - res.prevValue) / Math.abs(res.prevValue) * 100; delta = Math.abs(pct).toFixed(Math.abs(pct) < 10 ? 1 : 0) + "%"; trend = pct > 0.05 ? "up" : pct < -0.05 ? "down" : "flat"; }
      var tg = res.target && res.target.value != null ? res.target : null, has = res.count || (v.measure && v.measure.agg === "count");
      var tst = tg && has ? tgtStatus(res.value || 0, tg) : null;
      if (res.cmpTarget) delta = null;
      var noPrev = res.range.previous && res.prevRows && !res.prevRows.length;
      var plab = res.range.previous ? res.range.previous.label : "";
      var hint = res.cmpTarget ? (tg ? (has ? tgtGap(res.value || 0, tg, v, fields) + " vs target " : "Target ") + fmt(tg.value) + (tg.scaled ? " for these dates" : "") : (res.target && res.target.note) || "No target set")
        : noPrev ? "No figures for " + (/^same/i.test(plab) ? "the same dates last year" : "the " + plab.toLowerCase())
        : res.range.previous && res.prevValue != null ? "vs " + fmt(res.prevValue) + ", " + plab.toLowerCase() : res.range.dates;
      return h("div", { className: "bb-viewnum" },
        h("p", { className: "bb-viewnum-value" }, has ? h(AnimatedValue, { value: fmt(res.value || 0) }) : "–",
          delta && !noPrev ? h("span", { className: cx("bb-metric-delta", "bb-tone-text-" + (trend === "flat" ? "neutral" : trend === (v.goodWhen || (v.measure && v.measure.better === "lower" ? "down" : "up")) ? "success" : "danger")) }, trend !== "flat" ? h(Icon, { name: trend === "down" ? "arrow-down" : "arrow-up", size: 14 }) : null, delta) : null,
          tst ? h(TargetTag, { status: tst, title: "Target " + fmt(tg.value) }) : null),
        h("p", { className: "bb-metric-hint" }, hint),
        !res.cmpTarget && tg ? h("p", { className: "bb-metric-hint bb-viewnum-tgt" }, "Target " + fmt(tg.value) + (has ? " · " + tgtGap(res.value || 0, tg, v, fields) : "")) : null,
        !res.cmpTarget && !tg && res.target && res.target.note ? h("p", { className: "bb-metric-hint bb-viewnum-tgt" }, res.target.note) : null,
        v.spark !== false && has && !res.cmpTarget ? (function () { var sp = sparkSeries(res.rows, Object.assign({ dateField: res.dateField }, v), res.range); return sp ? h(Sparkline, { data: sp, height: 36, className: "bb-viewnum-spark" }) : null; })() : null);
    }
    if (show === "gauge") return h(TargetGauge, { value: res.count || (v.measure && v.measure.agg === "count") ? res.value : null, target: res.target, format: fmt, percent: !!(v.measure && v.measure.percent), label: mname, gap: res.target && res.target.value != null && res.value != null ? tgtGap(res.value, res.target, v, fields).replace(/^[+−]/, "") : "" });
    if (show === "metriclist") {
      var ms = [v.measure].concat(v.measures || []);
      return h(MetricList, { label: v.name || mname, rows: ms.map(function (m, k) {
        var c = mval(res.rows || [], m), p = res.prevRows ? mval(res.prevRows, m) : null;
        return { key: k, label: measureName({ measure: m }, fields), value: fmtMeasure(c, { measure: m }, fields), change: changeOf(c, p, m, fields) };
      }) });
    }
    if (show === "waterfall") { var wfs = waterfallSteps(res, v, fields); return h(WaterfallChart, { steps: wfs, start: wfs[0].value, fmt: fmt, height: props.detail ? 340 : 280, ariaLabel: v.name, onSelect: props.onSelect ? function (i) { props.onSelect(i, "all"); } : undefined }); }
    if (!data.length) return h(EmptyState, { compact: true, icon: "chart", title: "No data for these dates" }, "Change the dates or remove a filter.");
    var gIsDate = (fieldMap(fields)[v.groupBy] || {}).type === "date";
    if (show === "toplist") {
      var ranked = res.groups.map(function (g, i) { return { key: g.key, i: i, label: g.label, value: g.value, change: changeOf(g.value, g.prev, v.measure, fields) }; })
        .filter(function (r) { return r.key !== "__other"; }).sort(function (a, b) { return (b.value || 0) - (a.value || 0); }).slice(0, props.detail ? 12 : (props.rowsMax || 5));
      return h(TopList, { label: v.name || mname, rows: ranked, fmt: fmt, onSelect: props.onSelect ? function (i) { props.onSelect(i, null); } : undefined });
    }
    if (show === "treemap") {
      var gOpts2 = (fieldMap(fields)[v.groupBy] || {}).options, gOrder2 = gOpts2 ? gOpts2.map(function (o) { return String(o && o.value != null ? o.value : o); }) : null;
      return h(TreemapChart, { height: props.detail ? 420 : 280, fmt: fmt, ariaLabel: v.name, onSelect: props.onSelect ? function (i, key) { props.onSelect(i, key || null); } : undefined,
        groups: res.groups.map(function (g, i) {
          var oi = gOrder2 ? gOrder2.indexOf(String(g.label)) : -1;
          return { key: g.key, i: i, label: g.label, value: g.value, slot: g.key === "__other" ? 0 : Math.min(6, (oi >= 0 ? oi : i) + 1),
            kids: res.series.length ? res.series.map(function (s2) { return { key: s2.key, skey: s2.key, label: s2.label, value: g[s2.key] || 0 }; }) : null };
        }) });
    }
    if (show === "sunburst") {
      var gO = (fieldMap(fields)[v.groupBy] || {}).options, gOr = gO ? gO.map(function (o) { return String(o && o.value != null ? o.value : o); }) : null;
      return h(SunburstChart, { height: props.detail ? 420 : 300, fmt: fmt, totalLabel: mname.toLowerCase(), ariaLabel: v.name, onSelect: props.onSelect ? function (i, key) { props.onSelect(i, key || null); } : undefined,
        groups: res.groups.map(function (g, i) { var oi = gOr ? gOr.indexOf(String(g.label)) : -1;
          return { key: g.key, i: i, label: g.label, value: g.value, slot: g.key === "__other" ? 0 : Math.min(6, (oi >= 0 ? oi : i) + 1), kids: res.series.length ? res.series.map(function (s2) { return { key: s2.key, skey: s2.key, label: s2.label, value: g[s2.key] || 0 }; }) : null }; }) });
    }
    if (show === "radar") {
      var rms = [v.measure].concat(v.measures || []), gO3 = (fieldMap(fields)[v.groupBy] || {}).options, gOr3 = gO3 ? gO3.map(function (o) { return String(o && o.value != null ? o.value : o); }) : null;
      return h(RadarChart, { height: props.detail ? 420 : 320, ariaLabel: v.name, onSelect: props.onSelect ? function (i) { props.onSelect(i, null); } : undefined,
        metrics: rms.map(function (m) { return { name: measureName({ measure: m }, fields), better: m.better, fmt: function (x) { return fmtMeasure(x, { measure: m }, fields); } }; }),
        things: res.groups.filter(function (g) { return g.key !== "__other"; }).slice(0, 5).map(function (g, i) { var oi = gOr3 ? gOr3.indexOf(String(g.label)) : -1; return { key: g.key, i: res.groups.indexOf(g), label: g.label, slot: Math.min(6, (oi >= 0 ? oi : i) + 1), values: rms.map(function (m) { return mval(g.rows, m); }) }; }) });
    }
    if (show === "bubble") {
      var bm = [v.measure].concat(v.measures || []), gf4 = fieldMap(fields)[v.groupBy] || {}, gO4 = gf4.options, gOr4 = gO4 ? gO4.map(function (o) { return String(o && o.value != null ? o.value : o); }) : null;
      var nm = function (m) { return measureName({ measure: m }, fields); }, fm2 = function (m) { return function (x) { return fmtMeasure(x, { measure: m }, fields); }; };
      return h(BubbleChart, { height: props.detail ? 400 : 280, ariaLabel: v.name, each: gf4.type === "each", xName: nm(bm[0]), yName: nm(bm[1]), sName: nm(bm[2]).toLowerCase(), fmtX: fm2(bm[0]), fmtY: fm2(bm[1]), fmtS: fm2(bm[2]),
        onSelect: props.onSelect ? function (i) { props.onSelect(i, "dot"); } : undefined,
        points: res.groups.filter(function (g) { return g.key !== "__other"; }).map(function (g, i) { var oi = gOr4 ? gOr4.indexOf(String(g.label)) : -1; return { i: res.groups.indexOf(g), label: g.label, slot: Math.min(6, (oi >= 0 ? oi : i) + 1), x: g.value, y: mval(g.rows, bm[1]), s: mval(g.rows, bm[2]) }; }) });
    }
    if (show === "map") {
      var gf5 = fieldMap(fields)[v.groupBy] || {}, placed = [], missing = 0;
      res.groups.forEach(function (g, i) { var l = locOf(gf5, g.label); if (l) placed.push({ i: i, label: g.label, value: g.value, lat: l[0], lng: l[1] }); else if (g.key !== "__other") missing++; });
      return h(BubbleMap, { height: props.detail ? 440 : 300, places: placed, missing: missing, fmt: fmt, valueLabel: mname, ariaLabel: v.name, onSelect: props.onSelect ? function (i) { props.onSelect(i, null); } : undefined });
    }
    if (show === "calendar") return h(CalendarHeat, { from: res.range.from, to: res.range.to, fmt: fmt, valueLabel: mname, ariaLabel: v.name, days: res.groups.map(function (g, i) { return { key: g.key, value: g.value, i: i }; }), onSelect: props.onSelect ? function (i) { props.onSelect(i, null); } : undefined });
    if (show === "scatter") {
      var m2 = (v.measures || [])[0];
      return h(ScatterChart, { height: props.detail ? 380 : 260, ariaLabel: v.name, xName: mname, yName: measureName({ measure: m2 }, fields),
        fmtX: fmt, fmtY: function (x) { return fmtMeasure(x, { measure: m2 }, fields); }, onSelect: props.onSelect ? function (i) { props.onSelect(i, "dot"); } : undefined,
        points: res.groups.filter(function (g) { return g.key !== "__other"; }).map(function (g) { return { i: res.groups.indexOf(g), label: g.label, x: g.value, y: mval(g.rows, m2) }; }) });
    }
    if (show === "barline") {
      var mb = (v.measures || [])[0];
      return h(BarLineChart, { height: props.detail ? 320 : 240, ariaLabel: v.name, aName: mname, bName: measureName({ measure: mb }, fields), fmtA: fmt, fmtB: function (x) { return fmtMeasure(x, { measure: mb }, fields); },
        data: res.groups.map(function (g) { return { label: g.label, a: g.value, b: mval(g.rows, mb) }; }), onSelect: props.onSelect ? function (i) { props.onSelect(i, null); } : undefined });
    }
    if (show === "funnel") return h(FunnelChart, { label: v.name || mname, steps: funnelSteps(res, v, fields), fmt: fmt, onSelect: props.onSelect ? function (i) { props.onSelect(i, "step"); } : undefined });
    var single = [{ key: "value", label: mname, compareKey: data.some(function (d) { return d.prev != null; }) && show === "line" ? "prev" : undefined, compareLabel: res.range.previous ? res.range.previous.label : undefined }];
    var multi = res.series.length ? res.series : single;
    var hgt = props.height;
    var sel = props.onSelect;
    function totalOf(row) { return multi.reduce(function (a, s) { return a + (row[s.key] || 0); }, 0); }
    function selGroup(i, key) { if (sel) sel(i, key || null); }
    function selPart(key) { var i = res.groups.findIndex(function (g) { return g.key === key; }); if (sel && i >= 0) sel(i, null); }
    if (show === "line") return h(LineChart, Object.assign({}, tk, { data: data, x: "group", series: res.series.length ? multi : single, detail: props.detail, height: hgt || 220, zero: false, valueFormat: fmt, ariaLabel: v.name, onSelect: sel ? selGroup : undefined }));
    if (show === "area" || show === "stackedline") return h(LineChart, { data: data, x: "group", series: res.series.length ? multi : single, variant: show === "area" ? "area" : "stacked", detail: props.detail, height: hgt || 220, valueFormat: fmt, ariaLabel: v.name, onSelect: sel ? selGroup : undefined });
    if (show === "vbar" || show === "hbar") return h(BarChart, Object.assign({}, tk, { data: data, x: "group", series: single, layout: show === "hbar" ? "horizontal" : "vertical", height: hgt, detail: props.detail, valueFormat: fmt, valueLabels: data.length <= (props.detail ? 40 : 12), ariaLabel: v.name, onSelect: sel ? selGroup : undefined }));
    if (show === "bar") return h(BarChart, Object.assign({}, tk, { data: data, x: "group", series: single, layout: (fieldMap(fields)[v.groupBy] || {}).type === "date" ? "vertical" : "horizontal", height: hgt, detail: props.detail, valueFormat: fmt, valueLabels: data.length <= (props.detail ? 40 : 12), ariaLabel: v.name, onSelect: sel ? selGroup : undefined }));
    if (show === "histogram") return h(BarChart, { data: data, x: "group", series: single, layout: "vertical", flush: true, height: hgt || (props.detail ? 300 : 220), detail: props.detail, valueFormat: fmt, valueLabels: data.length <= 30, ariaLabel: v.name, onSelect: sel ? selGroup : undefined });
    if (show === "lastperiod") {
      var hasPrev = data.some(function (d) { return d.prev != null; });
      var pairs = [{ key: "value", label: res.range.label, slot: 1, strong: true }].concat(hasPrev ? [{ key: "prev", label: res.range.previous ? res.range.previous.label : "Period before", slot: 1, opacity: 0.4, muted: true }] : []);
      return h(BarChart, Object.assign({}, tk, { data: data, x: "group", series: pairs, layout: gIsDate ? "vertical" : "horizontal", bandSize: hasPrev ? 52 : undefined, height: hgt, detail: props.detail, valueFormat: fmt,
        valueLabels: data.length <= (props.detail ? 40 : 12), valueLabelsEach: data.length * pairs.length <= (gIsDate ? 16 : 80), ariaLabel: v.name, onSelect: sel ? function (i) { sel(i, null); } : undefined }));
    }
    if (show === "grouped" || show === "groupedh") return h(BarChart, { data: data, x: "group", series: multi, layout: show === "groupedh" ? "horizontal" : "vertical", bandSize: show === "groupedh" ? Math.max(36, multi.length * 17 + 16) : undefined,
      height: hgt || 240, detail: props.detail, valueFormat: fmt, valueLabelsEach: show === "groupedh" && data.length * multi.length <= 60, valueLabels: show === "groupedh" && data.length * multi.length <= 60, ariaLabel: v.name, onSelect: sel ? selGroup : undefined });
    if (show === "stackedh") return h(BarChart, { data: data.slice().sort(function (a, b) { return totalOf(b) - totalOf(a); }), x: "group", series: multi, stacked: true, layout: "horizontal", detail: props.detail, valueFormat: fmt, valueLabels: data.length <= 40,
      ariaLabel: v.name, onSelect: sel ? function (i, key) { var row = data.slice().sort(function (a, b) { return totalOf(b) - totalOf(a); })[i]; sel(data.indexOf(row), key); } : undefined });
    if (show === "stacked") return h(BarChart, { data: data, x: "group", series: multi, stacked: true, detail: props.detail, height: hgt || 240, valueFormat: fmt, valueLabels: false, ariaLabel: v.name, onSelect: sel ? selGroup : undefined });
    var gOpts = (fieldMap(fields)[v.groupBy] || {}).options, gOrder = gOpts ? gOpts.map(function (o) { return String(o && o.value != null ? o.value : o); }) : null;
    function partSlot(g, i) { if (g.key === "__other") return undefined; var oi = gOrder ? gOrder.indexOf(String(g.label)) : -1; return Math.min(6, (oi >= 0 ? oi : i) + 1); }
    if (show === "split") return h(SplitBar, { parts: res.groups.map(function (g, i) { return { key: g.key, label: g.label, value: g.value, slot: partSlot(g, i) }; }), label: mname, valueFormat: fmt, onSelect: sel ? selPart : undefined, size: "tall", legend: true, showPercentInLegend: true });
    if (show === "donut") return h(DonutChart, { parts: res.groups.map(function (g, i) { return { key: g.key, label: g.label, value: g.value, slot: partSlot(g, i) }; }), label: mname, valueFormat: fmt, onSelect: sel ? selPart : undefined });
    if (show === "heatmap") return h(Heatmap, { rows: res.series.map(function (s) { return s.label; }), cols: res.groups.map(function (g) { return g.label; }), data: res.matrix, valueLabel: mname, valueFormat: fmt, onSelect: sel ? function (i, j) { sel(j, res.series[i] && res.series[i].key); } : undefined });
    return h(Table, { rows: data.map(function (d, i) { return Object.assign({ id: i }, d); }), rowKey: "id", density: "sm", fullscreen: false, pageSize: 10,
      columns: [{ key: "group", label: (fieldMap(fields)[v.groupBy] || {}).label || "Group" }].concat((res.series.length ? multi : single).map(function (s) { return { key: s.key, label: s.label, align: "right", format: fmt }; })),
      totals: canTotal(v.measure) ? (function () { var t = {}; (res.series.length ? multi : single).forEach(function (s) { t[s.key] = "sum"; }); return t; })() : undefined });
  }
  function viewSummary(v, res, fields, src) {
    var fm = fieldMap(fields), parts = [measureName(v, fields)];
    if (v.groupBy) parts.push("by " + (fm[v.groupBy] || {}).label.toLowerCase() + (fm[v.groupBy] && fm[v.groupBy].type === "date" ? " (" + lensName(v.groupDate || "day").toLowerCase() + ")" : ""));
    if (v.splitBy) parts.push("split by " + (fm[v.splitBy] || {}).label.toLowerCase());
    var n = (v.filters || []).filter(function (f) { return f.field; }).length;
    return parts.join(" ") + " · " + res.range.label + (n ? " · " + n + (n === 1 ? " filter" : " filters") : "") + (src && src.label ? " · " + src.label : "");
  }
  function ViewCard(props) {
    var src = props.source || {}, fields = withEach(src), v = resolveView(props.view, src);
    if (props.loading || src.loading) {
      var isNum = (v.show || "") === "number" || (v.show || "") === "gauge";
      return isNum ? h(MetricCard, { label: v.name || measureName(v, fields), loading: true, className: "bb-viewcard bb-viewcard-loading" })
        : h(ChartCard, { title: v.name || measureName(v, fields), loading: true, skeletonHeight: props.fill ? 240 : 200, className: "bb-viewcard bb-viewcard-loading", fill: props.fill });
    }
    var res = withTargets(runView(src.rows, Object.assign({ dateField: src.dateField, rowKey: src.rowKey || "id" }, v), fields, props.context), src, v, fields, props.context);
    var menu = props.menu;
    var tableCols = [{ key: "group", label: (fieldMap(fields)[v.groupBy] || {}).label || "Group" }].concat((res.series.length ? res.series : [{ key: "value", label: measureName(v, fields) }]).map(function (s) { return { key: s.key, label: s.label, align: "right" }; }));
    if (v.show === "number") {
      var isDate = (fieldMap(fields)[v.groupBy] || {}).type === "date";
      var detail = res.groups && res.groups.length > 1 ? {
        title: v.name || measureName(v, fields), description: viewSummary(v, res, fields, props.showSource ? src : null), exportName: v.name,
        data: res.groups.map(function (g) { var o = { group: g.label, value: g.value }; res.series.forEach(function (s) { o[s.key] = g[s.key]; }); return o; }), columns: tableCols,
        chart: h(ViewChart, { view: Object.assign({}, v, { show: isDate ? "line" : "bar" }), result: res, fields: fields })
      } : null;
      return h(MetricCard, { label: v.name || measureName(v, fields), menu: menu, help: v.help, className: "bb-viewcard", detail: props.onOpen ? null : detail, onLabelClick: props.onOpen }, h(ViewChart, { view: v, result: res, fields: fields }));
    }
    return h(ChartCard, { title: props.titleNode || v.name || measureName(v, fields), description: props.descNode || viewSummary(v, res, fields, props.showSource ? src : null), help: props.titleNode ? undefined : v.help, className: "bb-viewcard",
      data: v.show === "table" ? undefined : res.groups.map(function (g) { var o = { group: g.label, value: g.value }; res.series.forEach(function (s) { o[s.key] = g[s.key]; }); return o; }),
      columns: v.show === "table" ? undefined : tableCols, exportName: v.name,
      menu: menu, onTitleClick: props.titleNode ? undefined : props.onOpen, fullscreen: props.fullscreen === false || props.onOpen ? false : undefined,
      /* With onOpen, full screen opens the view itself: the full detail with its controls, table and records. */
      actions: props.extraActions || props.onOpen ? h(R().Fragment, null, props.extraActions, props.onOpen ? h(IconButton, { icon: "maximize", label: "Full screen", size: "sm", variant: "outline", onClick: props.onOpen }) : null) : undefined },
      props.lead ? h("div", { className: "bb-viewcard-lead" }, props.lead, h(FillBox, { render: function (hh, det) { return h(ViewChart, { view: v, result: res, fields: fields, height: hh, detail: det }); } }))
        : props.fill ? h(FillBox, { render: function (hh, det) { return h(ViewChart, { view: v, result: res, fields: fields, height: hh, detail: det }); } }) : h(ViewChart, { view: v, result: res, fields: fields }));
  }

  function ShowAsPicker(props) {
    var fm = fieldMap(props.fields);
    return h("div", { className: "bb-showas", role: "radiogroup", "aria-label": "Show as" }, SHOW_AS.map(function (s) {
      var why = showAllowed(s, props.view, fm, props.distinct), on = chartTypeOf(props.view, fm) === s.value;
      return h("button", { key: s.value, type: "button", role: "radio", "aria-checked": on, disabled: !!why, title: why || s.label, className: cx("bb-showas-tile", on && "bb-on"), onClick: function () { props.onChange(s.value); } },
        h(Icon, { name: s.icon, size: 22 }), h("span", null, s.label));
    }));
  }
  function ViewBuilder(props) {
    var React = R();
    var sources = props.sources || [];
    var init = props.initial || {};
    var st = React.useState(function () {
      var s0 = sources.find(function (s) { return s.key === init.source; }) || sources[0] || {};
      return Object.assign({ name: "", source: s0.key, measure: { agg: "count" }, groupBy: "", groupDate: "week", splitBy: "", filters: [], range: null, compare: null, show: "number", width: "auto" }, init);
    });
    var v = st[0];
    var src = sources.find(function (s) { return s.key === v.source; }) || sources[0] || { fields: [] };
    var fields = src.fields || [], fm = fieldMap(fields);
    function set(patch) {
      var n = Object.assign({}, v, patch);
      if (showAllowed(SHOW_AS.find(function (x) { return x.value === n.show; }), n, fieldMap((sources.find(function (s) { return s.key === n.source; }) || src).fields)) ) {
        var nfm = fieldMap((sources.find(function (s) { return s.key === n.source; }) || src).fields);
        var g = nfm[n.groupBy];
        n.show = !g ? "number" : n.splitBy ? "stacked" : g.type === "date" ? "line" : "bar";
      }
      st[1](n);
    }
    var numeric = fields.filter(function (f) { return f.type === "number"; });
    var groupable = fields.filter(function (f) { return f.type === "date" || f.type === "choice" || f.type === "text" || f.group; });
    var splittable = fields.filter(function (f) { return (f.type === "choice" || f.type === "text") && f.key !== v.groupBy; });
    var nameErr = React.useState(null);
    var ctx = props.context || {};
    function save() { var name = String(v.name || "").trim() || measureName(v, fields).replace(/^./, function (c) { return c.toUpperCase(); }); props.onSave(Object.assign({}, v, { name: name })); }
    var gf = fm[v.groupBy];
    return h(SidePanel, { open: props.open, onClose: props.onCancel, width: 1180, eyebrow: "Analytics", title: props.initial && props.initial.id ? "Edit view" : "Add a view", className: "bb-viewbuilder",
      footer: h(R().Fragment, null, h(Button, { variant: "secondary", onClick: props.onCancel }, "Cancel"), h(Button, { icon: "check", onClick: save }, props.initial && props.initial.id ? "Save view" : "Add view")) },
      h("div", { className: "bb-vb" },
        h("div", { className: "bb-vb-form" },
          h("section", { className: "bb-vb-step" }, h("h3", null, h("span", { className: "bb-vb-num" }, "1"), "Data"),
            h(Input, { label: "Name", placeholder: measureName(v, fields).replace(/^./, function (c) { return c.toUpperCase(); }), value: v.name, error: nameErr[0], onChange: function (e) { set({ name: e.target.value }); } }),
            sources.length > 1 ? h(Select, { label: "Data from", value: v.source, options: sources.map(function (s) { return { value: s.key, label: s.label }; }), onChange: function (e) { set({ source: e.target.value, measure: { agg: "count" }, groupBy: "", splitBy: "", filters: [] }); } }) : null),
          h("section", { className: "bb-vb-step" }, h("h3", null, h("span", { className: "bb-vb-num" }, "2"), "What to measure"),
            h("div", { className: "bb-vb-row" },
              h(Select, { label: "Calculation", value: v.measure.agg, options: AGGS.map(function (a) { return { value: a[0], label: a[0] === "count" ? "Count of rows" : a[1] }; }).filter(function (o) { return o.value === "count" || numeric.length; }),
                onChange: function (e) { var a = e.target.value; set({ measure: a === "count" ? { agg: "count" } : { agg: a, field: v.measure.field || (numeric[0] && numeric[0].key) } }); } }),
              v.measure.agg !== "count" ? h(Select, { label: "Of", value: v.measure.field || "", options: numeric.map(function (f) { return { value: f.key, label: colLabel(f) }; }), onChange: function (e) { set({ measure: { agg: v.measure.agg, field: e.target.value } }); } }) : null)),
          h("section", { className: "bb-vb-step" }, h("h3", null, h("span", { className: "bb-vb-num" }, "3"), "Group and split"),
            h("div", { className: "bb-vb-row" },
              h(Select, { label: "Group by", value: v.groupBy || "", options: [{ value: "", label: "No grouping (one number)" }].concat(groupable.map(function (f) { return { value: f.key, label: f.label }; })), onChange: function (e) { set({ groupBy: e.target.value, splitBy: e.target.value === v.splitBy ? "" : v.splitBy }); } }),
              gf && gf.type === "date" ? h(Field, { label: "Each" }, h(SegmentedControl, { label: "Date grouping", value: v.groupDate || "week", onChange: function (x) { set({ groupDate: x }); }, options: [{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }] })) : null),
            v.groupBy ? h(Select, { label: "Split by (optional)", hint: "Shows a separate colour for each value, such as each species", value: v.splitBy || "", options: [{ value: "", label: "No split" }].concat(splittable.map(function (f) { return { value: f.key, label: f.label }; })), onChange: function (e) { set({ splitBy: e.target.value }); } }) : null),
          h("section", { className: "bb-vb-step" }, h("h3", null, h("span", { className: "bb-vb-num" }, "4"), "Timeframe and filters"),
            h("div", { className: "bb-vb-row bb-vb-time" },
              h(Field, { label: "Dates" }, h(SegmentedControl, { label: "Dates", value: v.range ? "own" : "page", onChange: function (x) { set({ range: x === "own" ? (ctx.range || { preset: "30d" }) : null }); }, options: [{ value: "page", label: "Use page dates" }, { value: "own", label: "Fixed dates" }] })),
              v.range ? h(DateRange, { label: false, value: v.range, now: ctx.now, onChange: function (r) { set({ range: r }); } }) : null,
              h(Select, { label: "Compare with", value: v.compare || "", options: [{ value: "", label: "Same as page" }, { value: "previous", label: "Previous period" }, { value: "year", label: "Same dates last year" }, { value: "target", label: "Target", hint: "Each figure against its target" }, { value: "none", label: "No comparison" }], onChange: function (e) { set({ compare: e.target.value || null }); } })),
            h(FilterRules, { fields: fields, value: v.filters, onChange: function (f) { set({ filters: f }); }, emptyText: "No filters. The view uses every row in the dates." })),
          h("section", { className: "bb-vb-step" }, h("h3", null, h("span", { className: "bb-vb-num" }, "5"), "Show as"),
            h(ShowAsPicker, { view: v, fields: fields, distinct: gf && gf.type !== "date" ? (function () { var seen = {}; (src.rows || []).forEach(function (r) { var x = r[v.groupBy]; seen[x == null || x === "" ? "(blank)" : String(x)] = 1; }); return Object.keys(seen).length; })() : null, onChange: function (x) { set({ show: x }); } }),
            h("p", { className: "bb-hint" }, "Greyed-out options need a different grouping. Hover to see why."),
            h(Field, { label: "Card width" }, h(SegmentedControl, { label: "Card width", value: v.width || "auto", onChange: function (x) { set({ width: x }); }, options: [{ value: "auto", label: "Automatic" }, { value: "small", label: "Small" }, { value: "half", label: "Half" }, { value: "full", label: "Full" }] })))),
        h("div", { className: "bb-vb-preview" },
          h("p", { className: "bb-fieldpick-head" }, "Preview"),
          h(ViewCard, { view: Object.assign({}, v, { name: v.name || measureName(v, fields).replace(/^./, function (c) { return c.toUpperCase(); }) }), source: src, context: ctx, showSource: sources.length > 1 }))));
  }

  /* ================= Opening a view =================
     A view from the Analytics page, full width over the page. The chart type, measure, grouping, split
     and filters can be changed here without the builder. Nothing is saved until Save. The table is always
     under the chart, and clicking a bar, point, slice, cell or table row lists the records behind it. */
  function viewChanges(a, b) {
    var c = [];
    if ((a.show || "number") !== (b.show || "number")) c.push("chart type");
    if (JSON.stringify(a.measure) !== JSON.stringify(b.measure)) c.push("measure");
    if ((a.groupBy || "") !== (b.groupBy || "") || (a.groupBy && (a.groupDate || "") !== (b.groupDate || ""))) c.push("grouping");
    if ((a.splitBy || "") !== (b.splitBy || "")) c.push("split");
    if (JSON.stringify((a.filters || []).filter(function (f) { return f.field; })) !== JSON.stringify((b.filters || []).filter(function (f) { return f.field; }))) c.push("filters");
    return c;
  }
  function ViewDetail(props) {
    var React = R();
    var orig = props.view || { name: "", measure: { agg: "count" }, show: "number" };
    var src = props.source || { fields: [], rows: [] }, fields = src.fields || [], fm = fieldMap(fields);
    var ctx0 = props.context || {};
    var dv = React.useState(orig), v = dv[0];
    React.useEffect(function () { dv[1](orig); }, [orig && orig.id]);
    var range = React.useState(ctx0.range || { preset: "30d" });
    var cmp = React.useState(ctx0.compare || (ctx0.range && ctx0.range.compare) || "none");
    var filtersOpen = React.useState(false);
    var picked = React.useState(null);
    var naming = React.useState(null);
    var rootRef = React.useRef(null);
    var ctx = { range: range[0], compare: cmp[0], now: ctx0.now };
    useModal(!!props.open, rootRef, function () { if (props.onBack) props.onBack(); });
    if (!props.open) return null;
    var res = withTargets(runView(src.rows, Object.assign({ dateField: src.dateField }, v), fields, ctx), src, v, fields, ctx);
    var gf = fm[v.groupBy], isDate = gf && gf.type === "date";
    var distinct = gf && !isDate ? (function () { var seen = {}; (src.rows || []).forEach(function (r) { var x = r[v.groupBy]; seen[x == null || x === "" ? "(blank)" : String(x)] = 1; }); return Object.keys(seen).length; })() : null;
    function set(patch) {
      var n = Object.assign({}, v, patch), nfm = fm;
      var cur = SHOW_AS.find(function (x) { return x.value === chartTypeOf(n, nfm); });
      if (showAllowed(cur, n, nfm, distinct)) { var g = nfm[n.groupBy]; n.show = !g ? "number" : n.splitBy ? (g.type === "date" ? "stackedline" : "stacked") : g.type === "date" ? "line" : "hbar"; }
      dv[1](n);
    }
    var changes = viewChanges(orig, v), dirty = changes.length > 0;
    var numeric = fields.filter(function (f) { return f.type === "number"; });
    var groupable = fields.filter(function (f) { return f.type === "date" || f.type === "choice" || f.type === "text" || f.group; });
    var splittable = fields.filter(function (f) { return (f.type === "choice" || f.type === "text") && f.key !== v.groupBy; });
    var mname = measureName(v, fields), fmt = function (x) { return fmtMeasure(x, v, fields); };
    var seriesCols = res.series.length ? res.series : [{ key: "value", label: mname }];
    var tableRows = res.groups.map(function (g, i) { var o = { id: i, group: g.label, value: g.value }; res.series.forEach(function (s2) { o[s2.key] = g[s2.key]; }); return o; });
    var tableCols = [{ key: "group", label: gf ? gf.label : "Group" }].concat(seriesCols.map(function (s2) { return { key: s2.key, label: s2.label, align: "right", format: fmt }; }));
    if (res.series.length) tableCols.push({ key: "value", label: "Total", align: "right", format: fmt });
    var canTotal = v.measure && (v.measure.agg === "sum" || v.measure.agg === "count");
    var totals = canTotal ? (function () { var t = {}; tableCols.slice(1).forEach(function (c) { t[c.key] = "sum"; }); return t; })() : undefined;

    /* records behind a group (and a split value) */
    function recordsFor(i, key) {
      var g = res.groups[i]; if (!g) return null;
      var rows = g.rows, sLabel = null;
      if (key && key !== "value" && v.splitBy) {
        var se = res.series.find(function (x) { return x.key === key; });
        if (se) {
          sLabel = se.label;
          var top = res.series.filter(function (x) { return x.label !== "Other"; }).map(function (x) { return x.label; });
          rows = rows.filter(function (r) { var val = r[v.splitBy]; val = val == null || val === "" ? "(blank)" : String(val); return se.label === "Other" ? top.indexOf(val) < 0 : val === se.label; });
        }
      }
      var gl = isDate && (v.groupDate || "day") === "week" ? String(g.label).replace(/^w\/c /, "week of ") : g.label;
      return { title: (sLabel ? sLabel + ", " : "") + gl, rows: rows };
    }
    function pick(i, key) { picked[1](recordsFor(i, key)); }
    var noun = src.noun || "records";
    var recCols = (src.recordColumns || fields.slice(0, 6).map(function (f) { return f.key; })).map(function (k) {
      var f = fm[k] || { key: k, label: k };
      return { key: f.key, label: f.label + (f.unit && f.unit !== "£" ? " (" + f.unit + ")" : ""), align: f.type === "number" ? "right" : undefined,
        format: f.format || (f.type === "date" ? function (x) { var d = dayKey(x); return d ? d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() : "–"; } : f.unit === "£" ? function (x) { return x == null ? "–" : "£" + Number(x).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); } : undefined) };
    });

    var types = h("div", { className: "bb-ctypes", role: "radiogroup", "aria-label": "Chart type" }, SHOW_AS.map(function (t) {
      var why = showAllowed(t, v, fm, distinct), on = chartTypeOf(v, fm) === t.value;
      return h("span", { key: t.value, className: "bb-ctype-wrap" },
        h("button", { type: "button", role: "radio", "aria-checked": on, "aria-disabled": why ? true : undefined, "aria-describedby": why ? "bb-ctype-why-" + t.value : undefined,
          className: cx("bb-ctype", on && "bb-on", why && "bb-ctype-off"), onClick: function () { if (!why) set({ show: t.value }); } },
          h(Icon, { name: t.icon, size: 16 }), h("span", null, t.label)),
        why ? h("span", { role: "tooltip", id: "bb-ctype-why-" + t.value, className: "bb-ctype-why" }, why) : null);
    }));
    var nFilters = (v.filters || []).filter(function (f) { return f.field; }).length;
    var controls = h("div", { className: "bb-vd-controls" },
      h("div", { className: "bb-vd-ctl" },
        h(Select, { label: "Measure", size: "sm", value: v.measure.agg, options: AGGS.map(function (a) { return { value: a[0], label: a[0] === "count" ? "Count" : a[1] }; }).filter(function (o) { return o.value === "count" || numeric.length; }),
          onChange: function (e) { var a = e.target.value; set({ measure: a === "count" ? { agg: "count" } : { agg: a, field: v.measure.field || (numeric[0] && numeric[0].key) } }); } }),
        v.measure.agg !== "count" ? h(Select, { label: "Of", size: "sm", value: v.measure.field || "", options: numeric.map(function (f) { return { value: f.key, label: colLabel(f) }; }), onChange: function (e) { set({ measure: { agg: v.measure.agg, field: e.target.value } }); } }) : null),
      h("div", { className: "bb-vd-ctl" },
        h(Select, { label: "Group by", size: "sm", value: v.groupBy || "", options: [{ value: "", label: "No grouping" }].concat(groupable.map(function (f) { return { value: f.key, label: f.label }; })), onChange: function (e) { var k = e.target.value; set({ groupBy: k, splitBy: v.splitBy === k ? "" : v.splitBy, groupDate: v.groupDate || "week" }); } }),
        isDate ? h(Field, { label: "Each" }, h(SegmentedControl, { label: "Date grouping", value: v.groupDate || "week", onChange: function (x) { set({ groupDate: x }); }, options: DATE_GROUPS.map(function (d) { return { value: d[0], label: d[1] }; }) })) : null),
      v.groupBy ? h("div", { className: "bb-vd-ctl" },
        h(Select, { label: "Split by", size: "sm", hint: "Up to 5 values, the rest as Other", value: v.splitBy || "", options: [{ value: "", label: "No split" }].concat(splittable.map(function (f) { return { value: f.key, label: f.label }; })), onChange: function (e) { set({ splitBy: e.target.value }); } })) : null,
      h("div", { className: "bb-vd-ctl bb-vd-ctl-filters" },
        h(Button, { size: "sm", variant: filtersOpen[0] || nFilters ? "secondary" : "ghost", icon: "filter", "aria-expanded": filtersOpen[0], onClick: function () { filtersOpen[1](!filtersOpen[0]); } }, nFilters ? "Filters (" + nFilters + ")" : "Filters")));

    var chart = h(ViewChart, { view: v, result: res, fields: fields, height: 320, detail: true, onSelect: pick });
    var name = orig.name || mname;
    return h("div", { className: "bb-modal-root bb-viewdetail", ref: rootRef, role: "dialog", "aria-modal": true, "aria-label": name, tabIndex: -1 },
      h("div", { className: "bb-vd-inner" },
        h("div", { className: "bb-vd-top" },
          h(Button, { variant: "ghost", size: "sm", icon: "arrow-left", className: "bb-vd-back", onClick: props.onBack }, props.backLabel || "Back to Analytics"),
          h("div", { className: "bb-vd-head" },
            h("div", null, h("h1", { className: "bb-vd-title" }, name), h("p", { className: "bb-vd-sub" }, viewSummary(v, res, fields, null))),
            h("div", { className: "bb-pagehead-actions" },
              props.onSaveAsReport ? h(Button, { variant: "secondary", icon: "file", onClick: function () { props.onSaveAsReport(Object.assign({}, v, { range: range[0], compare: cmp[0] })); } }, "Save as report") : null))),
        h("div", { className: "bb-vd-bar" },
          h(DateRange, { variant: "chip", value: range[0], now: ctx0.now, onChange: function (r) { range[1](r); } }),
          h(FilterChip, { label: "Compare", icon: "chart", value: cmp[0], highlight: false, onChange: function (c) { cmp[1](c || "none"); },
            options: [{ value: "previous", label: "Previous period", hint: res.range.previous && res.range.previous.dates }, { value: "year", label: "Same dates last year" }, { value: "target", label: "Target", hint: "Each figure against its target" }, { value: "none", label: "No comparison" }] }),
          h("span", { className: "bb-vd-bar-sep", "aria-hidden": true }), types),
        controls,
        filtersOpen[0] ? h("div", { className: "bb-vd-filters" }, h(FilterRules, { fields: fields, value: v.filters || [], onChange: function (f) { set({ filters: f }); }, emptyText: "No filters. The view uses every record in the dates." })) : null,
        dirty ? h("div", { className: "bb-views-info bb-views-info-dirty bb-vd-changed", role: "status" },
          h("p", { className: "bb-views-info-text" }, h("strong", null, "Changed: "), changes.join(", ") + ". ", h("span", null, "These changes are not saved to “" + name + "”.")),
          h("div", { className: "bb-views-info-actions" },
            h(Button, { size: "sm", variant: "ghost", onClick: function () { dv[1](orig); } }, "Discard"),
            props.canSave !== false && props.onSave ? h(Button, { size: "sm", variant: "secondary", onClick: function () { props.onSave(v); } }, "Save to this view") : null,
            props.onSaveAsNew ? h(Button, { size: "sm", onClick: function () { naming[1](name + " (copy)"); } }, "Save as new view") : null)) : null,
        h("section", { className: "bb-card bb-vd-chart" },
          h("div", { className: "bb-card-body" }, chart,
            res.groups.length && v.show !== "number" && v.show !== "table" ? h("p", { className: "bb-hint bb-vd-hint" }, "Click a " + (v.show === "donut" ? "slice" : v.show === "heatmap" ? "cell" : /line|area/.test(chartTypeOf(v, fm)) ? "point" : "bar") + " or a row in the table to see the " + noun + " behind it.") : null)),
        v.groupBy ? h(Table, { className: "bb-vd-table", rows: tableRows, rowKey: "id", columns: tableCols, totals: totals, totalsLabel: "Total", density: "sm", pageSize: 25,
          onRowClick: function (r) { pick(r.id, null); },
          toolbar: h(Button, { size: "sm", variant: "secondary", icon: "download", onClick: function () { downloadCSV(name, tableRows, tableCols); } }, "Export") }) : null),
      h(SidePanel, { open: !!picked[0], onClose: function () { picked[1](null); }, eyebrow: name, title: picked[0] ? picked[0].title : "", subtitle: picked[0] ? picked[0].rows.length + " " + (picked[0].rows.length === 1 ? (src.nounOne || noun.replace(/es$|s$/, "")) : noun) : "", width: 900 },
        picked[0] ? h(Table, { rows: picked[0].rows, rowKey: src.rowKey || "id", columns: recCols, density: "sm", pageSize: 20, fullscreen: false,
          onRowClick: props.onOpenRecord ? function (r) { props.onOpenRecord(r); } : undefined }) : null,
        picked[0] && props.onOpenRecord ? h("p", { className: "bb-hint" }, "Each " + (src.nounOne || noun.replace(/es$|s$/, "")) + " opens on its own page.") : null),
      naming[0] != null ? h(Dialog, { open: true, title: "Save as new view", onClose: function () { naming[1](null); },
        primary: { label: "Save view", onClick: function () { var nm = String(naming[0]).trim(); if (!nm) return; props.onSaveAsNew(Object.assign({}, v, { id: undefined, name: nm })); naming[1](null); } } },
        h(Input, { label: "Name", value: naming[0], onChange: function (e) { naming[1](e.target.value); } })) : null);
  }
  /* ================= Explore =================
     One page to set up a chart: what data (metrics), through what lens (dimensions), how it is shown
     (visualisation), and which records (filters). Opens from a card on the Analytics home or from Add a view.
     Nothing is saved until Save. The table is always under the chart; a bar or row lists its records. */
  var LENSES = [
    ["day", "Day", "Each day in the dates chosen."], ["dow", "Day of week", "Monday to Sunday, whatever the date. Shows which days are busiest or best."],
    ["hour", "Hour of day", "00:00 to 23:00, whatever the date. Needs records that have a time."], ["week", "Week", "Each week, starting on Monday."],
    ["month", "Month", "Each calendar month."], ["moy", "Month of year", "January to December, whatever the year. Shows the seasons."],
    ["quarter", "Quarter", "Each three months."], ["year", "Year", "Each calendar year."]
  ];
  function lensName(k) { return (LENSES.find(function (l) { return l[0] === k; }) || LENSES[0])[1]; }
  var VIZ_INFO = {
    number: ["One figure, with the change since the period before.", ["Read a key figure at a glance", "See whether it is up or down"]],
    line: ["A line through each date, with the period before as a dashed line.", ["See a trend over time", "Compare with the period before"]],
    area: ["A line with the space under it filled in.", ["See how a total rises and falls", "Give weight to volume over time"]],
    stackedline: ["One filled band for each split value, stacked to the total.", ["See what makes up a total over time", "Spot which part is growing"]],
    vbar: ["One upright bar for each group.", ["Compare amounts across dates or a few groups", "Spot the highest and lowest"]],
    hbar: ["One bar for each group, longest first, with room for long names.", ["Rank farms, customers or products", "Read long names easily"]],
    stacked: ["One bar for each group, divided by the split.", ["See totals and what they are made of", "Compare the mix between groups"]],
    split: ["One bar divided into parts of the whole.", ["See how one total splits up", "Compare shares at a glance"]],
    donut: ["A ring divided into up to five parts, with the total in the middle.", ["Show a simple share of a total", "Use when a round chart reads better"]],
    heatmap: ["A grid, darker where the figure is higher.", ["Find the busiest combinations", "See patterns across two lenses"]],
    table: ["The figures in rows and columns.", ["Read exact figures", "Sort and export"]],
    lastperiod: ["One bar for each group, with the period before as a paler bar beside it.", ["See which farms, customers or products went up or down", "Compare this period with the one before, side by side"]],
    grouped: ["Upright bars side by side, one for each value of the second dimension.", ["Compare species or channels within each month", "See which part is biggest in each group"]],
    groupedh: ["The same as Grouped bar, sideways, with room for long names.", ["Compare species within each farm or customer", "Read long names easily"]],
    stackedh: ["One bar for each group, divided by the second dimension, largest total first.", ["Rank groups by their total", "See what each total is made of"]],
    toplist: ["Names in order, each with its figure, a bar and the change.", ["Find the best and worst at a glance", "See who moved up or down"]],
    metriclist: ["One row for each metric: its figure and its change.", ["Read several key figures together", "Mix figures in different units"]],
    funnel: ["Steps in order, each with how many reached it and how many dropped.", ["See where records stop", "Find the step that loses the most"]],
    waterfall: ["A starting total, the steps taken away, and what is left.", ["See where weight or money goes", "Compare the size of each step"]],
    treemap: ["Blocks sized by their share of the total, nested for a second dimension.", ["See what makes up a total", "Spot the biggest parts at a glance"]],
    histogram: ["How many records fall in each band of a number.", ["See the spread of hang days or weights", "Spot records far from the rest"]],
    calendar: ["One square per day, darker for a higher figure.", ["See busy and quiet days", "Spot weekly and seasonal patterns"]],
    scatter: ["One dot per thing, placed by two metrics.", ["See whether two figures move together", "Spot carcasses or farms that stand out"]],
    barline: ["Bars for one metric and a line for another, each with its own scale.", ["Compare an amount with a rate, such as kg and yield %", "See both over the same weeks"]],
    sunburst: ["Rings of a whole: the first dimension inside, the second around it.", ["See what makes up a total, two levels deep", "Compare shares within each part"]],
    radar: ["One shape per thing across several metrics, one spoke per metric.", ["Compare a few farms on many measures at once", "Spot each one's strengths and weak spots"]],
    bubble: ["A scatter where the size of each bubble is a third metric.", ["See three figures for each farm at once", "Spot big ones that do well or badly"]],
    gauge: ["One figure against its target, on a half dial.", ["See how close a figure is to its target", "A headline figure on a dashboard"]],
    map: ["A bubble on each place, sized by a figure.", ["See where weight or sales come from", "Spot clusters of farms or customers"]]
  };
  function vizThumb(t) {
    var a = "var(--chart-1)", b = "var(--chart-2)", g = "var(--neutral-soft)", kids;
    function bars(vals, horiz) { return vals.map(function (v, i) { return horiz ? h("rect", { key: i, x: 14, y: 10 + i * 20, width: v * 1.6, height: 12, rx: 2, fill: a }) : h("rect", { key: i, x: 22 + i * 30, y: 86 - v, width: 18, height: v, rx: 2, fill: a }); }); }
    if (t === "gauge") kids = [h("path", { key: 1, d: "M38 78 A50 50 0 0 1 138 78", fill: "none", stroke: g, strokeWidth: 14 }), h("path", { key: 2, d: "M38 78 A50 50 0 0 1 118 38", fill: "none", stroke: a, strokeWidth: 14 }), h("line", { key: 3, x1: 124, y1: 26, x2: 112, y2: 42, stroke: "var(--ink)", strokeWidth: 3 })];
    else if (t === "number") kids = [h("rect", { key: 1, x: 30, y: 30, width: 96, height: 22, rx: 3, fill: a }), h("rect", { key: 2, x: 30, y: 60, width: 60, height: 8, rx: 2, fill: g })];
    else if (t === "line") kids = [h("polyline", { key: 1, points: "12,70 44,52 76,58 108,30 140,38 176,16", fill: "none", stroke: a, strokeWidth: 3 }), h("polyline", { key: 2, points: "12,78 44,66 76,70 108,52 140,56 176,40", fill: "none", stroke: "var(--chart-other)", strokeWidth: 2, strokeDasharray: "4 4" })];
    else if (t === "area") kids = [h("polygon", { key: 1, points: "12,70 44,52 76,58 108,30 140,38 176,16 176,88 12,88", fill: a, opacity: .25 }), h("polyline", { key: 2, points: "12,70 44,52 76,58 108,30 140,38 176,16", fill: "none", stroke: a, strokeWidth: 3 })];
    else if (t === "stackedline") kids = [h("polygon", { key: 1, points: "12,60 60,44 108,50 176,26 176,88 12,88", fill: b, opacity: .6 }), h("polygon", { key: 2, points: "12,74 60,64 108,68 176,52 176,88 12,88", fill: a })];
    else if (t === "vbar") kids = bars([40, 62, 30, 72, 54], false);
    else if (t === "hbar") kids = bars([96, 78, 60, 40], true);
    else if (t === "stacked") kids = [40, 62, 30, 72, 54].map(function (v, i) { return h("g", { key: i }, h("rect", { x: 22 + i * 30, y: 86 - v, width: 18, height: v * .55, rx: 2, fill: b }), h("rect", { x: 22 + i * 30, y: 86 - v * .43, width: 18, height: v * .43, rx: 2, fill: a })); });
    else if (t === "lastperiod") kids = [96, 78, 60, 40].map(function (v, i) { return h("g", { key: i }, h("rect", { x: 14, y: 6 + i * 22, width: v * 1.6, height: 8, rx: 2, fill: a }), h("rect", { x: 14, y: 15 + i * 22, width: (v - [8, -6, 10, -4][i]) * 1.6, height: 8, rx: 2, fill: a, opacity: 0.4 })); });
    else if (t === "grouped") kids = [[40, 52, 22], [56, 66, 30], [36, 48, 26]].map(function (gv, i) { return gv.map(function (v, k) { return h("rect", { key: i + "-" + k, x: 22 + i * 54 + k * 14, y: 86 - v, width: 12, height: v, rx: 2, fill: ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"][k] }); }); });
    else if (t === "groupedh") kids = [[120, 70, 40], [96, 104, 30]].map(function (gv, i) { return gv.map(function (v, k) { return h("rect", { key: i + "-" + k, x: 14, y: 8 + i * 44 + k * 12, width: v * 1.3, height: 9, rx: 2, fill: ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"][k] }); }); });
    else if (t === "stackedh") kids = [[90, 30, 26], [76, 28, 22], [60, 30, 12], [44, 14, 10]].map(function (gv, i) { var x = 14; return gv.map(function (v, k) { var r = h("rect", { key: i + "-" + k, x: x, y: 8 + i * 21, width: v - 2, height: 14, rx: k === 2 ? 2 : 0, fill: ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"][k] }); x += v; return r; }); });
    else if (t === "toplist") kids = [100, 82, 64, 44].map(function (v, i) { return h("g", { key: i }, h("rect", { x: 14, y: 12 + i * 21, width: 30, height: 6, rx: 2, fill: g }), h("rect", { x: 52, y: 10 + i * 21, width: v, height: 10, rx: 2, fill: a }), h("rect", { x: 158, y: 12 + i * 21, width: 18, height: 6, rx: 2, fill: "var(--line-strong)" })); });
    else if (t === "metriclist") kids = [0, 1, 2, 3].map(function (i) { return h("g", { key: i }, h("rect", { x: 14, y: 12 + i * 21, width: [60, 44, 70, 52][i], height: 6, rx: 2, fill: g }), h("rect", { x: 118, y: 10 + i * 21, width: 34, height: 10, rx: 2, fill: "var(--line-strong)" }), h("rect", { x: 158, y: 12 + i * 21, width: 18, height: 6, rx: 2, fill: a })); });
    else if (t === "funnel") kids = [160, 128, 100, 70].map(function (v, i) { return h("rect", { key: i, x: 14, y: 8 + i * 21, width: v, height: 15, rx: 2, fill: a }); });
    else if (t === "waterfall") kids = [h("rect", { key: 1, x: 16, y: 14, width: 26, height: 72, rx: 2, fill: a }), h("rect", { key: 2, x: 50, y: 14, width: 26, height: 14, rx: 2, fill: "var(--chart-3)" }), h("rect", { key: 3, x: 84, y: 28, width: 26, height: 8, rx: 2, fill: "var(--chart-3)" }), h("rect", { key: 4, x: 118, y: 36, width: 26, height: 7, rx: 2, fill: "var(--chart-3)" }), h("rect", { key: 5, x: 152, y: 43, width: 26, height: 43, rx: 2, fill: a })];
    else if (t === "treemap") kids = [h("rect", { key: 1, x: 12, y: 8, width: 84, height: 80, rx: 2, fill: a }), h("rect", { key: 2, x: 98, y: 8, width: 80, height: 46, rx: 2, fill: b }), h("rect", { key: 3, x: 98, y: 56, width: 46, height: 32, rx: 2, fill: "var(--chart-3)" }), h("rect", { key: 4, x: 146, y: 56, width: 32, height: 32, rx: 2, fill: "var(--chart-4)" })];
    else if (t === "histogram") kids = [10, 24, 44, 62, 52, 30, 16, 8].map(function (v, i) { return h("rect", { key: i, x: 14 + i * 21, y: 86 - v, width: 20, height: v, rx: 2, fill: a }); });
    else if (t === "calendar") kids = [0, 1, 2, 3, 4, 5, 6].map(function (r) { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (c) { return h("rect", { key: r + "-" + c, x: 14 + c * 15, y: 8 + r * 11, width: 12, height: 9, rx: 2, fill: r === 6 ? g : a, opacity: r === 6 ? 1 : [0.25, 0.5, 0.75, 1][(r * 5 + c * 3) % 4] }); }); });
    else if (t === "scatter") kids = [[24, 70], [40, 62], [52, 66], [66, 54], [80, 50], [92, 56], [108, 42], [122, 38], [134, 44], [150, 30], [164, 26], [100, 60], [60, 48]].map(function (p, i) { return h("circle", { key: i, cx: p[0], cy: p[1], r: 4, fill: a }); });
    else if (t === "barline") kids = [40, 56, 48, 64, 52, 70].map(function (v, i) { return h("rect", { key: i, x: 20 + i * 26, y: 86 - v, width: 16, height: v, rx: 2, fill: a, opacity: 0.85 }); }).concat([h("polyline", { key: "l", points: "28,40 54,34 80,42 106,26 132,30 158,18", fill: "none", stroke: b, strokeWidth: 2.5 })]);
    else if (t === "sunburst") kids = [h("circle", { key: 1, cx: 95, cy: 48, r: 22, fill: "none", stroke: a, strokeWidth: 14 }), h("circle", { key: 2, cx: 95, cy: 48, r: 38, fill: "none", stroke: a, strokeWidth: 12, opacity: 0.6, strokeDasharray: "60 6 40 6 30 6" })];
    else if (t === "radar") kids = [h("polygon", { key: 1, points: "95,8 135,36 120,84 70,84 55,36", fill: "none", stroke: g }), h("polygon", { key: 2, points: "95,16 128,38 112,74 78,80 62,40", fill: "none", stroke: a, strokeWidth: 2.5 }), h("polygon", { key: 3, points: "95,30 122,40 106,64 80,70 70,44", fill: "none", stroke: b, strokeWidth: 2.5 })];
    else if (t === "bubble") kids = [[40, 66, 8], [70, 50, 14], [104, 58, 6], [128, 34, 18], [160, 44, 10]].map(function (p, i) { return h("circle", { key: i, cx: p[0], cy: p[1], r: p[2], fill: ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"][i], opacity: 0.75 }); });
    else if (t === "map") kids = [h("path", { key: 1, d: "M70 6l26 8 8 22-8 20 18 18-4 18H64l-8-16 10-22-6-24z", fill: "none", stroke: "var(--line-strong)" })].concat([[88, 40, 9], [96, 58, 6], [80, 66, 4]].map(function (p, i) { return h("circle", { key: "c" + i, cx: p[0], cy: p[1], r: p[2], fill: a, opacity: 0.7 }); }));
    else if (t === "split") kids = [h("rect", { key: 1, x: 12, y: 36, width: 84, height: 24, rx: 3, fill: a }), h("rect", { key: 2, x: 98, y: 36, width: 48, height: 24, rx: 3, fill: b }), h("rect", { key: 3, x: 148, y: 36, width: 30, height: 24, rx: 3, fill: "var(--chart-3)" })];
    else if (t === "donut") kids = [h("circle", { key: 1, cx: 95, cy: 48, r: 30, fill: "none", stroke: b, strokeWidth: 14 }), h("circle", { key: 2, cx: 95, cy: 48, r: 30, fill: "none", stroke: a, strokeWidth: 14, strokeDasharray: "118 189", transform: "rotate(-90 95 48)" })];
    else if (t === "heatmap") kids = [0, 1, 2, 3].map(function (r) { return [0, 1, 2, 3, 4, 5].map(function (c) { return h("rect", { key: r + "-" + c, x: 14 + c * 28, y: 8 + r * 21, width: 24, height: 17, rx: 2, fill: a, opacity: [.15, .35, .6, .9][(r * 3 + c * 5) % 4] }); }); });
    else kids = [0, 1, 2, 3].map(function (r) { return [0, 1, 2].map(function (c) { return h("rect", { key: r + "-" + c, x: 14 + c * 56, y: 10 + r * 20, width: 50, height: 13, rx: 2, fill: r === 0 ? "var(--line-strong)" : g }); }); });
    return h("svg", { viewBox: "0 0 190 96", width: 190, height: 96, "aria-hidden": true }, kids);
  }
  function pickThumb(kind) {
    return h("svg", { viewBox: "0 0 190 96", width: 190, height: 96, "aria-hidden": true }, [0, 1, 2, 3].map(function (r) { return [0, 1, 2, 3].map(function (c) {
      var on = kind === "metric" ? (c === 2 && r > 0) : (c === 0 && r > 0);
      return h("rect", { key: r + "-" + c, x: 8 + c * 45, y: 10 + r * 20, width: 39, height: 14, rx: 2, fill: on ? (kind === "metric" ? "var(--chart-1)" : "var(--chart-2)") : "var(--neutral-soft)" });
    }); }));
  }
  /* Two-pane picker: what the item means on the left, search and ticks on the right, then Clear and Apply. */
  function ExPicker(props) {
    var React = R();
    var cats = props.categories || [], all = [];
    cats.forEach(function (c) { c.items.forEach(function (it) { all.push(Object.assign({ cat: c.name }, it)); }); });
    var first = cats.find(function (c) { return c.items.some(function (it) { return (props.value || []).indexOf(it.key) >= 0; }); });
    var cat = React.useState(cats.length === 1 ? cats[0].name : first ? first.name : null), q = React.useState(""), sel = React.useState(props.value || []), hov = React.useState(null);
    var query = q[0].trim().toLowerCase();
    var shown = query ? all.filter(function (it) { return it.label.toLowerCase().indexOf(query) >= 0; }) : cat[0] ? all.filter(function (it) { return it.cat === cat[0]; }) : null;
    function toggle(it) {
      var cur = sel[0], on = cur.indexOf(it.key) >= 0, next;
      if (on) next = cur.filter(function (k) { return k !== it.key; });
      else { next = it.group ? cur.filter(function (k) { var o = all.find(function (x) { return x.key === k; }); return !o || o.group !== it.group; }) : cur.slice(); next.push(it.key); }
      sel[1](next);
    }
    var info = hov[0] || all.find(function (it) { return sel[0].indexOf(it.key) >= 0; });
    var full = props.max && sel[0].length >= props.max;
    /* An item that can't be used with what is ticked now shows greyed out with the reason (props.whyFor), like Shopify. */
    function whyOf(it) { return it.why || (props.whyFor ? props.whyFor(it, sel[0]) : null); }
    var blocked = props.whyFor ? all.filter(function (it) { return props.whyFor(it, sel[0]); }) : [];
    return h("div", { className: "bb-expick", role: "dialog", "aria-label": props.title },
      h("div", { className: "bb-expick-info" }, h("div", { className: "bb-expick-thumb" }, pickThumb(props.kind)),
        info ? h(React.Fragment, null, h("h3", null, info.label), info.description ? h("p", null, info.description) : null, info.formula ? h("p", { className: "bb-expick-formula" }, info.formula) : null) : null,
        h("p", null, props.about)),
      h("div", { className: "bb-expick-list" },
        h("div", { className: "bb-expick-top" }, h(Input, { size: "sm", icon: "search", placeholder: props.searchLabel, "aria-label": props.searchLabel, value: q[0], autoFocus: true, onChange: function (e) { q[1](e.target.value); } })),
        !query && cat[0] && cats.length > 1 ? h("button", { type: "button", className: "bb-expick-back", onClick: function () { cat[1](null); } }, h(Icon, { name: "arrow-left", size: 16 }), cat[0]) : null,
        h("div", { className: "bb-expick-rows" },
          shown ? (shown.length ? shown.map(function (it) {
            var on = sel[0].indexOf(it.key) >= 0, why = whyOf(it) || (!on && full && !it.group ? props.maxWhy : null);
            return h("label", { key: it.key, className: cx("bb-expick-row", on && "bb-on", why && "bb-off"), title: why || undefined, onMouseEnter: function () { hov[1](it); }, onFocus: function () { hov[1](it); } },
              h("input", { type: "checkbox", checked: on, disabled: !!why, onChange: function () { toggle(it); } }),
              h("span", { className: "bb-expick-box", "aria-hidden": true }, on ? h(Icon, { name: "check", size: 14 }) : null),
              h("span", { className: "bb-expick-label" }, it.label, query && cats.length > 1 ? h("small", null, " · " + it.cat) : null),
              why ? h("small", null, why) : it.small ? h("small", null, it.small) : null);
          }) : h("p", { className: "bb-expick-none" }, "Nothing matches “" + q[0] + "”"))
          : cats.map(function (c) {
            var n = c.items.filter(function (it) { return sel[0].indexOf(it.key) >= 0; }).length;
            var allOff = c.items.length && c.items.every(function (it) { return whyOf(it); }), offWhy = allOff ? whyOf(c.items[0]) : null;
            return h("button", { key: c.name, type: "button", className: cx("bb-expick-row bb-expick-cat", allOff && "bb-off-cat"), onClick: function () { cat[1](c.name); } },
              h("span", { className: "bb-expick-label" }, c.name), n ? h("small", null, n + " chosen") : offWhy ? h("small", null, offWhy) : null, h(Icon, { name: "chevron-right", size: 16 }));
          }),
          blocked.length && props.blockNote && (!shown || shown.some(function (it) { return blocked.indexOf(it) >= 0; })) ? h("p", { className: "bb-expick-note" }, props.blockNote(sel[0])) : null),
        props.extra ? props.extra(query ? null : cat[0]) : null,
        h("div", { className: "bb-expick-foot" }, h(Button, { variant: "ghost", size: "sm", onClick: function () { sel[1]([]); } }, "Clear"),
          h(Button, { size: "sm", disabled: props.min && sel[0].length < props.min, disabledReason: props.minWhy, onClick: function () { props.onApply(sel[0]); props.onClose(); } }, "Apply"))));
  }
  function ExSection(props) {
    var React = R();
    var open = React.useState(false), ref = usePopover(open);
    function close() { open[1](false); }
    return h("div", { className: "bb-ex-sec", ref: ref },
      h("div", { className: "bb-ex-sec-head" }, h("h2", { className: "bb-ex-sec-title" }, props.title),
        props.trigger ? null : h(IconButton, { icon: "plus", label: props.addLabel, size: "sm", variant: "outline", "aria-expanded": open[0], onClick: function () { open[1](!open[0]); } })),
      h("p", { className: "bb-ex-sec-q" }, props.question),
      props.trigger ? props.trigger(open[0], function () { open[1](!open[0]); }) : null,
      props.children,
      open[0] ? h("div", { className: cx("bb-expop", props.wide && "bb-expop-wide") }, props.picker(close)) : null);
  }
  function exItem(key, label, small, onRemove, extra) {
    return h("div", { key: key, className: "bb-ex-item" }, h("span", { className: "bb-ex-item-label" }, label, small ? h("small", null, small) : null),
      extra || null,
      onRemove ? h(IconButton, { icon: "x", label: "Remove " + label, size: "sm", variant: "ghost", onClick: onRemove }) : null);
  }
  function ruleText(r, f) {
    var t = f.type === "number" ? "number" : f.type === "date" ? "date" : f.type === "choice" ? "choice" : "text";
    var op = (OPS[t].find(function (o) { return o[0] === r.op; }) || ["", r.op || "is"])[1];
    var noVal = ["empty", "filled", "past", "future"].indexOf(r.op) >= 0;
    return op + (noVal ? "" : " " + (r.value == null ? "" : r.value) + (r.op === "ago" || r.op === "within" ? " days" : ""));
  }
  function Explore(props) {
    var React = R();
    var sources = props.sources && props.sources.length ? props.sources : [props.source || { fields: [], rows: [] }];
    var orig = props.view || { name: "", measure: { agg: "count" }, show: "number" };
    var ctx0 = props.context || {};
    var dv = React.useState(orig), raw = dv[0];
    var sendSt = React.useState(false), tgtDlg = React.useState(null);
    React.useEffect(function () { dv[1](orig); }, [orig && orig.id]);
    var src = sources.find(function (x) { return x.key === raw.source; }) || sources[0];
    var fields = withEach(src), fm = fieldMap(fields);
    var v = resolveView(raw, src);
    var range = React.useState(ctx0.range || { preset: "30d" });
    var cmp = React.useState(ctx0.compare || (ctx0.range && ctx0.range.compare) || "none");
    var picked = React.useState(null), naming = React.useState(null), recOnly = React.useState(false);
    var rootRef = React.useRef(null);
    var ctx = { range: range[0], compare: cmp[0], now: ctx0.now };
    useModal(!!props.open, rootRef, function () { if (rootRef.current && rootRef.current.querySelector(".bb-expop")) return; if (props.onBack) props.onBack(); });
    if (!props.open) return null;
    var res = withTargets(runView(src.rows, Object.assign({ dateField: src.dateField, rowKey: src.rowKey || "id" }, v), fields, ctx), src, v, fields, ctx);
    var isEach = gfOf(v) && gfOf(v).type === "each", isBand = gfOf(v) && gfOf(v).type === "number" && !gfOf(v).group;
    function gfOf(x) { return fieldMap(fields)[x.groupBy]; }
    function dimName(f) { return !f ? "" : f.type === "number" && !f.group ? f.label + " (bands)" : f.label; }
    var gf = fm[v.groupBy], isDate = gf && gf.type === "date";
    var distinct = gf && !isDate ? (function () { var seen = {}; (src.rows || []).forEach(function (r) { var x = r[v.groupBy]; seen[x == null || x === "" ? "(blank)" : String(x)] = 1; }); return Object.keys(seen).length; })() : null;
    /* When a change leaves the chart unable to show the data, move to the first chart that suits it.
       Compare is left out of that test, so Bars with last period is kept while Compare is off and comes back when it is on. */
    function fixShow(n, s) {
      var nfm = fieldMap(withEach(s)), rv = resolveView(n, s);
      var cur = SHOW_AS.find(function (x) { return x.value === n.show; });
      /* A different kind of first dimension (categories, dates, number bands, each record) gets the chart that suits it best. */
      var kindOf = function (f) { return !f ? "none" : f.type === "each" ? "each" : f.type === "number" && !f.group ? "bands" : f.type === "date" ? "date" : "cat"; };
      var kindChanged = kindOf(nfm[n.groupBy]) !== kindOf(fieldMap(withEach(src))[raw.groupBy]) && kindOf(fieldMap(withEach(src))[raw.groupBy]) !== "none";
      if (!kindChanged && !showAllowed(cur, rv, nfm, null) && !(n.show === "number" && n.groupBy && !raw.groupBy)) return n;
      var g = nfm[rv.groupBy], date = g && g.type === "date", run = date && ["dow", "hour", "moy"].indexOf(rv.groupDate || "day") < 0, on = cmp[0] !== "none";
      var prefs = !g ? ["number"] : g.type === "each" ? ((rv.measures || []).length ? ["scatter", "toplist", "table"] : ["toplist", "table"]) : g.type === "number" && !g.group ? ["histogram", "vbar"]
        : rv.splitBy ? (run ? ["stackedline", "grouped", "heatmap"] : ["stacked", "grouped", "heatmap"]) : run ? ["line"] : date ? ["vbar"] : on ? ["lastperiod", "hbar"] : ["hbar"];
      n.show = prefs.find(function (k) { return !showAllowed(SHOW_AS.find(function (x) { return x.value === k; }), rv, nfm, null, { compare: cmp[0] }); }) || "table";
      return n;
    }
    function set(patch) { dv[1](fixShow(Object.assign({}, raw, patch), src)); }
    var changes = viewChanges(orig, raw);
    if (JSON.stringify(orig.measures || []) !== JSON.stringify(raw.measures || []) && changes.indexOf("measure") < 0) changes.unshift("measure");
    changes = changes.map(function (c) { return c === "measure" ? "metrics" : c === "grouping" || c === "split" ? "dimensions" : c; }).filter(function (c, i, a) { return a.indexOf(c) === i; });
    var isNew = !!props.isNew, dirty = changes.length > 0;
    var name = orig.name || (isNew ? "New exploration" : measureName(v, fields));
    var mname = measureName(v, fields), fmt = function (x) { return fmtMeasure(x, v, fields); };
    var showNow = chartTypeOf(v, fm, ctx);
    function dataName(s) { return String(s.nounOne || s.label || "this").toLowerCase(); }

    /* ---- metrics ---- */
    var metricCats = [], curMeasures = [v.measure].concat(v.measures || []);
    sources.forEach(function (s) { metricsOf(s).forEach(function (m) {
      var cn = m.category || s.label || "Numbers", c = metricCats.find(function (x) { return x.name === cn; });
      if (!c) { c = { name: cn, items: [] }; metricCats.push(c); }
      c.items.push({ key: s.key + "::" + m.key, label: m.label, small: m.unit || (m.agg === "count" ? "count" : ""), description: m.description, formula: m.formula, src: s.key });
    }); });
    var metricValue = curMeasures.filter(function (m) { return m.metric; }).map(function (m) { return src.key + "::" + m.metric; });
    /* Metrics from data that can't be combined with the ticked ones are greyed out, so every ticked metric comes from one source. */
    function metricWhy(it, keys) {
      if (!keys.length) return null;
      var sk = keys[0].split("::")[0]; if (it.src === sk) return null;
      return "Can't be combined with " + dataName(sources.find(function (x) { return x.key === sk; }) || src) + " data";
    }
    function metricNote(keys) { var s0 = keys.length ? sources.find(function (x) { return x.key === keys[0].split("::")[0]; }) : null; return s0 ? "To use them, remove the " + dataName(s0) + " metrics first." : ""; }
    function applyMetrics(keys) {
      if (!keys.length) return;
      var sk = keys[0].split("::")[0], same = keys.filter(function (k) { return k.split("::")[0] === sk; });
      var ms = same.map(function (k) { return { metric: k.split("::")[1] }; });
      var patch = { measure: ms[0], measures: ms.slice(1) };
      if (sk !== (raw.source || sources[0].key)) {
        /* Another source: keep the dimensions and filters it shares (the same field), drop the rest. */
        var ns = sources.find(function (x) { return x.key === sk; }), nfm2 = fieldMap(withEach(ns));
        var keep = function (k) { return k && nfm2[k] && fm[k] && nfm2[k].type === fm[k].type ? k : ""; };
        var gb = keep(raw.groupBy), sb = keep(raw.splitBy); if (!gb && sb) { gb = sb; sb = ""; }
        dv[1](fixShow(Object.assign({}, raw, patch, { source: sk, groupBy: gb, splitBy: sb, filters: (raw.filters || []).filter(function (r) { return !r.field || keep(r.field); }) }), ns));
        return;
      }
      set(patch);
    }
    function removeMeasure(i) { var list = [raw.measure].concat(raw.measures || []); list.splice(i, 1); set({ measure: list[0], measures: list.slice(1) }); }

    /* ---- dimensions ---- */
    var dateFields = fields.filter(function (f) { return f.type === "date"; });
    var timeField = isDate ? v.groupBy : (src.dateField || (dateFields[0] && dateFields[0].key));
    var pendDate = React.useState(null), useDate = pendDate[0] || timeField;
    var dimCats = [], nounOne0 = String(src.nounOne || src.noun || "record").toLowerCase();
    fields.forEach(function (f) {
      if (f.type === "date") return;
      if (f.type !== "choice" && f.type !== "text" && !f.group) return;
      var cn = f.category || src.label || "Details", c = dimCats.find(function (x) { return x.name === cn; });
      if (!c) { c = { name: cn, items: [] }; dimCats.push(c); }
      c.items.push({ key: "f:" + f.key, label: f.label, description: f.description || "One row for each " + String(f.label).toLowerCase() + "." });
    });
    /* Dimensions that only other data has are listed greyed out: they can't be used with these metrics. */
    sources.forEach(function (s) {
      if (s.key === src.key) return;
      (s.fields || []).forEach(function (f) {
        if (fm[f.key] || f.type === "date" || (f.type !== "choice" && f.type !== "text" && !f.group)) return;
        var cn = f.category || s.label || "Details", c = dimCats.find(function (x) { return x.name === cn; });
        if (!c) { c = { name: cn, items: [] }; dimCats.push(c); }
        if (!c.items.some(function (x) { return x.label === f.label; })) c.items.push({ key: "x:" + s.key + ":" + f.key, label: f.label, description: f.description || "One row for each " + String(f.label).toLowerCase() + ".", src: s.key });
      });
    });
    function dimWhy(it) { return it.src && it.src !== src.key ? "Can't be combined with " + dataName(src) + " data" : null; }
    var hasTime = (src.rows || []).slice(0, 50).some(function (r) { return /T\d\d:\d\d/.test(String(r[useDate])) || (r[useDate] instanceof Date && r[useDate].getHours() + r[useDate].getMinutes() > 0); });
    /* One row per record, and number fields cut into bands. */
    dimCats.push({ name: "Records", items: [{ key: "e:__each", label: "Each " + nounOne0, description: "One row for each " + nounOne0 + ", not grouped. For a scatter, a top list or to list every " + nounOne0 + " in the table. Shows up to 500: narrow the dates or add a filter for more." }] });
    var numFields = (src.fields || []).filter(function (f) { return f.type === "number" && !f.group && f.filter !== false; });
    if (numFields.length) dimCats.push({ name: "Number bands", items: numFields.map(function (f) { return { key: "b:" + f.key, label: f.label + " (bands)", description: String(f.label) + " cut into bands of equal width, chosen to fit the data. For a histogram, or with bars and the table." }; }) });
    if (dateFields.length) dimCats.push({ name: "Time", items: LENSES.map(function (l) { return { key: "t:" + l[0], label: l[1], description: l[2], group: "t", why: l[0] === "hour" && !hasTime ? "Needs a time of day" : null }; }) });
    var dimValue = [];
    if (v.groupBy) dimValue.push(isDate ? "t:" + (v.groupDate || "day") : isEach ? "e:__each" : isBand ? "b:" + v.groupBy : "f:" + v.groupBy);
    if (v.splitBy) dimValue.push("f:" + v.splitBy);
    function applyDims(keys) {
      var t = keys.find(function (k) { return k.charAt(0) === "t"; }), fs = keys.filter(function (k) { return k.charAt(0) === "f"; }).map(function (k) { return k.slice(2); });
      var e = keys.find(function (k) { return k.charAt(0) === "e"; }), b = keys.find(function (k) { return k.charAt(0) === "b"; });
      /* Each record stands alone (no split); a band or a time lens goes first, a field splits it. */
      var patch = e ? { groupBy: "__each", splitBy: "" } : b ? { groupBy: b.slice(2), splitBy: fs[0] || "" } : t ? { groupBy: useDate, groupDate: t.slice(2), splitBy: fs[0] || "" } : { groupBy: fs[0] || "", splitBy: fs[1] || "" };
      pendDate[1](null); set(patch);
    }
    function removeDim(i) { if (i === 0) set(v.splitBy ? { groupBy: v.splitBy, splitBy: "" } : { groupBy: "", splitBy: "" }); else set({ splitBy: "" }); }

    /* ---- records behind a group ---- */
    function recordsFor(i, key) {
      var g = res.groups[i]; if (!g) return null;
      var rows = g.rows, sLabel = null;
      if (key && key !== "value" && v.splitBy) {
        var se = res.series.find(function (x) { return x.key === key; });
        if (se) { sLabel = se.label; var top = res.series.filter(function (x) { return x.label !== "Other"; }).map(function (x) { return x.label; });
          rows = rows.filter(function (r) { var val = r[v.splitBy]; val = val == null || val === "" ? "(blank)" : String(val); return se.label === "Other" ? top.indexOf(val) < 0 : val === se.label; }); }
      }
      var gl = isDate && (v.groupDate || "day") === "week" ? String(g.label).replace(/^w\/c /, "week of ") : g.label;
      return { title: (sLabel ? sLabel + ", " : "") + gl, rows: rows };
    }
    function pick(i, key) {
      if (key === "all") { var stp = waterfallSteps(res, v, fields)[i]; picked[1]({ title: (stp ? stp.label + ": " : "") + "every " + nounOne + " in the dates", rows: res.rows || [] }); return; }
      if (isEach && props.onOpenRecord && res.groups[i]) { props.onOpenRecord(res.groups[i].rows[0]); return; }
      if (key === "step") { var st = funnelSteps(res, v, fields)[i]; if (st) picked[1]({ title: i ? st.label + " or later" : st.label, rows: st.rows }); return; }
      picked[1](recordsFor(i, key));
    }
    var noun = src.noun || "records", nounOne = src.nounOne || noun.replace(/es$|s$/, "");
    var recCols = (src.recordColumns || fields.slice(0, 6).map(function (f) { return f.key; })).map(function (k) {
      var f = fm[k] || { key: k, label: k };
      return { key: f.key, label: f.label + (f.unit && f.unit !== "£" ? " (" + f.unit + ")" : ""), align: f.type === "number" ? "right" : undefined, format: fmtCell(f) };
    });

    /* ---- the table under the chart ---- */
    var extra = v.measures || [];
    var hasPrev = !v.splitBy && res.groups.some(function (g) { return g.prev != null; });
    var tableRows = res.groups.map(function (g, i) {
      var o = { id: i, group: g.label, value: g.value, prev: g.prev, change: g.prev != null && g.value != null ? Math.round((g.value - g.prev) * 100) / 100 : null };
      res.series.forEach(function (s2) { o[s2.key] = g[s2.key]; });
      extra.forEach(function (m, j) { o["m" + j] = mval(g.rows, m); });
      return o;
    });
    var dimLabel = gf ? (isDate ? lensName(v.groupDate || "day") : dimName(gf)) : "Group";
    var tableCols = [{ key: "group", label: dimLabel }].concat(res.series.map(function (s2) { return { key: s2.key, label: s2.label, align: "right", format: fmt }; }));
    tableCols.push({ key: "value", label: res.series.length ? (canTotal(v.measure) ? "Total" : "Overall") : mname, align: "right", format: fmt });
    extra.forEach(function (m, j) { tableCols.push({ key: "m" + j, label: measureName({ measure: m }, fields), align: "right", format: function (x) { return fmtMeasure(x, { measure: m }, fields); } }); });
    if (hasPrev) {
      tableCols.push({ key: "prev", label: "Period before", align: "right", format: fmt });
      tableCols.push({ key: "change", label: "Change", align: "right", format: function (x) { return x == null ? "–" : (x > 0 ? "+" : x < 0 ? "−" : "") + (v.measure.percent ? fmt(Math.abs(x)).replace("%", " points") : fmt(Math.abs(x))); } });
    }
    /* The bottom row: sums where a figure adds up, and the figure for all the rows together where it does not (a %, an average). */
    function overall(m, f2) { return function (rs) { var all = []; rs.forEach(function (r) { all = all.concat(res.groups[r.id].rows); }); return f2(mval(all, m)); }; }
    var totals = {};
    if (canTotal(v.measure)) { res.series.forEach(function (s2) { totals[s2.key] = "sum"; }); totals.value = "sum"; if (hasPrev) totals.prev = "sum"; }
    else if (!res.series.length) { totals.value = overall(v.measure, fmt); if (hasPrev && res.prevValue != null) totals.prev = fmt(res.prevValue); }
    extra.forEach(function (m, j) { totals["m" + j] = canTotal(m) ? "sum" : overall(m, function (x) { return fmtMeasure(x, { measure: m }, fields); }); });

    /* ---- panel ---- */
    var rules = (raw.filters || []);
    var vizNow = SHOW_AS.find(function (t) { return t.value === showNow; }) || SHOW_AS[0];
    var panel = h("aside", { className: "bb-ex-panel", "aria-label": "Set up the chart" },
      h(ExSection, { title: "Metrics", question: "What data", addLabel: "Add or change metrics",
        picker: function (close) { return h(ExPicker, { kind: "metric", title: "Metrics", categories: metricCats, value: metricValue, onApply: applyMetrics, onClose: close, searchLabel: "Search metrics", min: 1, minWhy: "Choose at least one metric",
          whyFor: sources.length > 1 ? metricWhy : null, blockNote: metricNote,
          about: "Metrics are the numbers. They show as the columns of the table." }); } },
        curMeasures.map(function (m, i) {
          var tgList = targetsFor(src, m), tgNow = tgList.length ? targetFor(src, m, v.filters, res.range.from, res.range.to) : null;
          var small = [i === 0 && curMeasures.length > 1 ? "on the chart" : null, tgNow && tgNow.value != null ? "target " + fmtMeasure(tgNow.value, { measure: m }, fields) : null].filter(Boolean).join(" · ") || null;
          var tb = props.onSetTarget && (m.metric || m.key) ? h(IconButton, { icon: "target", label: "Set a target for " + measureName({ measure: m }, fields), size: "sm", variant: "ghost", onClick: function () { tgtDlg[1](m); } }) : null;
          return exItem("m" + i, measureName({ measure: m }, fields), small, curMeasures.length > 1 ? function () { removeMeasure(i); } : null, tb); })),
      h(ExSection, { title: "Dimensions", question: "Through what lens", addLabel: "Add or change dimensions",
        picker: function (close) { return h(ExPicker, { kind: "dim", title: "Dimensions", categories: dimCats, value: dimValue, onApply: applyDims, onClose: function () { pendDate[1](null); close(); }, searchLabel: "Search dimensions", max: 2, maxWhy: "Two at most",
          whyFor: sources.length > 1 ? dimWhy : null, blockNote: function () { return "Greyed out dimensions belong to other data. To use them, choose metrics from that data first."; },
          about: "Dimensions are the lens. They show as the rows of the table.",
          extra: function (cat) { return cat === "Time" && dateFields.length > 1 ? h("fieldset", { className: "bb-expick-dates" }, h("legend", null, "Which date"),
            dateFields.map(function (f) { return h("label", { key: f.key, className: cx("bb-expick-row", useDate === f.key && "bb-on") }, h("input", { type: "radio", name: "bb-ex-date", checked: useDate === f.key, onChange: function () { pendDate[1](f.key); } }),
              h("span", { className: "bb-expick-box bb-expick-radio", "aria-hidden": true }, useDate === f.key ? h("i", null) : null), h("span", { className: "bb-expick-label" }, f.label)); })) : null; } }); } },
        v.groupBy ? exItem("d0", isDate ? lensName(v.groupDate || "day") : dimName(gf), isDate ? "by " + gf.label.toLowerCase() : null, function () { removeDim(0); }) : h("p", { className: "bb-ex-none" }, "None. The chart shows one figure."),
        v.splitBy ? exItem("d1", (fm[v.splitBy] || {}).label, "split", function () { removeDim(1); }) : null),
      h(ExSection, { title: "Visualisation", question: "How it is shown",
        trigger: function (open, toggle) { return h("button", { type: "button", className: "bb-ex-viz", "aria-haspopup": "dialog", "aria-expanded": open, onClick: toggle }, h(Icon, { name: vizNow.icon, size: 16 }), h("span", null, vizNow.label), h(Icon, { name: "chevron-down", size: 16 })); },
        picker: function (close) { return h(ExVizPicker, { view: v, fm: fm, distinct: distinct, current: showNow, ctx: ctx, onChoose: function (t) { set({ show: t }); close(); } }); } }),
      h(ExSection, { title: "Filters", question: "Only these records", addLabel: "Add or change filters", wide: true,
        picker: function (close) { return h("div", { className: "bb-expick bb-expick-filters", role: "dialog", "aria-label": "Filters" },
          h(FilterRules, { fields: src.fields || [], value: rules, onChange: function (f) { set({ filters: f }); }, emptyText: "No filters. The chart uses every record in the dates." }),
          h("div", { className: "bb-expick-foot" }, h(Button, { size: "sm", onClick: close }, "Done"))); } },
        rules.filter(function (r) { return r.field && fm[r.field]; }).map(function (r, i) { return exItem("f" + i, fm[r.field].label, ruleText(r, fm[r.field]), function () { set({ filters: rules.filter(function (x) { return x !== r; }) }); }); }),
        rules.filter(function (r) { return r.field; }).length ? null : h("p", { className: "bb-ex-none" }, "None. Every record in the dates.")));

    var ms2 = (v.measures || [])[0], m2name = ms2 ? measureName({ measure: ms2 }, fields) : "", allMs = [v.measure].concat(v.measures || []);
    var title = showNow === "waterfall" ? "From " + mname.toLowerCase() + " to " + measureName({ measure: allMs[allMs.length - 1] }, fields).toLowerCase()
      : showNow === "scatter" && ms2 ? (isEach ? dimName(gf) + ": " : "") + m2name + " against " + mname.toLowerCase()
      : showNow === "bubble" && allMs.length >= 3 ? m2name + " against " + mname.toLowerCase() + ", sized by " + measureName({ measure: allMs[2] }, fields).toLowerCase()
      : showNow === "radar" ? dimName(gf) + ": compared across " + allMs.length + " metrics"
      : showNow === "map" ? mname + " by " + String(dimName(gf)).toLowerCase() + ", on a map"
      : showNow === "barline" && ms2 ? mname + " and " + m2name.toLowerCase() + " by " + (isDate ? lensName(v.groupDate || "day").toLowerCase() : String(dimName(gf)).toLowerCase())
      : showNow === "metriclist" ? "Key figures" : mname + (v.groupBy ? " by " + (isDate ? lensName(v.groupDate || "day").toLowerCase() : String(gf.label).toLowerCase()) : "") + (v.splitBy ? ", split by " + String((fm[v.splitBy] || {}).label).toLowerCase() : "");
    var filterLine = rules.filter(function (r) { return r.field && fm[r.field]; }).map(function (r) { return fm[r.field].label + " " + ruleText(r, fm[r.field]); }).join(" · ");
    var clickWord = showNow === "donut" ? "slice" : showNow === "heatmap" ? "cell" : /line|area/.test(showNow) ? "point" : showNow === "toplist" ? "row" : showNow === "stackedh" ? "part of a bar" : "bar";
    var hint = showNow === "funnel" ? "Click a step to see the " + noun + " that reached it. The table counts each step on its own."
      : showNow === "scatter" ? (isEach ? "One dot for each " + nounOne + ". Click a dot to " + (props.onOpenRecord ? "open it." : "see it.") : "One dot for each " + String(dimName(gf)).toLowerCase() + ". Click a dot to see the " + noun + " behind it.") + " The table lists every figure."
      : showNow === "treemap" ? "Each block is sized by its share of the total. Click a block to see the " + noun + " behind it."
      : showNow === "sunburst" ? "Click a part of a ring to see the " + noun + " behind it. The table lists every figure."
      : showNow === "radar" ? "Hover a point for its figure. Click a name in the legend to hide it. The table lists every figure."
      : showNow === "bubble" ? "A bubble's area follows " + (allMs[2] ? measureName({ measure: allMs[2] }, fields).toLowerCase() : "the third metric") + ": twice the area, twice as much. Click a bubble to see the " + noun + " behind it."
      : showNow === "gauge" ? "The marker is the target that applies to these dates and records. Set a target from the metric in the panel."
      : showNow === "map" ? "A bubble's area follows the figure. The map is a plain outline zoomed to the places, with no map service. Click a bubble to see the " + noun + " behind it."
      : showNow === "calendar" ? "Darker days have a higher figure. Click a day to see the " + noun + " behind it."
      : showNow === "barline" ? "Bars use the left scale and the line uses the right. Click a " + (isDate ? lensName(v.groupDate || "day").toLowerCase() : "bar") + " to see the " + noun + " behind it."
      : showNow === "histogram" ? "Each bar counts the " + noun + " in that band. Click a bar to see them. The table lists each band."
      : "Click a " + clickWord + (showNow === "toplist" ? "" : " or a row in the table") + " to see the " + noun + " behind it." + (extra.length ? " The chart shows " + mname.toLowerCase() + "; the table shows every metric." : "");
    function save() { if (isNew || !orig.name) naming[1]({ mode: "save", name: orig.name || title }); else if (props.onSave) props.onSave(raw); }
    var more = [
      props.onSaveAsNew && !isNew ? { label: "Save as new view", icon: "copy", onClick: function () { naming[1]({ mode: "new", name: name + " (copy)" }); } } : null,
      props.onSaveAsReport && !v.measure.ratio && (!isDate || ["day", "week", "month"].indexOf(v.groupDate || "day") >= 0) ? { label: "Save as report", icon: "file", onClick: function () { props.onSaveAsReport(Object.assign({}, v, { name: name, range: range[0], compare: cmp[0] })); } } : null,
      v.groupBy ? { label: "Export", icon: "download", onClick: function () { downloadCSV(name, tableRows, tableCols); } } : null,
      { label: "Print", icon: "printer", onClick: function () { window.print(); } }
    ].filter(Boolean);
    return h("div", { className: "bb-modal-root bb-viewdetail bb-explore", ref: rootRef, role: "dialog", "aria-modal": true, "aria-label": name, tabIndex: -1 },
      h("div", { className: "bb-vd-inner" },
        h(Button, { variant: "ghost", size: "sm", icon: "arrow-left", className: "bb-vd-back", onClick: props.onBack }, props.backLabel || "Back to Analytics"),
        h("div", { className: "bb-vd-head" },
          h("div", null, h("h1", { className: "bb-vd-title" }, name), h("p", { className: "bb-vd-sub" }, viewSummary(v, res, fields, sources.length > 1 ? src : null))),
          h("div", { className: "bb-pagehead-actions" }, h(MoreActions, { items: more }),
            props.destinations && props.onSendToDashboard ? h(Button, { variant: "secondary", icon: "send", onClick: function () { sendSt[1](true); } }, "Send to dashboard") : null,
            props.onSetTarget ? h(TargetDialog, { open: !!tgtDlg[0], onClose: function () { tgtDlg[1](null); }, metric: tgtDlg[0] || {}, source: src, filters: (raw.filters || []).filter(function (r) { var f = fm[r.field]; return f && f.type === "choice" && (r.op || "is") === "is"; }), user: props.user, now: ctx0.now, onSave: props.onSetTarget }) : null,
            props.destinations && props.onSendToDashboard ? h(SendToDashboard, { open: sendSt[0], onClose: function () { sendSt[1](false); }, view: Object.assign({}, raw, { name: orig.name || title }), destinations: props.destinations, onSend: props.onSendToDashboard }) : null,
            props.canSave === false && !isNew ? null : h(Button, { disabled: !dirty && !isNew, disabledReason: "Nothing has changed", onClick: save }, "Save"))),
        dirty && !isNew ? h("div", { className: "bb-ex-changed bb-vd-changed", role: "status" },
          h("p", null, h("strong", null, "Unsaved changes: "), changes.join(", ")),
          h("div", { className: "bb-views-info-actions" }, h(Button, { size: "sm", variant: "ghost", onClick: function () { dv[1](orig); } }, "Discard"),
            props.canSave !== false && props.onSave ? h(Button, { size: "sm", variant: "secondary", onClick: save }, "Save") : null)) : null,
        h("div", { className: "bb-vd-bar" },
          h(DateRange, { variant: "chip", value: range[0], now: ctx0.now, onChange: function (r) { range[1](r); } }),
          h(FilterChip, { label: "Compare", icon: "chart", value: cmp[0], highlight: false, onChange: function (c) { cmp[1](c || "none"); },
            options: [{ value: "previous", label: "Previous period", hint: res.range.previous && res.range.previous.dates }, { value: "year", label: "Same dates last year" }, { value: "target", label: "Target", hint: "Each figure against its target" }, { value: "none", label: "No comparison" }] })),
        h("div", { className: "bb-ex-grid" },
          h("div", { className: "bb-ex-main" },
            showNow === "table" && v.groupBy ? null : h("section", { className: "bb-card bb-vd-chart" },
              h("div", { className: "bb-card-body" }, h("h2", { className: "bb-ex-charttitle" }, title),
                filterLine ? h("p", { className: "bb-ex-chartsub" }, filterLine) : null,
                h(ViewChart, { view: v, result: res, fields: fields, height: 320, detail: true, onSelect: pick }),
                res.groups.length && showNow !== "number" && showNow !== "metriclist" ? h("p", { className: "bb-hint bb-vd-hint" }, hint) : null,
                showNow === "metriclist" ? h("p", { className: "bb-hint bb-vd-hint" }, "Each row is one metric for the dates chosen" + (cmp[0] !== "none" ? ", with its change from the period before." : ".")) : null,
                showNow === "waterfall" ? h("p", { className: "bb-hint bb-vd-hint" }, "The first metric is the start and the last is the result; the ones between are taken away. Click a bar to see the " + noun + " in the dates.") : null,
                res.more ? h("p", { className: "bb-hint bb-vd-hint" }, "Showing 500 of " + res.more.toLocaleString("en-GB") + " " + noun + ". Narrow the dates or add a filter to see the rest.") : null,
                !v.groupBy && showNow !== "metriclist" && showNow !== "waterfall" ? h("p", { className: "bb-hint bb-vd-hint" }, "Add a dimension to break this figure down.") : null)),
            showNow === "waterfall" ? (function () {
              var wfs = waterfallSteps(res, v, fields), start = wfs[0].value;
              var rowsW = wfs.map(function (st, k) { return { id: k, step: st.label, value: (st.kind === "minus" ? -1 : 1) * st.value, share: st.kind === "total" && k === 0 ? null : st.value / (start || 1) * 100 }; });
              return h(Table, { className: "bb-vd-table", rows: rowsW, rowKey: "id", density: "sm", fullscreen: false, pageSize: 25,
                columns: [{ key: "step", label: "Step" }, { key: "value", label: mname === "Number of rows" ? "Figure" : "Figure", align: "right", format: function (x) { return (x < 0 ? "−" : "") + fmt(Math.abs(x)); } }, { key: "share", label: "Share of the start", align: "right", format: function (x) { return x == null ? "–" : x.toFixed(1) + "%"; } }] });
            })() : null,
            v.groupBy ? h(Table, { className: "bb-vd-table", rows: tableRows, rowKey: "id", columns: tableCols, totals: Object.keys(totals).length ? totals : undefined, totalsLabel: canTotal(v.measure) ? "Total" : "Overall", density: "sm", pageSize: 25, fullscreen: false,
              onRowClick: function (r) { pick(r.id, null); },
              toolbar: h(Button, { size: "sm", variant: "secondary", icon: "download", onClick: function () { downloadCSV(name, tableRows, tableCols); } }, "Export") }) : null),
          panel)),
      h(SidePanel, { open: !!picked[0], onClose: function () { picked[1](null); }, eyebrow: name, title: picked[0] ? picked[0].title : "", subtitle: picked[0] ? picked[0].rows.length + " " + (picked[0].rows.length === 1 ? nounOne : noun) : "", width: 900 },
        picked[0] ? h(Table, { rows: picked[0].rows, rowKey: src.rowKey || "id", columns: recCols, density: "sm", pageSize: 20, fullscreen: false, onRowClick: props.onOpenRecord ? function (r) { props.onOpenRecord(r); } : undefined }) : null,
        picked[0] && props.onOpenRecord ? h("p", { className: "bb-hint" }, "Each " + nounOne + " opens on its own page.") : null),
      naming[0] ? h(Dialog, { open: true, title: naming[0].mode === "new" ? "Save as new view" : "Save view", onClose: function () { naming[1](null); },
        primary: { label: "Save view", onClick: function () { var nm = String(naming[0].name).trim(); if (!nm) return false;
          if (naming[0].mode === "new") props.onSaveAsNew(Object.assign({}, raw, { id: undefined, name: nm })); else if (props.onSave) props.onSave(Object.assign({}, raw, { name: nm })); naming[1](null); } } },
        h(Input, { label: "Name", hint: "Say what it shows, such as “Yield by farm”.", value: naming[0].name, onChange: function (e) { naming[1]({ mode: naming[0].mode, name: e.target.value }); } })) : null);
  }
  function ExVizPicker(props) {
    var React = R();
    var rec = React.useState(false), hov = React.useState(props.current), q = React.useState("");
    var query = q[0].trim().toLowerCase();
    var rows = SHOW_AS.filter(function (t) { return t.value !== "bar" && (!query || t.label.toLowerCase().indexOf(query) >= 0); }).map(function (t) { return { t: t, why: showAllowed(t, props.view, props.fm, props.distinct, props.ctx) }; });
    var ok = rows.filter(function (r) { return !r.why; }), off = rows.filter(function (r) { return r.why; });
    var info = VIZ_INFO[hov[0]] || VIZ_INFO.table, ht = SHOW_AS.find(function (t) { return t.value === hov[0]; }) || SHOW_AS[0];
    function row(r) {
      var on = r.t.value === props.current;
      return h("button", { key: r.t.value, type: "button", className: cx("bb-expick-row bb-expick-viz", on && "bb-on", r.why && "bb-off"), "aria-pressed": on, "aria-disabled": r.why ? true : undefined,
          onMouseEnter: function () { hov[1](r.t.value); }, onFocus: function () { hov[1](r.t.value); }, onClick: function () { if (!r.why) props.onChoose(r.t.value); } },
        h(Icon, { name: r.t.icon, size: 16 }), h("span", { className: "bb-expick-label" }, r.t.label), r.why ? h("small", null, r.why) : on ? h(Icon, { name: "check", size: 16 }) : null);
    }
    return h("div", { className: "bb-expick", role: "dialog", "aria-label": "Visualisation" },
      h("div", { className: "bb-expick-info" }, h("div", { className: "bb-expick-thumb" }, vizThumb(hov[0])), h("h3", null, ht.label), h("p", null, info[0]),
        h("p", { className: "bb-expick-helps" }, "Helps to:"), h("ul", null, info[1].map(function (x, i) { return h("li", { key: i }, x); }))),
      h("div", { className: "bb-expick-list" },
        h("div", { className: "bb-expick-top" }, h(Input, { size: "sm", icon: "search", placeholder: "Search charts", "aria-label": "Search charts", value: q[0], autoFocus: true, onChange: function (e) { q[1](e.target.value); } }),
          h(Switch, { className: "bb-expick-rec", label: "Recommended only", checked: rec[0], onChange: function (e) { rec[1](e.target.checked); } })),
        h("div", { className: "bb-expick-rows" }, ok.length ? h("p", { className: "bb-expick-group" }, "Suits this data") : null, ok.map(row),
          !rows.length ? h("p", { className: "bb-expick-none" }, "Nothing matches “" + q[0] + "”") : null,
          !rec[0] && off.length ? h(React.Fragment, null, h("p", { className: "bb-expick-group" }, "Does not suit this data"), off.map(row)) : null)));
  }

  /* ================= Analytics home layout (1.16) =================
     Cards sit on a 12-column grid. Each view keeps its size (layout {w, h}: columns and rows);
     the views' order decides where they go. Cards are packed in order, each in the first place
     it fits at or below the row of the card before it, so a row never has a hole another card could fill. */
  var LG_COLS = 12, LG_MAXH = 6, LG_NARROW = 720;
  var LG_SIZES = [["small", "Small", 3, 1], ["medium", "Medium", 6, 2], ["wide", "Wide", 12, 2], ["large", "Large", 9, 3]];
  var LG_OLD = { small: [3, 1], half: [6, 2], full: [12, 2] };
  var LG_BIG = ["map", "table", "calendar", "heatmap", "sunburst", "radar", "treemap"];
  var LG_LIST = ["toplist", "metriclist", "funnel"];
  function lgMin(v) {
    var s = (v && v.show) || "number";
    if (s === "number") return [2, 1];
    if (LG_LIST.indexOf(s) >= 0) return [3, 2];
    if (LG_BIG.indexOf(s) >= 0) return [6, 2];
    return [4, 2];
  }
  function lgSize(v) {
    var m = lgMin(v), l = v.layout, w, hh;
    if (l && l.w && l.h) { w = l.w; hh = l.h; }
    else { var o = LG_OLD[viewWidth(v)] || [6, 2]; w = o[0]; hh = o[1]; }
    return { w: Math.max(m[0], Math.min(LG_COLS, Math.round(w))), h: Math.max(m[1], Math.min(LG_MAXH, Math.round(hh))) };
  }
  function lgNamed(s) { var z = LG_SIZES.find(function (x) { return x[2] === s.w && x[3] === s.h; }); return z ? z[0] : ""; }
  function lgNoun(v) {
    var t = (SHOW_AS.find(function (x) { return x.value === v.show; }) || { label: "chart" }).label.toLowerCase();
    if (!/chart|map|list|table|heatmap|funnel|waterfall|treemap|histogram|sunburst|radar|scatter|doughnut/.test(t)) t += " chart";
    return (/^[aeiou]/.test(t) ? "An " : "A ") + t;
  }
  /* items: [{key, w, h}] in order → same items with x, y. */
  function lgPack(items) {
    var placed = [], floor = 0;
    function free(x, y, w, hh) {
      for (var i = 0; i < placed.length; i++) { var p = placed[i]; if (x < p.x + p.w && p.x < x + w && y < p.y + p.h && p.y < y + hh) return false; }
      return true;
    }
    return items.map(function (it) {
      var w = Math.min(LG_COLS, it.w), y = floor, x;
      for (;; y++) { for (x = 0; x + w <= LG_COLS; x++) if (free(x, y, w, it.h)) break; if (x + w <= LG_COLS) break; }
      var o = Object.assign({}, it, { x: x, y: y, w: w });
      placed.push(o); floor = y;
      return o;
    });
  }
  function lgMove(list, from, to) { var n = list.slice(); var x = n.splice(from, 1)[0]; n.splice(to, 0, x); return n; }

  /* While a layout is edited the page works on a copy; Done keeps it, Cancel drops it. */
  function useLayoutEdit(views, onChange) {
    var React = R();
    var draft = React.useState(null);
    var editing = draft[0] !== null;
    var changed = editing && JSON.stringify(draft[0]) !== JSON.stringify(views);
    return {
      editing: editing, changed: changed,
      views: editing ? draft[0] : views,
      onChange: editing ? draft[1] : onChange,
      start: function () { draft[1](views.slice()); },
      cancel: function () { var was = changed; draft[1](null); return was; },
      done: function () { var d = draft[0]; draft[1](null); if (d && changed && onChange) onChange(d); return changed; }
    };
  }

  /* A chart that fills the height left in its card. */
  function FillBox(props) {
    var React = R();
    if (props.height) return props.render(props.height, props.detail);
    var ref = React.useRef(null);
    var hs = React.useState(props.initial || 220), tries = React.useRef(0);
    var box = React.useState(0);
    React.useLayoutEffect(function () {
      var el = ref.current; if (!el || typeof ResizeObserver === "undefined") return;
      var ro = new ResizeObserver(function () { tries.current = 0; box[1](el.clientHeight); });
      ro.observe(el);
      return function () { ro.disconnect(); };
    }, []);
    React.useLayoutEffect(function () {
      var el = ref.current; if (!el || !el.firstElementChild || tries.current > 4) return;
      /* the chart's own plot is the tallest svg in it; everything else (legend, notes) stays as it is */
      var svgs = el.querySelectorAll("svg"), plot = 0;
      for (var i = 0; i < svgs.length; i++) plot = Math.max(plot, svgs[i].getBoundingClientRect().height);
      if (!plot) return;
      var extra = el.firstElementChild.offsetHeight - plot;
      var n = Math.max(80, Math.floor(el.clientHeight - extra));
      if (Math.abs(n - hs[0]) > 2) { tries.current++; hs[1](n); }
    });
    return h("div", { ref: ref, className: "bb-viewfill" }, props.render(hs[0], props.detail));
  }

  function viewWidth(v) { return v.width && v.width !== "auto" ? v.width : v.show === "number" ? "small" : v.show === "table" || v.show === "heatmap" ? "full" : "half"; }
  function ViewBoard(props) {
    var React = R();
    var views = props.views || [], sources = props.sources || [];
    var adding = React.useState(false), removed = React.useState(null);
    var openId = usePageState(props.pageKey || "open", "");
    var openView = views.find(function (x) { return x.id === openId[0]; }) || null;
    var editing = !!props.editing;
    var wv = useWidth(), boardRef = wv[0], width = wv[1] || 1200;
    var narrow = width < LG_NARROW;
    var gapSt = React.useState(16);
    React.useLayoutEffect(function () { var el = boardRef.current; if (!el) return; var g = parseFloat(getComputedStyle(el).getPropertyValue("--card-gap")); if (g && g !== gapSt[0]) gapSt[1](g); });
    var gap = gapSt[0], row = props.rowHeight || 200;
    var drag = React.useState(null), dragRef = React.useRef(null);
    var said = React.useState("");
    var hintId = useId("bb-lghint");
    var sendV = React.useState(null);
    var canSend = !!(props.destinations && props.onSendToDashboard);
    function set(n) { if (props.onChange) props.onChange(n); }
    function srcOf(v) { return sources.find(function (s) { return s.key === v.source; }) || sources[0]; }
    function keyOf(v, i) { return v.id || "i" + i; }
    var ctx = { range: props.range, compare: props.range && props.range.compare, now: props.now };

    /* order and sizes: the views as saved, or as they are while a card is dragged */
    var d = drag[0];
    var keys = views.map(keyOf), byKey = {};
    views.forEach(function (v, i) { byKey[keyOf(v, i)] = v; });
    var order = d && d.order ? d.order : keys;
    function sizeOf(k) { return d && d.key === k && d.size ? d.size : lgSize(byKey[k]); }
    var showAdd = props.editable !== false;
    var packed = lgPack(order.map(function (k) { var s = sizeOf(k); return { key: k, w: s.w, h: s.h }; }).concat(showAdd ? [{ key: "__add", w: 3, h: 1 }] : []));
    var at = {}; packed.forEach(function (p) { at[p.key] = p; });
    var colStep = (width + gap) / LG_COLS, rowStep = row + gap;
    function px(p) { return { left: p.x * colStep, top: p.y * rowStep, width: p.w * colStep - gap, height: p.h * rowStep - gap }; }
    var rows = packed.reduce(function (m, p) { return Math.max(m, p.y + p.h); }, 0);

    /* commit sizes and order to the views */
    function commit(ord, sizes) {
      set(ord.map(function (k) { var v = byKey[k], s = (sizes && sizes[k]) || lgSize(v); return Object.assign({}, v, { layout: { w: s.w, h: s.h } }); }));
    }
    function place(k, ord) { var p = lgPack(ord.map(function (x) { var s = lgSize(byKey[x]); return { key: x, w: s.w, h: s.h }; })).find(function (q) { return q.key === k; }); return p; }
    function announce(k, ord, s) {
      var v = byKey[k], p = place(k, ord) || {}, sz = s || lgSize(v);
      said[1]((v.name || "Card") + ": card " + (ord.indexOf(k) + 1) + " of " + ord.length + ", column " + ((p.x || 0) + 1) + ", row " + ((p.y || 0) + 1) + ", " + sz.w + (sz.w === 1 ? " column" : " columns") + " by " + sz.h + (sz.h === 1 ? " row" : " rows") + ".");
    }
    function resizeTo(k, w, hh) {
      var m = lgMin(byKey[k]); var s = { w: Math.max(m[0], Math.min(LG_COLS, w)), h: Math.max(m[1], Math.min(LG_MAXH, hh)) };
      var sizes = {}; sizes[k] = s; commit(keys, sizes); announce(k, keys, s);
    }
    function shift(k, by) {
      var i = keys.indexOf(k), j = Math.max(0, Math.min(keys.length - 1, i + by));
      if (i === j) return; var n = lgMove(keys, i, j); commit(n); announce(k, n);
    }

    /* pointer: drag to move, corner to resize */
    function startDrag(e, k, kind) {
      if (e.button !== 0 || narrow) return;
      e.preventDefault(); e.stopPropagation();
      var cell = e.currentTarget.closest(".bb-lgcell"); if (cell) cell.focus({ preventScroll: true });
      dragRef.current = { key: k, kind: kind, x0: e.clientX, y0: e.clientY, moved: false, order: keys.slice(), size: lgSize(byKey[k]), size0: lgSize(byKey[k]), dx: 0, dy: 0, last: null };
      function move(ev) {
        var s = dragRef.current; if (!s) return;
        s.dx = ev.clientX - s.x0; s.dy = ev.clientY - s.y0;
        if (!s.moved && Math.abs(s.dx) + Math.abs(s.dy) < 5) return;
        s.moved = true;
        if (s.kind === "resize") {
          var m = lgMin(byKey[s.key]);
          s.size = { w: Math.max(m[0], Math.min(LG_COLS, Math.round((s.size0.w * colStep + s.dx) / colStep))), h: Math.max(m[1], Math.min(LG_MAXH, Math.round((s.size0.h * rowStep + s.dy) / rowStep))) };
        } else {
          var b = boardRef.current.getBoundingClientRect();
          var cx0 = Math.floor((ev.clientX - b.left) / colStep), cy0 = Math.floor((ev.clientY - b.top) / rowStep);
          var cur = lgPack(s.order.map(function (x) { var z = x === s.key ? s.size : lgSize(byKey[x]); return { key: x, w: z.w, h: z.h }; }));
          var hit = cur.find(function (p) { return p.key !== s.key && cx0 >= p.x && cx0 < p.x + p.w && cy0 >= p.y && cy0 < p.y + p.h; });
          var bottom = cur.reduce(function (mm, p) { return Math.max(mm, p.y + p.h); }, 0);
          if (hit && hit.key !== s.last) { s.order = lgMove(s.order, s.order.indexOf(s.key), s.order.indexOf(hit.key)); s.last = hit.key; }
          else if (!hit && cy0 >= bottom && s.order[s.order.length - 1] !== s.key) { s.order = lgMove(s.order, s.order.indexOf(s.key), s.order.length - 1); s.last = null; }
          else if (!hit) s.last = null;
        }
        drag[1](Object.assign({}, s));
      }
      function end(ev, cancel) {
        var s = dragRef.current; dragRef.current = null;
        window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); window.removeEventListener("keydown", key, true);
        drag[1](null);
        if (!s || !s.moved || cancel) { if (s && s.moved && cancel) said[1]("Move cancelled. " + ((byKey[s.key] || {}).name || "Card") + " is back where it was."); return; }
        var sizes = {}; sizes[s.key] = s.size; commit(s.order, sizes); announce(s.key, s.order, s.size);
      }
      function up(ev) { end(ev, ev.type === "pointercancel"); }
      function key(ev) { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); end(ev, true); } }
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); window.addEventListener("keydown", key, true);
    }
    function onKey(e, k) {
      if (!editing || e.target !== e.currentTarget) return;
      var s = lgSize(byKey[k]), arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, a = arrows[e.key];
      if (!a) return;
      e.preventDefault();
      if (e.shiftKey) resizeTo(k, s.w + a[0], s.h + a[1]);
      else shift(k, a[0] + a[1]);
      setTimeout(function () { var el = boardRef.current && boardRef.current.querySelector('[data-key="' + k + '"]'); if (el) el.focus({ preventScroll: false }); }, 0);
    }

    function menuFor(v, i, k, open) {
      var s = lgSize(v), cur = lgNamed(s), m = lgMin(v);
      var sizes = LG_SIZES.map(function (z) {
        var small = z[2] < m[0] || z[3] < m[1];
        return { label: "Size: " + z[1], icon: cur === z[0] ? "check" : undefined, disabled: small, disabledReason: small ? lgNoun(v) + " needs at least Medium" : undefined, onClick: function () { resizeTo(k, z[2], z[3]); } };
      });
      if (props.editable === false) return open || canSend ? [open ? { label: "Open", icon: "maximize", onClick: open } : null, canSend ? { label: "Send to dashboard", icon: "send", onClick: function () { sendV[1](v); } } : null].filter(Boolean) : null;
      return [!editing && open ? { label: "Open", icon: "maximize", onClick: open } : null, !editing && canSend ? { label: "Send to dashboard", icon: "send", onClick: function () { sendV[1](v); } } : null].concat(sizes).concat([
        { label: "Make a copy", icon: "copy", onClick: function () { var c = Object.assign({}, v, { id: "v" + Date.now(), name: v.name + " (copy)" }); var n = views.slice(); n.splice(i + 1, 0, c); set(n); } },
        i > 0 ? { label: "Move earlier", icon: "arrow-left", onClick: function () { shift(k, -1); } } : null,
        i < views.length - 1 ? { label: "Move later", icon: "arrow-right", onClick: function () { shift(k, 1); } } : null,
        { label: "Remove", icon: "trash", tone: "danger", onClick: function () { removed[1]({ view: v, index: i }); set(views.filter(function (x) { return x !== v; })); } }
      ]).filter(Boolean);
    }
    var dots = h("svg", { width: 14, height: 10, viewBox: "0 0 14 10", "aria-hidden": true, className: "bb-lggrip-dots" }, [1, 7, 13].map(function (x) { return [2, 8].map(function (y) { return h("circle", { key: x + "-" + y, cx: x, cy: y, r: 1.6, fill: "currentColor" }); }); }));

    var cells = views.map(function (v, i) {
      var k = keyOf(v, i), p = at[k]; if (!p) return null;
      var open = props.openable === false || editing ? null : function () { openId[1](v.id); };
      var s = sizeOf(k), isDrag = d && d.key === k && d.moved;
      var box = px(p), style;
      if (narrow) style = { height: Math.max(1, s.h) * rowStep - gap };
      else style = { width: box.width, height: box.height, transform: "translate(" + box.left + "px," + box.top + "px)" };
      if (isDrag && d.kind === "move") {
        var o0 = lgPack(keys.map(function (x) { var z = lgSize(byKey[x]); return { key: x, w: z.w, h: z.h }; })).find(function (q) { return q.key === k; });
        var b0 = px(o0); style = { width: b0.width, height: b0.height, transform: "translate(" + (b0.left + d.dx) + "px," + (b0.top + d.dy) + "px) rotate(-1deg)" };
      }
      if (isDrag && d.kind === "resize") {
        var mn = lgMin(v);
        style = { width: Math.max(mn[0] * colStep - gap, Math.min(width - box.left, d.size0.w * colStep - gap + d.dx)), height: Math.max(mn[1] * rowStep - gap, d.size0.h * rowStep - gap + d.dy), transform: "translate(" + box.left + "px," + box.top + "px)" };
      }
      var label = (v.name || "Card") + ", " + s.w + " columns by " + s.h + " rows";
      return h("div", { key: k, "data-key": k, className: cx("bb-lgcell", isDrag && "bb-lgcell-drag", isDrag && d.kind === "resize" && "bb-lgcell-resizing"), style: style,
          tabIndex: editing ? 0 : undefined, role: editing ? "group" : undefined, "aria-label": editing ? label : undefined, "aria-describedby": editing ? hintId : undefined, onKeyDown: editing ? function (e) { onKey(e, k); } : undefined },
        h(ViewCard, { loading: props.loading, view: v, source: srcOf(v), context: ctx, menu: menuFor(v, i, k, open), showSource: sources.length > 1, onOpen: open || undefined, fill: true }),
        editing ? h("div", { className: "bb-lgcover", "aria-hidden": true, onPointerDown: function (e) { startDrag(e, k, "move"); } }) : null,
        editing ? (narrow
          ? h("span", { className: "bb-lggrip" },
              h("button", { type: "button", className: "bb-lggrip-btn", "aria-label": "Move " + (v.name || "card") + " up", disabled: i === 0, onClick: function () { shift(k, -1); } }, h(Icon, { name: "arrow-up", size: 14 })), dots,
              h("button", { type: "button", className: "bb-lggrip-btn", "aria-label": "Move " + (v.name || "card") + " down", disabled: i === views.length - 1, onClick: function () { shift(k, 1); } }, h(Icon, { name: "arrow-down", size: 14 })))
          : h("span", { className: "bb-lggrip", "aria-hidden": true, title: "Drag to move", onPointerDown: function (e) { startDrag(e, k, "move"); } }, dots)) : null,
        editing && !narrow ? h("span", { className: "bb-lgcorner", "aria-hidden": true, title: "Drag to change the size", onPointerDown: function (e) { startDrag(e, k, "resize"); } },
          h("svg", { viewBox: "0 0 18 18", width: 18, height: 18 }, h("path", { d: "M16 6 6 16M16 11l-5 5", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" }))) : null,
        isDrag && d.kind === "resize" ? h("span", { className: "bb-lgsizetag" }, d.size.w + (d.size.w === 1 ? " column" : " columns") + " × " + d.size.h + (d.size.h === 1 ? " row" : " rows")) : null,
        editing && !narrow ? h("span", { className: "bb-lgkeyhint", "aria-hidden": true }, "Arrow keys move this card. Shift + arrow keys change its size.") : null);
    });
    var space = d && d.moved && at[d.key] ? h("div", { key: "__space", className: "bb-lgspace", style: (function () { var b = px(at[d.key]); return { width: b.width, height: b.height, transform: "translate(" + b.left + "px," + b.top + "px)" }; })() }, d.kind === "move" ? "Lands here" : null) : null;
    var addP = at.__add;
    var add = showAdd && addP ? h("div", { key: "__add", className: "bb-lgcell bb-lgadd", style: narrow ? { height: rowStep - gap } : (function () { var b = px(addP); return { width: b.width, height: b.height, transform: "translate(" + b.left + "px," + b.top + "px)" }; })() },
      h("button", { type: "button", className: "bb-viewadd", disabled: editing, onClick: function () { adding[1](true); } },
        h("span", { className: "bb-viewadd-icon" }, h(Icon, { name: "plus", size: 20 })), h("span", { className: "bb-viewadd-title" }, props.addLabel || "Add a view"),
        h("span", { className: "bb-viewadd-sub" }, "Choose what data, through what lens, and how to show it"))) : null;
    var lines = editing && !narrow ? h("div", { className: "bb-lgcols", "aria-hidden": true }, Array.from({ length: LG_COLS }, function (_, i) { return h("span", { key: i, style: { left: i * colStep, width: colStep - gap } }); })) : null;

    return h("div", { className: cx("bb-viewboard", editing && "bb-lgedit", narrow && "bb-lgnarrow", props.className) },
      editing ? h("div", { className: "bb-lgbar", role: "status" }, h(Icon, { name: "layout", size: 18 }), h("strong", null, "Editing layout"),
        h("span", { className: "bb-lgbar-text" }, narrow ? "Use the arrows to change the order. The card menu changes the size." : "Drag a card to move it. Drag its corner to change its size."),
        props.onResetLayout ? h(Button, { variant: "ghost", size: "sm", icon: "refresh", onClick: props.onResetLayout }, props.resetLayoutLabel || "Reset to team layout") : null) : null,
      h("span", { id: hintId, className: "bb-sr-only" }, "Arrow keys move this card. Shift + arrow keys change its size."),
      h("div", { className: "bb-sr-only", "aria-live": "polite" }, said[0]),
      h("div", { ref: boardRef, className: cx("bb-lggrid", d && d.moved && "bb-lgdragging"), style: narrow ? undefined : { height: Math.max(0, rows * rowStep - gap) } },
        lines, space, cells, add),
      openView ? h(Explore, { open: true, view: openView, sources: sources, context: ctx, backLabel: props.backLabel, onBack: function () { openId[1](""); },
        canSave: props.editable !== false, onOpenRecord: props.onOpenRecord, onSaveAsReport: props.onSaveAsReport, destinations: props.destinations, onSendToDashboard: props.onSendToDashboard, onSetTarget: props.onSetTarget, user: props.user,
        onSave: function (nv) { set(views.map(function (x) { return x.id === openView.id ? Object.assign({}, nv, { id: x.id, layout: x.layout }) : x; })); },
        onSaveAsNew: props.editable === false ? undefined : function (nv) { var id = "v" + Date.now(); var k = views.indexOf(openView); var n = views.slice(); n.splice(k + 1, 0, Object.assign({}, nv, { id: id })); set(n); openId[1](id); } }) : null,
      adding[0] ? h(Explore, { open: true, isNew: true, sources: sources, context: ctx, backLabel: props.backLabel, onBack: function () { adding[1](false); },
        view: Object.assign({ name: "", source: sources[0] && sources[0].key, measure: { agg: "count" }, show: "number" }, props.newDefaults),
        onSave: function (nv) { set(views.concat([Object.assign({}, nv, { id: "v" + Date.now() })])); adding[1](false); } }) : null,
      canSend && sendV[0] ? h(SendToDashboard, { open: true, view: sendV[0], destinations: props.destinations, onClose: function () { sendV[1](null); }, onSend: props.onSendToDashboard }) : null,
      removed[0] ? h("div", { className: "bb-toaststack" }, h(UndoToast, { id: removed[0].view.id, title: "View removed", onUndo: function () { var n = views.slice(); n.splice(removed[0].index, 0, removed[0].view); set(n); removed[1](null); }, onExpire: function () { removed[1](null); } }, "“" + removed[0].view.name + "”")) : null);
  }

  /* ================= Targets (1.18) =================
     A target: { id, metric, value, per?, filters?, period: "month"|"quarter"|"year"|"dates", from, to, band?, setBy?, setAt? }.
     Set once on a metric (a source's metrics[].key) for an area, for a period, optionally for a segment (filters).
     Totals and counts are set per day, week, month, quarter or year (per) and scaled by days to the dates looked at.
     The most specific target (most filters) that matches the view's filters applies. */
  var TGT_DAYS = { day: 1, week: 7, month: 365.25 / 12, quarter: 365.25 / 4, year: 365.25 };
  var TGT_WORD = { ok: "On target", close: "Close", off: "Off target" };
  var TGT_ICON = { ok: "check", close: "info", off: "alert" };
  function tgtDate(s) { return s instanceof Date ? startOfDay(s) : fromIso(String(s).slice(0, 10)); }
  function tgtMatches(t, filters) {
    return (t.filters || []).every(function (r) { return (filters || []).some(function (q) { return q.field === r.field && (q.op || "is") === (r.op || "is") && String(q.value) === String(r.value); }); });
  }
  function tgtSameSegment(a, b) { var fa = a || [], fb = b || []; return fa.length === fb.length && tgtMatches({ filters: fa }, fb); }
  /* Totals (sums, counts) use only a target set for exactly the same segment: one channel's sales are not measured
     against the whole business's target. Rates and averages use the most specific target that covers the view. */
  function tgtOn(list, d, filters, exact) {
    var c = list.filter(function (t) { return tgtDate(t.from) <= d && d <= tgtDate(t.to) && (exact ? tgtSameSegment(t.filters, filters) : tgtMatches(t, filters)); });
    c.sort(function (a, b) { return (b.filters || []).length - (a.filters || []).length || tgtDate(b.from) - tgtDate(a.from); });
    return c[0] || null;
  }
  function tgtSegText(t) { var f = t.filters || []; return f.length ? f.map(function (r) { return String(r.value); }).join(", ") : "all"; }
  function targetsFor(src, m) { var key = m && (m.metric || m.key); return key ? ((src && src.targets) || []).filter(function (t) { return t.metric === key; }) : []; }
  /* The target for a measure over some dates: { value, band, lower, scaled, target } or { note } or null. */
  function targetFor(src, m, filters, from, to) {
    var list = targetsFor(src, m); if (!list.length || !from || !to) return null;
    var tot = canTotal(m), sum = 0, last = null;
    for (var d = startOfDay(from), guard = 0; d <= to && guard < 3700; d = addDays(d, 1), guard++) {
      var t = tgtOn(list, d, filters, tot); if (!t) continue;
      last = t; if (tot) sum += t.value / (TGT_DAYS[t.per || (t.period === "dates" ? "day" : t.period)] || 1);
    }
    if (!last) {
      var other = list.find(function (t) { return tgtDate(t.from) <= to && tgtDate(t.to) >= from; });
      return other ? { note: (other.filters || []).length ? "Target set for " + tgtSegText(other) + " only" : "Target set for the total only" } : null;
    }
    return { target: last, value: tot ? Math.round(sum * 100) / 100 : last.value, band: last.band == null ? 5 : last.band, lower: m.better === "lower", scaled: tot };
  }
  function tgtStatus(v, tg) {
    if (v == null || !tg || tg.value == null) return null;
    var b = (tg.band == null ? 5 : tg.band) / 100, T = tg.value;
    if (tg.lower) return v <= T ? "ok" : v <= T * (1 + b) ? "close" : "off";
    return v >= T ? "ok" : v >= T * (1 - b) ? "close" : "off";
  }
  function tgtGap(v, tg, view, fields) {
    var m = view.measure || {}, d = v - tg.value, sign = d >= 0 ? "+" : "−";
    if (m.percent) return sign + Math.abs(d).toFixed(1) + " points";
    var t = fmtMeasure(Math.abs(d), view, fields);
    return sign + (Math.abs(d) >= 100 ? t.replace(/^(£[\d,]+)\.\d\d$/, "$1") : t);
  }
  /* Adds res.target (the whole figure) and res.groupTargets (one per group, where they apply). */
  function withTargets(res, src, v, fields, ctx) {
    if (!res || !src) return res;
    var m = v.measure || {};
    res.cmpTarget = !!((v.compare || (ctx && (ctx.compare || (ctx.range && ctx.range.compare)))) === "target");
    if (!targetsFor(src, m).length) return res;
    var r = res.range || {}; res.target = targetFor(src, m, v.filters, r.from, r.to);
    var fm = fieldMap(fields), gf = fm[v.groupBy];
    if (gf && !v.splitBy) {
      var by = v.groupDate || "day";
      if (gf.type === "date" && ["day", "week", "month"].indexOf(by) >= 0) {
        res.groupTargets = res.groups.map(function (g) {
          if (!/^\d{4}-\d\d-\d\d$/.test(String(g.key))) return null;
          var f = fromIso(g.key), t = by === "day" ? f : by === "week" ? addDays(f, 6) : new Date(f.getFullYear(), f.getMonth() + 1, 0);
          if (r.from && f < r.from) f = r.from; if (r.to && t > r.to) t = r.to;
          var x = targetFor(src, m, v.filters, f, t); return x && x.value != null ? x : null;
        });
      } else if (gf.type !== "date") {
        var seg = targetsFor(src, m).some(function (t) { return (t.filters || []).some(function (q) { return q.field === v.groupBy; }); });
        res.groupTargets = res.groups.map(function (g) {
          if (seg) { var x = targetFor(src, m, (v.filters || []).concat([{ field: v.groupBy, op: "is", value: g.key }]), r.from, r.to); return x && x.value != null ? x : null; }
          return !canTotal(m) && res.target && res.target.value != null ? res.target : null;
        });
      }
      if (res.groupTargets && !res.groupTargets.some(Boolean)) res.groupTargets = null;
    }
    return res;
  }
  function TargetTag(props) {
    var s = props.status; if (!s) return null;
    return h("span", { className: cx("bb-tgt-tag", "bb-tgt-" + s), title: props.title }, h(Icon, { name: TGT_ICON[s], size: 13 }), TGT_WORD[s]);
  }
  /* Target gauge: one figure against its target. */
  function TargetGauge(props) {
    var v = props.value, tg = props.target, fmt = props.format || function (x) { return fmtNum(x, false); };
    if (!tg || tg.value == null) return h(EmptyState, { compact: true, icon: "target", title: tg && tg.note ? tg.note : "No target set" }, tg && tg.note ? "Filter to that segment, or set a target for this one." : "Set a target for this metric to use the gauge.");
    var T = tg.value, lo = Math.min(v == null ? T : v, T), hi = Math.max(v == null ? T : v, T);
    var span = Math.max(Math.abs(T) * 0.12, hi - lo);
    var a = lo - span * 0.6, b = hi + span * 0.35; if (props.percent) { a = Math.max(0, a); b = Math.min(100, b); } if (a < 0 && lo >= 0) a = 0;
    var nt = niceTicks(a, b, 4); a = nt[0]; b = nt[nt.length - 1];
    var W = 320, cx0 = 160, cy0 = 150, R = 120, sw = 22;
    function ang(x) { return Math.PI * (1 - (Math.max(a, Math.min(b, x)) - a) / (b - a)); }
    function pt(an, r) { return [cx0 + r * Math.cos(an), cy0 - r * Math.sin(an)]; }
    function arc(a0, a1) { var p0 = pt(a0, R), p1 = pt(a1, R); return "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + R + " " + R + " 0 0 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1); }
    var st = tgtStatus(v, tg), ta = ang(T), t0 = pt(ta, R - sw / 2 - 6), t1 = pt(ta, R + sw / 2 + 6), tl = pt(ta, R + sw / 2 + 22);
    return h("div", { className: "bb-gauge" },
      h("svg", { viewBox: "0 0 " + W + " 196", width: "100%", style: { maxWidth: 420 }, role: "img", "aria-label": (props.label || "Figure") + ": " + (v == null ? "no figure" : fmt(v)) + " against a target of " + fmt(T) + ". " + (st ? TGT_WORD[st] : "") },
        h("path", { d: arc(Math.PI, 0), fill: "none", stroke: "var(--surface-sunken)", strokeWidth: sw }),
        v == null ? null : h("path", { d: arc(Math.PI, ang(v)), fill: "none", stroke: "var(--chart-1)", strokeWidth: sw }),
        h("line", { x1: t0[0], y1: t0[1], x2: t1[0], y2: t1[1], stroke: "var(--ink)", strokeWidth: 3 }),
        h("text", { x: tl[0], y: tl[1] - 4, textAnchor: "middle", className: "bb-gauge-tgt" }, "Target " + fmt(T)),
        h("text", { x: cx0, y: cy0 - 18, textAnchor: "middle", className: "bb-gauge-val" }, v == null ? "–" : fmt(v)),
        h("text", { x: cx0 - R, y: cy0 + 22, textAnchor: "middle", className: "bb-tick" }, fmt(a)),
        h("text", { x: cx0 + R, y: cy0 + 22, textAnchor: "middle", className: "bb-tick" }, fmt(b))),
      h("div", { className: "bb-gauge-side" }, h(TargetTag, { status: st }),
        v == null ? null : h("p", null, h("strong", null, props.gap), (tg.lower ? (v <= T ? " under" : " over") : (v >= T ? " over" : " under")) + " the target of " + fmt(T) + "."),
        h("p", { className: "bb-gauge-note" }, (tg.lower ? "Lower is better. " : "") + "Close within " + tg.band + "% of the target." + (tg.scaled ? " Scaled to the dates shown." : ""))));
  }
  function tgtEnd(from, period) {
    var f = tgtDate(from);
    if (period === "month") return new Date(f.getFullYear(), f.getMonth() + 1, f.getDate() - 1);
    if (period === "quarter") return new Date(f.getFullYear(), f.getMonth() + 3, f.getDate() - 1);
    if (period === "year") return new Date(f.getFullYear() + 1, f.getMonth(), f.getDate() - 1);
    return f;
  }
  var MYFMT = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
  var DMYFMT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });
  function tgtPeriodText(t) {
    var f = tgtDate(t.from), e = tgtDate(t.to);
    if (t.period === "month" && f.getDate() === 1) return MYFMT.format(f);
    if (t.period === "quarter" && f.getDate() === 1 && f.getMonth() % 3 === 0) return "Q" + (f.getMonth() / 3 + 1) + " " + f.getFullYear();
    if (t.period === "year" && f.getDate() === 1 && f.getMonth() === 0) return String(f.getFullYear());
    return DMYFMT.format(f) + " to " + DMYFMT.format(e);
  }
  /* The same target for the period after it ends ("Keep for December"). */
  function nextTarget(t) {
    var f = addDays(tgtDate(t.to), 1), to = t.period === "dates" ? addDays(f, dayDiff(tgtDate(t.from), tgtDate(t.to))) : tgtEnd(f, t.period);
    return Object.assign({}, t, { id: "t" + Date.now(), from: iso(f), to: iso(to), setAt: undefined });
  }
  /* Targets whose period ends on this date: send these their reminder. */
  function targetsEnding(targets, date) { var d = startOfDay(date || new Date()); return (targets || []).filter(function (t) { return tgtDate(t.to).getTime() === d.getTime(); }); }
  function tgtUnitWord(per) { return per === "day" ? "a day" : per === "week" ? "a week" : per === "month" ? "a month" : per === "quarter" ? "a quarter" : "a year"; }

  /* Set a target: value (per period for totals), the segment (filters), the period and start, the Close band, and the history. */
  function TargetDialog(props) {
    var React = R();
    var src = props.source || {}, fields = withEach(src), m = props.metric || {};
    var tot = canTotal(m);
    var unit = m.percent ? "%" : m.unit || "";
    var nowD = startOfDay(props.now || new Date());
    var firstNext = new Date(nowD.getFullYear(), nowD.getMonth() + 1, 1);
    var val = React.useState(""), per = React.useState("week"), band = React.useState("5");
    var rules = React.useState(props.filters || []), period = React.useState("month"), from = React.useState(iso(firstNext)), to = React.useState(iso(tgtEnd(firstNext, "month")));
    var err = React.useState(null);
    React.useEffect(function () { if (props.open) { val[1](""); band[1]("5"); rules[1](props.filters || []); period[1]("month"); from[1](iso(firstNext)); err[1](null); } }, [props.open]);
    var end = period[0] === "dates" ? to[0] : iso(tgtEnd(from[0], period[0]));
    var all = targetsFor(src, m);
    var hist = all.filter(function (t) { return tgtSameSegment(t.filters, rules[0]); }).sort(function (a, b) { return tgtDate(b.from) - tgtDate(a.from); });
    var fmtV = function (x) { return fmtMeasure(x, { measure: m }, fields); };
    var vlite = { measure: m };
    function actual(t) {
      var rr = runView(src.rows || [], Object.assign({ dateField: src.dateField }, vlite, { filters: t.filters, range: { preset: "custom", from: t.from, to: t.to } }), fields, { now: props.now, compare: "none" });
      return rr.count ? fmtV(rr.value) : "–";
    }
    function save() {
      var n = Number(String(val[0]).replace(/,/g, ""));
      if (val[0] === "" || isNaN(n)) { err[1]("Enter the target as a number"); return false; }
      if (tgtDate(end) < tgtDate(from[0])) { err[1]("The end date is before the start"); return false; }
      var t = { id: "t" + Date.now(), metric: m.metric || m.key, value: n, filters: rules[0], period: period[0], from: from[0], to: end, band: Number(band[0]) || 5, setBy: props.user, setAt: iso(nowD) };
      if (tot) t.per = per[0];
      if (props.onSave) props.onSave(t);
      if (props.onClose) props.onClose();
    }
    return h(Dialog, { open: !!props.open, onClose: props.onClose, width: 620, className: "bb-tgtdlg", title: "Target for " + (m.label || measureName({ measure: m }, fields)),
        description: (m.description ? m.description + " " : "") + (m.better === "lower" ? "Lower is better." : "Higher is better."),
        cancelLabel: "Cancel", primary: { label: "Save target", onClick: save } },
      err[0] ? h(Alert, { tone: "danger" }, err[0]) : null,
      h("div", { className: "bb-tgtdlg-row" },
        h(Input, { label: "Target", value: val[0], inputMode: "decimal", suffix: unit || undefined, onChange: function (e) { val[1](e.target.value); err[1](null); } }),
        tot ? h(Select, { label: "Per", value: per[0], onChange: function (e) { per[1](e && e.target ? e.target.value : e); }, options: [{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "quarter", label: "Quarter" }, { value: "year", label: "Year" }] })
          : h(Input, { label: "Close when within", value: band[0], inputMode: "decimal", suffix: "% of the target", hint: "Between this and the target shows as Close", onChange: function (e) { band[1](e.target.value); } })),
      tot ? h("p", { className: "bb-sendto-note bb-tgtdlg-gap" }, "Scaled by days to the dates looked at: " + (val[0] ? val[0] : "80") + " " + tgtUnitWord(per[0]) + " is " + (val[0] ? Math.round(Number(val[0]) / TGT_DAYS[per[0]] * 7 * 10) / 10 : Math.round(80 / TGT_DAYS[per[0]] * 7 * 10) / 10) + " for 7 days.") : null,
      tot ? h(Input, { label: "Close when within", value: band[0], inputMode: "decimal", suffix: "% of the target", hint: "Between this and the target shows as Close", onChange: function (e) { band[1](e.target.value); } }) : null,
      h("div", { className: "bb-tgtdlg-for" }, h("p", { className: "bb-tgtdlg-lab" }, "For"),
        h(FilterRules, { fields: (src.fields || []).filter(function (f) { return f.type === "choice"; }), value: rules[0], onChange: rules[1], addLabel: "Add filter" }),
        h("p", { className: "bb-sendto-note" }, rules[0].length ? "Only " + rules[0].map(function (r) { var f = fieldMap(fields)[r.field] || {}; return (f.label || r.field) + " " + ruleText(r, f); }).join(", ") + "." : "With no filter, the target is for all " + (src.noun || "records") + ".")),
      h("div", { className: "bb-tgtdlg-row" },
        h(Select, { label: "Period", value: period[0], onChange: function (e) { period[1](e && e.target ? e.target.value : e); }, options: [{ value: "month", label: "Month" }, { value: "quarter", label: "Quarter" }, { value: "year", label: "Year" }, { value: "dates", label: "Chosen dates" }] }),
        h(DateField, { label: "Starts", value: from[0], onChange: function (x) { from[1](x && x.target ? x.target.value : x); } })),
      period[0] === "dates" ? h(DateField, { label: "Ends", value: to[0], onChange: function (x) { to[1](x && x.target ? x.target.value : x); } }) : null,
      h("p", { className: "bb-sendto-note" }, "Ends " + DMYFMT.format(tgtDate(end)) + ". " + (props.user ? props.user + " is" : "The person who set it is") + " reminded that day."),
      h("p", { className: "bb-tgtdlg-lab bb-tgtdlg-histlab" }, "History"),
      hist.length ? h(Table, { density: "sm", rowKey: "id", fullscreen: false, columns: [{ key: "p", label: "Period" }, { key: "t", label: "Target", align: "right" }, { key: "f", label: "For" }, { key: "a", label: "Actual", align: "right" }, { key: "b", label: "Set by" }],
          rows: hist.slice(0, 12).map(function (t) { return { id: t.id, p: tgtPeriodText(t), t: fmtV(t.value) + (t.per ? " " + tgtUnitWord(t.per) : ""), f: tgtSegText(t), a: actual(t), b: t.setBy || "–" }; }) })
        : h("p", { className: "bb-sendto-note" }, "No earlier targets for this metric" + (rules[0].length ? " and these filters" : "") + "."));
  }

  /* The end-of-period reminder, in the app. Email: targetReminderText gives the same words. */
  function targetReminderText(t, opts) {
    opts = opts || {};
    var name = (opts.metricLabel || t.metric) + ((t.filters || []).length ? " (" + tgtSegText(t) + ")" : "");
    var nt = nextTarget(t), nextP = t.period === "dates" ? "another " + (dayDiff(tgtDate(nt.from), tgtDate(nt.to)) + 1) + " days" : tgtPeriodText(nt);
    return {
      subject: name + " target ends today",
      body: "The target of " + (opts.targetText || t.value) + " for " + name + " ends today, " + DMYFMT.format(tgtDate(t.to)) + "." + (opts.actualText ? " " + tgtPeriodText(t) + " so far: " + opts.actualText + (opts.status ? ". " + TGT_WORD[opts.status] + "." : ".") : "") +
        " Nothing changes until a choice is made; with no choice, the target ends.",
      keepLabel: "Keep for " + nextP, changeLabel: "Change the target", endLabel: "Let it end"
    };
  }
  function TargetReminder(props) {
    var t = props.target, txt = targetReminderText(t, props);
    return h("div", { className: "bb-tgtrem", role: "group", "aria-label": txt.subject },
      h("p", { className: "bb-tgtrem-title" }, txt.subject),
      h("p", { className: "bb-tgtrem-body" }, (props.targetText || t.value) + " for " + tgtPeriodText(t) + (t.setBy ? ", set by " + t.setBy : "") + "." + (props.actualText ? " So far: " + props.actualText + (props.status ? ", " + TGT_WORD[props.status].toLowerCase() : "") + "." : "")),
      h("div", { className: "bb-tgtrem-actions" },
        h(Button, { size: "sm", variant: "primary", onClick: function () { if (props.onKeep) props.onKeep(nextTarget(t)); } }, txt.keepLabel),
        h(Button, { size: "sm", variant: "secondary", onClick: props.onChange }, "Change"),
        h(Button, { size: "sm", variant: "ghost", onClick: props.onEnd }, txt.endLabel)));
  }

  /* ================= Send to dashboard and dashboards (1.17) ================= */
  var DASH_MAX_STUCK = 4;
  function viewSig(v) { return JSON.stringify([v.source, v.measure, v.measures || null, v.groupBy || "", v.groupDate || "", v.splitBy || "", v.filters || [], v.show]); }
  /* The dialog: where a copy of the view goes, whether a figure sticks, its size on a grid, and its name. */
  function SendToDashboard(props) {
    var React = R();
    var v = props.view || {}, dests = props.destinations || [];
    var first = dests.find(function (d) { return !d.disabled; });
    var dest = React.useState(first ? first.key : "");
    var name = React.useState(v.name || "");
    var stick = React.useState(false);
    var m = lgMin(v), cur = lgNamed(lgSize(v)) || "medium";
    var size = React.useState(LG_SIZES.some(function (z) { return z[0] === cur && z[2] >= m[0] && z[3] >= m[1]; }) ? cur : "medium");
    React.useEffect(function () { if (props.open) { var f = dests.find(function (d) { return !d.disabled; }); dest[1](f ? f.key : ""); name[1](v.name || ""); stick[1](false); } }, [props.open]);
    var d = dests.find(function (x) { return x.key === dest[0]; }) || {};
    var isFig = (v.show || "number") === "number";
    var stuck = (d.views || []).filter(function (x) { return x.stuck; }).length;
    var full = stuck >= DASH_MAX_STUCK;
    var tooSmall = LG_SIZES.filter(function (z) { return z[2] < m[0] || z[3] < m[1]; });
    function send() {
      if (!d.key) return false;
      var copy = Object.assign({}, v, { id: "v" + Date.now(), name: name[0].trim() || v.name });
      delete copy.layout; delete copy.stuck;
      var choice = { destination: d.key, name: copy.name, stick: false };
      if (d.kind === "grid") { var z = LG_SIZES.find(function (x) { return x[0] === size[0]; }) || LG_SIZES[1]; copy.layout = { w: z[2], h: z[3] }; choice.size = copy.layout; }
      else if (isFig && stick[0] && !full) { copy.stuck = true; choice.stick = true; }
      if (props.onSend) props.onSend(copy, choice);
      if (props.onClose) props.onClose();
    }
    return h(Dialog, { open: !!props.open, onClose: props.onClose, title: "Send to dashboard", width: 520, className: "bb-sendto",
        description: "A copy goes on the page chosen. Changing it there doesn't change this one.",
        cancelLabel: "Cancel", primary: { label: "Send", icon: "send", disabled: !d.key, onClick: send } },
      h("fieldset", { className: "bb-sendto-dests" }, h("legend", null, "Where"),
        dests.map(function (x) {
          var on = x.key === dest[0], here = (x.views || []).some(function (y) { return viewSig(y) === viewSig(v); });
          return h("label", { key: x.key, className: cx("bb-sendto-dest", on && "bb-on", x.disabled && "bb-off") },
            h("input", { type: "radio", name: "bb-sendto", value: x.key, checked: on, disabled: !!x.disabled, onChange: function () { dest[1](x.key); } }),
            h("span", { className: "bb-sendto-title" }, x.label), here ? h("span", { className: "bb-sendto-here" }, "Already here") : h("span"),
            h("span", { className: "bb-sendto-sub" }, x.disabled ? (x.disabledReason || "Only people who can change the team's pages can send here") : x.description));
        })),
      d.kind === "dashboard" && isFig ? h("div", { className: "bb-sendto-field" },
        h(Checkbox, { label: "Stick to the top", checked: stick[0] && !full, disabled: full, onChange: function (e) { stick[1](e.target.checked); } }),
        h("p", { className: "bb-sendto-note" }, full ? "Four figures already stick on " + d.label + ". Unstick one first. Without it, the figure shows in the chart panel with its trend."
          : "Stuck figures stay in a row at the top. Without it, the figure shows in the chart panel with its trend.")) : null,
      d.kind === "dashboard" && !isFig ? h("p", { className: "bb-sendto-note bb-sendto-lead" }, "On a dashboard, charts show Large, one at a time in the chart panel.") : null,
      d.kind === "grid" ? h("div", { className: "bb-sendto-field" },
        h(RadioGroup, { label: "Size", direction: "row", value: size[0], onChange: size[1], options: LG_SIZES.map(function (z) { return { value: z[0], label: z[1], disabled: z[2] < m[0] || z[3] < m[1] }; }) }),
        tooSmall.length ? h("p", { className: "bb-sendto-note" }, lgNoun(v) + " needs at least Medium.") : null) : null,
      h(Input, { label: "Name on the card", value: name[0], onChange: function (e) { name[1](e.target.value); } }));
  }

  /* A dashboard (Today, My dashboard): up to four stuck figures, one Large chart at a time, and room beside it. */
  function DashboardCharts(props) {
    var React = R();
    var views = props.views || [], sources = props.sources || [];
    var stuckViews = views.filter(function (v) { return v.stuck && (v.show || "number") === "number"; }).slice(0, DASH_MAX_STUCK);
    var panel = views.filter(function (v) { return stuckViews.indexOf(v) < 0; });
    var key = props.storageKey || "bb-dash-" + (props.pageName || "page");
    var curId = React.useState(function () { return readStore(key, null); });
    var idx = Math.max(0, panel.findIndex(function (v) { return v.id === curId[0]; }));
    if (idx >= panel.length) idx = panel.length - 1;
    var v = panel[idx];
    function show(i) { var n = panel[(i + panel.length) % panel.length]; if (!n) return; curId[1](n.id); writeStore(key, n.id); }
    var list = React.useState(false), listRef = usePopover(list);
    var openId = usePageState(props.pageKey || "open", "");
    var openView = views.find(function (x) { return x.id === openId[0]; }) || null;
    var conf = useConfirm(), removed = React.useState(null);
    var ctx = { range: props.range, compare: props.range && props.range.compare, now: props.now };
    var editable = props.editable !== false;
    function set(n) { if (props.onChange) props.onChange(n); }
    function srcOf(x) { return sources.find(function (s) { return s.key === x.source; }) || sources[0]; }
    var page = props.pageName || "this dashboard";
    function del(x) {
      conf[0]({ title: "Delete “" + x.name + "” from " + page + "?", description: "Only this copy goes. The chart in Analytics and on other pages stays.", confirmLabel: "Delete", tone: "danger" }).then(function (ok) {
        if (!ok) return;
        var i = views.indexOf(x), pi = panel.indexOf(x);
        if (x === v && panel.length > 1) { var nx = panel[pi + 1] || panel[pi - 1]; curId[1](nx.id); writeStore(key, nx.id); }
        removed[1]({ view: x, index: i }); set(views.filter(function (y) { return y !== x; }));
      });
    }
    function move(x, by) {
      var p = panel.indexOf(x), q = p + by; if (q < 0 || q >= panel.length) return;
      var other = panel[q], n = views.slice(), a = n.indexOf(x), b = n.indexOf(other); n[a] = other; n[b] = x; set(n);
    }
    function setStuck(x, on) { set(views.map(function (y) { return y === x ? Object.assign({}, y, { stuck: on }) : y; })); }
    function open(x) { openId[1](x.id); }

    var stuckRow = stuckViews.length ? h("div", { className: "bb-dash-stuck", style: { "--bb-stuck": Math.max(stuckViews.length, 2) } }, stuckViews.map(function (x) {
      return h(ViewCard, { key: x.id, loading: props.loading, view: x, source: srcOf(x), context: ctx, showSource: sources.length > 1,
        menu: [{ label: "Open in Explore", icon: "maximize", onClick: function () { open(x); } }].concat(editable ? [{ label: "Unstick", icon: "pin", onClick: function () { setStuck(x, false); } }, { label: "Delete from dashboard", icon: "trash", tone: "danger", onClick: function () { del(x); } }] : []) });
    })) : null;

    var panelEl;
    if (!views.length) {
      panelEl = h("div", { className: "bb-card bb-dash-empty" }, h(EmptyState, { icon: "layout", title: props.emptyTitle || "Nothing sent here yet", action: props.emptyAction },
        props.emptyText || "Open a chart in Analytics or Explore and choose Send to dashboard. Charts show here one at a time, Large. Up to four figures can stick at the top."));
    } else if (!v) {
      panelEl = h("div", { className: "bb-card bb-dash-empty" }, h(EmptyState, { compact: true, icon: "chart", title: "No charts here yet" }, "Charts sent here show one at a time in this panel."));
    } else {
      var isFig = (v.show || "number") === "number";
      var src = srcOf(v), fields = withEach(src);
      var nav = h("span", { className: "bb-dash-nav", ref: listRef },
        h(IconButton, { icon: "chevron-left", label: "Previous chart", size: "sm", variant: "outline", disabled: panel.length < 2, onClick: function () { show(idx - 1); } }),
        h("button", { type: "button", className: "bb-dash-pick", "aria-haspopup": "listbox", "aria-expanded": list[0], "aria-label": "Chart: " + v.name + ". Choose another chart", onClick: function () { list[1](!list[0]); },
          onKeyDown: function (e) { if (e.key === "ArrowDown" && !list[0]) { e.preventDefault(); list[1](true); } } },
          h("span", null, v.name), h(Icon, { name: "chevron-down", size: 16 })),
        h(IconButton, { icon: "chevron-right", label: "Next chart", size: "sm", variant: "outline", disabled: panel.length < 2, onClick: function () { show(idx + 1); } }),
        h("span", { className: "bb-dash-count", "aria-live": "polite" }, (idx + 1) + " of " + panel.length),
        list[0] ? h("div", { className: "bb-menu bb-dash-list", role: "listbox", "aria-label": "Charts on " + page,
            onKeyDown: function (e) {
              var items = [].slice.call(e.currentTarget.querySelectorAll("[role=option]")), at = items.indexOf(document.activeElement);
              if (e.key === "ArrowDown") { e.preventDefault(); (items[at + 1] || items[0]).focus(); }
              if (e.key === "ArrowUp") { e.preventDefault(); (items[at - 1] || items[items.length - 1]).focus(); }
            } },
          panel.map(function (p, i) {
            return h("button", { key: p.id, type: "button", role: "option", "aria-selected": i === idx, className: "bb-menu-item", autoFocus: i === idx,
                onClick: function () { show(i); list[1](false); } },
              h("span", { className: "bb-dash-n" }, i + 1), h("span", { className: "bb-dash-t" }, p.name),
              i === idx ? h("span", { className: "bb-menu-check" }, h(Icon, { name: "check", size: 16 })) : (p.show || "number") === "number" ? h("span", { className: "bb-dash-k" }, "Figure") : null);
          })) : null);
      var menu = [{ label: "Open in Explore", icon: "maximize", onClick: function () { open(v); } }].concat(editable ? [
        idx > 0 ? { label: "Move earlier", icon: "arrow-left", onClick: function () { move(v, -1); } } : null,
        idx < panel.length - 1 ? { label: "Move later", icon: "arrow-right", onClick: function () { move(v, 1); } } : null,
        isFig ? { label: "Stick to the top", icon: "pin", disabled: stuckViews.length >= DASH_MAX_STUCK, disabledReason: "Four figures already stick. Unstick one first.", onClick: function () { setStuck(v, true); } } : null,
        { label: "Delete from dashboard", icon: "trash", tone: "danger", onClick: function () { del(v); } }] : []).filter(Boolean);
      var bin = editable ? h(IconButton, { icon: "trash", label: "Delete this chart from the dashboard", size: "sm", variant: "outline", onClick: function () { del(v); } }) : null;
      var shown = v, lead = null;
      if (isFig) {
        var res = withTargets(runView(src.rows, Object.assign({ dateField: src.dateField, rowKey: src.rowKey || "id" }, resolveView(v, src)), fields, ctx), src, resolveView(v, src), fields, ctx);
        lead = h("div", { className: "bb-dash-fig" }, h(ViewChart, { view: resolveView(v, src), result: res, fields: fields }));
        shown = Object.assign({}, v, { groupBy: src.dateField, groupDate: "week", show: "line", range: { preset: "90d" } });
      }
      panelEl = h("div", { className: "bb-dash-panel" }, h(ViewCard, { key: v.id, view: shown, source: src, context: ctx, showSource: sources.length > 1, titleNode: nav, extraActions: bin, menu: menu, fill: true, lead: lead, fullscreen: isFig ? false : undefined,
        descNode: isFig ? "Trend by week, last 90 days" : undefined }));
    }
    return h("div", { className: cx("bb-dash", props.className) },
      stuckRow,
      h("div", { className: cx("bb-dash-main", !props.aside && "bb-dash-noaside") }, panelEl, props.aside ? h("div", { className: "bb-dash-aside" }, props.aside) : null),
      openView ? h(Explore, { open: true, view: openView, sources: sources, context: ctx, backLabel: props.backLabel || "Back to " + page, onBack: function () { openId[1](""); },
        canSave: editable, onOpenRecord: props.onOpenRecord, onSetTarget: props.onSetTarget, user: props.user,
        onSave: function (nv) { set(views.map(function (x) { return x.id === openView.id ? Object.assign({}, nv, { id: x.id, stuck: x.stuck && (nv.show || "number") === "number" }) : x; })); } }) : null,
      conf[1],
      removed[0] ? h("div", { className: "bb-toaststack" }, h(UndoToast, { id: removed[0].view.id, title: "Chart deleted from " + page, onUndo: function () { var n = views.slice(); n.splice(removed[0].index, 0, removed[0].view); set(n); removed[1](null); }, onExpire: function () { removed[1](null); } }, "“" + removed[0].view.name + "”")) : null);
  }

  /* ================= Calendar ================= */
  var WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var MLONG = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
  var DLONG = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
  function evDate(e) { return startOfDay(e.date instanceof Date ? e.date : new Date(String(e.date).length <= 10 ? e.date + "T00:00:00" : e.date)); }
  function mondayOf(d) { return addDays(d, -((d.getDay() + 6) % 7)); }
  function CalendarEvent(props) {
    var React = R();
    var e = props.event;
    var canDrag = !!props.editable && e.movable !== false;
    var drag = React.useRef(null);
    /* Pointer-based pick up and move: works with a mouse, a finger or a pen, inside a zoomed canvas, and does not rely on the browser's drag and drop. */
    function down(x) {
      if (!canDrag || (x.button != null && x.button !== 0)) return;
      x.stopPropagation();
      drag.current = { x: x.clientX, y: x.clientY, moving: false, id: x.pointerId };
      try { x.currentTarget.setPointerCapture(x.pointerId); } catch (err) {}
    }
    function dayAt(x) { var el = document.elementFromPoint(x.clientX, x.clientY); el = el && el.closest ? el.closest("[data-calday]") : null; return el ? el.getAttribute("data-calday") : null; }
    function move(x) {
      var d = drag.current; if (!d) return;
      x.stopPropagation();
      if (!d.moving && Math.abs(x.clientX - d.x) + Math.abs(x.clientY - d.y) > 5) { d.moving = true; if (props.onPick) props.onPick(e, true); }
      if (d.moving && props.onOver) props.onOver(dayAt(x));
      if (d.moving) x.preventDefault();
    }
    function up(x) {
      var d = drag.current; drag.current = null; if (!d) return;
      x.stopPropagation();
      try { x.currentTarget.releasePointerCapture(d.id); } catch (err) {}
      if (d.moving) { e._justDragged = true; setTimeout(function () { e._justDragged = false; }, 0); if (props.onDropAt) props.onDropAt(e, dayAt(x)); }
    }
    return h("button", { type: "button", className: cx("bb-calev", "bb-calev-" + (e.tone || "neutral"), canDrag && "bb-calev-drag", props.editable && !canDrag && "bb-calev-fixed", props.picked && "bb-calev-picked"),
      title: e.title + (e.sub ? " · " + e.sub : "") + (props.editable ? (canDrag ? " · click to pick up, or drag to another day" : " · " + (e.fixedWhy || "cannot be moved")) : ""),
      style: canDrag ? { touchAction: "none" } : undefined,
      onPointerDown: canDrag ? down : undefined, onPointerMove: canDrag ? move : undefined, onPointerUp: canDrag ? up : undefined,
      onPointerCancel: canDrag ? function () { drag.current = null; if (props.onPick) props.onPick(null); } : undefined,
      onMouseDown: canDrag ? function (x) { x.stopPropagation(); } : undefined,
      onClick: function (x) { x.stopPropagation(); if (e._justDragged) return; if (canDrag && props.onPick) { props.onPick(props.picked ? null : e); return; } if (props.onClick) props.onClick(e); } },
      e.time ? h("span", { className: "bb-calev-time" }, e.time) : null,
      h("span", { className: "bb-calev-title" }, e.title),
      props.full && e.sub ? h("span", { className: "bb-calev-sub" }, e.sub) : null);
  }
  function Calendar(props) {
    var React = R();
    var today = startOfDay(props.now || new Date());
    var cur = React.useState(function () { return startOfDay(props.defaultDate ? new Date(props.defaultDate) : today); });
    var viewSt = React.useState(props.defaultView || "month");
    var view = props.view || viewSt[0];
    function setView(v) { viewSt[1](v); if (props.onViewChange) props.onViewChange(v); }
    var more = React.useState(null), moreRef = usePopover([!!more[0], function (o) { if (!o) more[1](null); }]);
    var dragSt = React.useState(null), overSt = React.useState(null), dragEv = dragSt[0];
    var editable = !!props.editable;
    if (!editable && dragEv) { dragEv = null; }
    React.useEffect(function () { if (!dragEv) return; function key(x) { if (x.key === "Escape") { dragSt[1](null); overSt[1](null); } } document.addEventListener("keydown", key); return function () { document.removeEventListener("keydown", key); }; }, [dragEv]);
    function verdictFor(ev, k) { return props.canDrop ? props.canDrop(ev, k) || { ok: true } : { ok: true }; }
    function placeOn(ev, k, keep) { if (ev && k && keep && !verdictFor(ev, k).ok) return; dragSt[1](null); overSt[1](null); if (!ev || !k) return; var ok = verdictFor(ev, k); if (ok.ok && props.onEventMove && isoDay(evDate(ev)) !== k) props.onEventMove(ev, k); }
    var d = cur[0];
    var byDay = {};
    (props.events || []).forEach(function (e) { var k = isoDay(evDate(e)); (byDay[k] = byDay[k] || []).push(e); });
    var start, days;
    if (view === "week") { start = mondayOf(d); days = 7; }
    else { var first = new Date(d.getFullYear(), d.getMonth(), 1); start = mondayOf(first); var last = new Date(d.getFullYear(), d.getMonth() + 1, 0); days = dayDiff(start, mondayOf(last)) + 7; }
    var cells = []; for (var i = 0; i < days; i++) cells.push(addDays(start, i));
    function shift(n) { cur[1](view === "week" ? addDays(d, 7 * n) : new Date(d.getFullYear(), d.getMonth() + n, 1)); }
    var title = view === "week" ? (function () { var a = cells[0], b = cells[6]; return a.getMonth() === b.getMonth() ? a.getDate() + " – " + DFMT_Y.format(b) : DFMT.format(a) + " – " + DFMT_Y.format(b); })() : MLONG.format(d);
    var max = props.maxPerDay || 3;
    var total = 0; cells.forEach(function (c) { if (view === "week" || c.getMonth() === d.getMonth()) total += (byDay[isoDay(c)] || []).length; });
    return h("section", { className: cx("bb-calendar", "bb-calendar-" + view, props.className), "aria-label": props.title || "Calendar" },
      h("header", { className: "bb-calendar-head" },
        h("div", { className: "bb-calendar-nav" },
          h(Button, { size: "sm", variant: "secondary", onClick: function () { cur[1](today); } }, "Today"),
          h(IconButton, { icon: "chevron-left", label: view === "week" ? "Previous week" : "Previous month", size: "sm", variant: "ghost", onClick: function () { shift(-1); } }),
          h(IconButton, { icon: "chevron-right", label: view === "week" ? "Next week" : "Next month", size: "sm", variant: "ghost", onClick: function () { shift(1); } }),
          h("h2", { className: "bb-calendar-title", "aria-live": "polite" }, title),
          h("span", { className: "bb-calendar-total" }, total + (total === 1 ? " item" : " items")),
          editable && !dragEv ? h("span", { className: "bb-calendar-edithint" }, props.editHint || "Click a job to pick it up, then click a day. Or drag it.") : null,
          editable && dragEv ? h("span", { className: "bb-calendar-picked" }, h("span", null, "Moving " + dragEv.title + ". Click a green or amber day to put it there."), h(Button, { size: "sm", variant: "ghost", onClick: function () { dragSt[1](null); overSt[1](null); } }, "Cancel")) : null),
        h("div", { className: "bb-calendar-tools" },
          props.legend ? h("ul", { className: "bb-calendar-legend" }, props.legend.map(function (l) { return h("li", { key: l.label }, h("span", { className: cx("bb-calendar-key", "bb-calev-" + (l.tone || "neutral")) }), l.label); })) : null,
          h(SegmentedControl, { label: "Calendar view", value: view, onChange: setView, options: [{ value: "month", label: "Month" }, { value: "week", label: "Week" }] }))),
      h("div", { className: "bb-calendar-grid", role: "grid" },
        WD.map(function (w, i) { return h("div", { key: "h" + i, className: cx("bb-calendar-wd", i > 4 && "bb-calendar-weekend"), role: "columnheader" }, view === "week" ? w + " " + cells[i].getDate() : w); }),
        cells.map(function (c) {
          var k = isoDay(c), evs = byDay[k] || [], out = view === "month" && c.getMonth() !== d.getMonth(), isToday = c.getTime() === today.getTime();
          var shown = view === "week" || editable ? evs : evs.slice(0, max), hidden = evs.length - shown.length;
          var verdict = dragEv ? verdictFor(dragEv, k) : null, isOver = dragEv && overSt[0] === k, isHome = dragEv && isoDay(evDate(dragEv)) === k;
          var note = props.dayNote ? props.dayNote(k) : null;
          return h("div", { key: k, role: "gridcell", "aria-label": DLONG.format(c) + (evs.length ? ", " + evs.length + " items" : ""),
            "data-calday": k,
            className: cx("bb-calendar-day", out && "bb-calendar-out", isToday && "bb-calendar-today", (c.getDay() === 0 || c.getDay() === 6) && "bb-calendar-weekend", (props.onDayClick || dragEv) && "bb-calendar-clickable", verdict && !isHome && (verdict.ok ? (verdict.warn ? "bb-calendar-drop-warn" : "bb-calendar-drop-ok") : "bb-calendar-drop-no"), isOver && "bb-calendar-drop-over", isHome && "bb-calendar-drop-home"),
            onClick: dragEv ? function () { placeOn(dragEv, k, true); } : props.onDayClick ? function () { props.onDayClick(c, evs); } : undefined,
            onMouseEnter: dragEv ? function () { if (overSt[0] !== k) overSt[1](k); } : undefined },
            h("span", { className: "bb-calendar-date" }, view === "month" ? c.getDate() : null),
            note ? h("span", { className: cx("bb-calendar-note", note.tone && "bb-tone-text-" + note.tone) }, note.text || note) : null,
            verdict && verdict.text && (isOver || !verdict.ok || verdict.warn) && !isHome ? h("span", { className: cx("bb-calendar-dropwhy", !verdict.ok && "bb-tone-text-danger", verdict.ok && verdict.warn && "bb-tone-text-warning") }, verdict.text) : null,
            h("div", { className: "bb-calendar-events" }, shown.map(function (e, i2) { return h(CalendarEvent, { key: e.id || i2, event: e, full: view === "week", onClick: props.onEventClick, editable: editable, picked: !!dragEv && dragEv.id === e.id, onPick: function (ev) { dragSt[1](ev || null); overSt[1](null); }, onOver: function (k2) { if (overSt[0] !== k2) overSt[1](k2); }, onDropAt: function (ev, k2) { if (k2) placeOn(ev, k2); else { dragSt[1](null); overSt[1](null); } } }); }),
              hidden > 0 ? h("button", { type: "button", className: "bb-calendar-more", onClick: function (x) { x.stopPropagation(); more[1]({ day: c, events: evs }); } }, "+" + hidden + " more") : null));
        })),
      more[0] ? h("div", { className: "bb-dialog-layer" }, h("div", { className: "bb-dialog-scrim", onClick: function () { more[1](null); } }),
        h("div", { className: "bb-dialog bb-calendar-dayview", role: "dialog", "aria-label": DLONG.format(more[0].day), ref: moreRef, style: { width: 380 } },
          h("header", { className: "bb-dialog-head" }, h("h2", { className: "bb-dialog-title" }, DLONG.format(more[0].day)), h(IconButton, { icon: "x", label: "Close", size: "sm", onClick: function () { more[1](null); } })),
          h("div", { className: "bb-dialog-body bb-calendar-dayevents" }, more[0].events.map(function (e, i3) { return h(CalendarEvent, { key: e.id || i3, event: e, full: true, onClick: function (ev) { more[1](null); if (props.onEventClick) props.onEventClick(ev); } }); })))) : null);
  }

  /* ================= Comments with @mentions ================= */
  function mentionRe(people) {
    var names = (people || []).map(function (p) { return (p.name || p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).sort(function (a, b) { return b.length - a.length; });
    return names.length ? new RegExp("@(" + names.join("|") + ")", "g") : null;
  }
  function renderBody(text, people, me) {
    var re = mentionRe(people); if (!re) return text;
    var out = [], last = 0, m, i = 0;
    while ((m = re.exec(text))) { if (m.index > last) out.push(text.slice(last, m.index)); out.push(h("span", { key: i++, className: cx("bb-mention", me && m[1] === me && "bb-mention-me") }, "@" + m[1])); last = m.index + m[0].length; }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }
  function initials(n) { return String(n || "?").split(" ").map(function (p) { return p[0]; }).join("").slice(0, 2).toUpperCase(); }
  function CommentThread(props) {
    var React = R();
    var text = React.useState(""), q = React.useState(null), act = React.useState(0), busy = React.useState(false), editing = React.useState(null);
    var ta = React.useRef(null);
    var people = (props.people || []).map(function (p) { return typeof p === "string" ? { name: p } : p; });
    var me = props.currentUser;
    var sugg = q[0] != null ? people.filter(function (p) { return p.name !== me && p.name.toLowerCase().indexOf(q[0].toLowerCase()) >= 0; }).slice(0, 6) : [];
    function onInput(e) {
      var v = e.target.value, pos = e.target.selectionStart; text[1](v);
      var before = v.slice(0, pos), m = /(^|\s)@([A-Za-z'-]*(?: [A-Za-z'-]*)?)$/.exec(before);
      if (m) { q[1](m[2]); act[1](0); } else q[1](null);
    }
    function pick(p) {
      var el = ta.current, pos = el ? el.selectionStart : text[0].length, v = text[0];
      var before = v.slice(0, pos).replace(/@([A-Za-z'-]*(?: [A-Za-z'-]*)?)$/, "@" + p.name + " ");
      text[1](before + v.slice(pos)); q[1](null);
      setTimeout(function () { if (el) { el.focus(); el.selectionStart = el.selectionEnd = before.length; } }, 0);
    }
    function post() {
      var body = text[0].trim(); if (!body) return;
      var re = mentionRe(people), mentions = []; if (re) { var m; while ((m = re.exec(body))) if (mentions.indexOf(m[1]) < 0) mentions.push(m[1]); }
      busy[1](true);
      Promise.resolve(props.onPost(body, mentions)).then(function () { busy[1](false); text[1](""); }, function () { busy[1](false); });
    }
    var list = props.comments || [];
    return h("div", { className: cx("bb-comments", props.className) },
      list.length ? h("ol", { className: "bb-comments-list" }, list.map(function (c) {
        var mine = c.author === me, isEd = editing[0] && editing[0].id === c.id;
        return h("li", { key: c.id, className: cx("bb-comment", mine && "bb-comment-mine") },
          h("span", { className: "bb-avatar bb-comment-avatar", "aria-hidden": true }, initials(c.author)),
          h("div", { className: "bb-comment-main" },
            h("p", { className: "bb-comment-meta" }, h("strong", null, c.author), " ", h(Time, { value: c.when }), c.edited ? h("span", { className: "bb-comment-edited" }, " · edited") : null),
            isEd ? h("div", { className: "bb-comment-edit" },
                h("textarea", { className: "bb-textarea", rows: 2, value: editing[0].text, autoFocus: true, "aria-label": "Edit comment", onChange: function (e) { editing[1]({ id: c.id, text: e.target.value }); } }),
                h("div", { className: "bb-comment-editbtns" }, h(Button, { size: "sm", variant: "ghost", onClick: function () { editing[1](null); } }, "Cancel"),
                  h(Button, { size: "sm", onClick: function () { props.onEdit(c, editing[0].text.trim()); editing[1](null); } }, "Save")))
              : h("p", { className: "bb-comment-body" }, renderBody(c.body, people, me)),
            mine && !isEd && (props.onEdit || props.onDelete) ? h("div", { className: "bb-comment-tools" },
              props.onEdit ? h("button", { type: "button", className: "bb-linkbtn", onClick: function () { editing[1]({ id: c.id, text: c.body }); } }, "Edit") : null,
              props.onDelete ? h("button", { type: "button", className: "bb-linkbtn bb-linkbtn-danger", onClick: function () { props.onDelete(c); } }, "Delete") : null) : null));
      })) : h("p", { className: "bb-comments-empty" }, props.emptyText || "No comments yet. Add a note for the team below."),
      props.onPost ? h("div", { className: "bb-comments-composer" },
        h("span", { className: "bb-avatar bb-comment-avatar", "aria-hidden": true }, initials(me)),
        h("div", { className: "bb-comments-box" },
          h("textarea", { ref: ta, className: "bb-textarea", rows: 2, value: text[0], placeholder: props.placeholder || "Add a comment. Type @ to mention someone.", "aria-label": "Add a comment",
            onChange: onInput, onKeyDown: function (e) {
              if (sugg.length) {
                if (e.key === "ArrowDown") { e.preventDefault(); act[1]((act[0] + 1) % sugg.length); return; }
                if (e.key === "ArrowUp") { e.preventDefault(); act[1]((act[0] - 1 + sugg.length) % sugg.length); return; }
                if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); pick(sugg[act[0]]); return; }
                if (e.key === "Escape") { q[1](null); return; }
              }
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); post(); }
            } }),
          sugg.length ? h("ul", { className: "bb-menu bb-mention-menu", role: "listbox", "aria-label": "People" }, sugg.map(function (p, i) {
            return h("li", { key: p.name, role: "option", "aria-selected": i === act[0], className: cx("bb-menu-item", i === act[0] && "bb-on"), onMouseDown: function (e) { e.preventDefault(); pick(p); } },
              h("span", { className: "bb-avatar" }, initials(p.name)), p.name, p.role ? h("span", { className: "bb-menu-hint" }, p.role) : null);
          })) : null,
          h("div", { className: "bb-comments-actions" }, h("span", { className: "bb-hint" }, "Ctrl + Enter to post"),
            h(Button, { size: "sm", icon: "message", loading: busy[0], disabled: !text[0].trim(), onClick: post }, "Post")))) : null);
  }

  /* ================= Change history ================= */
  function dayHeading(d, now) {
    var n = startOfDay(now || new Date()), x = startOfDay(d), diff = dayDiff(x, n);
    return diff === 0 ? "Today" : diff === 1 ? "Yesterday" : DLONG.format(x);
  }
  function ChangeHistory(props) {
    var list = (props.changes || []).slice().sort(function (a, b) { return new Date(b.when) - new Date(a.when); });
    var fmt = props.format || function (f, v) { return v == null || v === "" ? null : String(v); };
    if (!list.length) return h("p", { className: "bb-comments-empty" }, props.emptyText || "No changes yet.");
    var groups = []; list.forEach(function (c) { var g = dayHeading(new Date(c.when), props.now); var grp = groups.find(function (x) { return x.name === g; }); if (!grp) { grp = { name: g, items: [] }; groups.push(grp); } grp.items.push(c); });
    return h("div", { className: cx("bb-history", props.className) }, groups.map(function (g) {
      return h("section", { key: g.name, className: "bb-history-day" }, h("h4", { className: "bb-history-dayname" }, g.name),
        h("ol", { className: "bb-history-list" }, g.items.map(function (c) {
          var from = fmt(c.field, c.from), to = fmt(c.field, c.to);
          var can = props.onRestore && (!props.canRestore || props.canRestore(c)) && c.restorable !== false && c.from !== undefined;
          return h("li", { key: c.id, className: "bb-history-item" },
            h("span", { className: "bb-history-dot", "aria-hidden": true }),
            h("div", { className: "bb-history-main" },
              h("p", { className: "bb-history-line" }, h("strong", null, c.who), " changed ", h("strong", null, c.fieldLabel || c.field)),
              h("p", { className: "bb-history-values" },
                h("span", { className: "bb-history-from" }, from == null ? h("em", null, "blank") : from),
                h(Icon, { name: "arrow-right", size: 14 }),
                h("span", { className: "bb-history-to" }, to == null ? h("em", null, "blank") : to)),
              c.note ? h("p", { className: "bb-history-note" }, c.note) : null),
            h("div", { className: "bb-history-side" }, h(Time, { value: c.when, live: false }),
              can ? h("button", { type: "button", className: "bb-linkbtn", onClick: function () { props.onRestore(c); } }, "Restore old value") : null));
        })));
    }));
  }

  /* ================= Locked records ================= */
  function LockedNotice(props) {
    return h("div", { className: cx("bb-locked", props.className), role: "status" },
      h("span", { className: "bb-locked-icon" }, h(Icon, { name: "lock", size: 18 })),
      h("div", { className: "bb-locked-text" },
        h("p", { className: "bb-locked-title" }, props.title || "Locked"),
        h("p", { className: "bb-locked-body" }, props.reason || "This record can't be changed.", props.by ? " Locked by " + props.by + (props.when ? " on " + DFMT_Y.format(new Date(props.when)) : "") + "." : "")),
      props.onReopen ? h(Button, { size: "sm", variant: "secondary", icon: "unlock", onClick: props.onReopen }, props.reopenLabel || "Reopen")
        : props.reopenHint ? h("span", { className: "bb-hint bb-locked-hint" }, props.reopenHint) : null);
  }

  /* ================= Bulk edit ================= */
  function BulkEditDialog(props) {
    var React = R();
    var rows = props.rows || [], fields = (props.fields || []).filter(function (f) { return f.bulk !== false; });
    var field = React.useState(fields[0] ? fields[0].key : ""), val = React.useState(""), busy = React.useState(false);
    React.useEffect(function () { if (props.open) { field[1](fields[0] ? fields[0].key : ""); val[1](""); } }, [props.open]);
    var f = fields.find(function (x) { return x.key === field[0]; }) || {};
    var locked = props.isLocked ? rows.filter(function (r) { return props.isLocked(r); }) : [];
    var editable = rows.filter(function (r) { return locked.indexOf(r) < 0; });
    var counts = {}; editable.forEach(function (r) { var v = r[f.key]; v = v == null || v === "" ? "(blank)" : String(f.format ? f.format(v) : v); counts[v] = (counts[v] || 0) + 1; });
    var noun = props.noun || "record", nouns = props.nounPlural || noun + "s";
    var opts = f.options ? optList(f.options) : null;
    var changing = editable.filter(function (r) { return String(r[f.key]) !== String(val[0]); }).length;
    var ready = val[0] !== "" && changing > 0;
    function apply() { busy[1](true); Promise.resolve(props.onApply(f.key, f.type === "number" ? Number(val[0]) : val[0], editable)).then(function () { busy[1](false); props.onClose(); }, function () { busy[1](false); }); }
    return h(Dialog, { open: props.open, onClose: props.onClose, width: 520, title: "Change " + rows.length + " " + (rows.length === 1 ? noun : nouns),
      footer: h(R().Fragment, null, h(Button, { variant: "ghost", onClick: props.onClose }, "Cancel"),
        h(Button, { disabled: !ready, loading: busy[0], onClick: apply }, ready ? "Change " + changing + " " + (changing === 1 ? noun : nouns) : "Change")) },
      h("div", { className: "bb-bulkedit" },
        h(Select, { label: "Field to change", value: field[0], options: fields.map(function (x) { return { value: x.key, label: x.label }; }), onChange: function (e) { field[1](e.target.value); val[1](""); } }),
        opts ? h(Select, { label: "New value", value: val[0], placeholder: "Choose", options: opts, onChange: function (e) { val[1](e.target.value); } })
          : h(Input, { label: "New value", type: f.type === "number" ? "number" : f.type === "date" ? "date" : "text", value: val[0], onChange: function (e) { val[1](e.target.value); } }),
        h("div", { className: "bb-bulkedit-now" }, h("p", { className: "bb-label" }, "Now"),
          h("ul", null, Object.keys(counts).map(function (k) { return h("li", { key: k }, h("span", null, k), h("span", { className: "bb-bulkedit-n" }, counts[k])); }))),
        locked.length ? h(Alert, { tone: "warning" }, locked.length + " " + (locked.length === 1 ? noun + " is" : nouns + " are") + " locked and will be skipped: " + locked.slice(0, 4).map(function (r) { return r[props.rowKey || "id"]; }).join(", ") + (locked.length > 4 ? " and " + (locked.length - 4) + " more" : "") + ".") : null,
        ready && changing < editable.length ? h("p", { className: "bb-hint" }, (editable.length - changing) + " already " + (editable.length - changing === 1 ? "has" : "have") + " this value.") : null));
  }

  /* ---------- SidePanel: open a record over a list without losing your place ---------- */
  function SidePanel(props) {
    var React = R();
    var titleId = useId("bb-panel");
    var ref = React.useRef(null);
    /* Sections editing inside the panel report unsaved changes here, so Back, Next and Close ask first */
    var reported = React.useState({});
    var anyReported = Object.keys(reported[0]).some(function (k) { return reported[0][k]; });
    var panelApi = React.useMemo(function () { return { report: function (k, d) { reported[1](function (o) { if (!!o[k] === !!d) return o; var n = Object.assign({}, o); if (d) n[k] = true; else delete n[k]; return n; }); } }; }, []);
    var m = modalParts(Object.assign({}, props, { dirty: props.dirty || anyReported }), ref);
    var backFn = props.back && props.back.onClick;
    useModal(props.open, ref, function () { if (m.guard.asking) m.guard.keep(); else m.guard.request(backFn || undefined); }, props.initialFocus);
    var go = function (target) { return target && target.onClick ? function () { m.guard.request(target.onClick); } : undefined; };
    var depth = props.stackDepth || 0;
    React.useEffect(function () {
      if (!props.open) return;
      function onKey(e) {
        if (!ref.current || !isTopLayer(ref.current)) return;
        if (e.altKey && e.key === "ArrowUp" && props.prev && props.prev.onClick) { e.preventDefault(); m.guard.request(props.prev.onClick); }
        if (e.altKey && e.key === "ArrowDown" && props.next && props.next.onClick) { e.preventDefault(); m.guard.request(props.next.onClick); }
      }
      document.addEventListener("keydown", onKey);
      return function () { document.removeEventListener("keydown", onKey); };
    }, [props.open, props.prev, props.next, props.dirty]);
    if (!props.open) return null;
    var stats = props.stats || [];
    var recordValue = props.record || (typeof props.title === "string" ? { label: props.title } : null);
    var inner = h("div", { className: cx("bb-panel-layer", props.inline && "bb-panel-inline", props.stackDepth != null && "bb-recstack", depth > 0 && "bb-recstack-under") },
      h("div", { className: "bb-panel-scrim", onClick: function () { if (!m.guard.asking) m.guard.request(backFn || undefined); } }),
      h("aside", { className: cx("bb-panel", depth === 0 && "bb-modal-root", m.guard.asking && "bb-asking", props.className), role: "dialog", "aria-modal": depth === 0 ? true : undefined, "aria-hidden": depth > 0 ? true : undefined, inert: depth > 0 ? "" : undefined, "aria-labelledby": titleId, "aria-busy": m.busy || undefined, tabIndex: -1, ref: ref,
          style: { width: props.width || 720, transform: depth ? "translateX(-" + Math.min(depth, 3) * 32 + "px)" : undefined } },
        h("div", { className: "bb-panel-nav" },
          props.back ? h("div", { className: "bb-panel-backrow" },
            h(Button, { size: "sm", variant: "secondary", icon: "arrow-left", className: "bb-panel-back", disabled: m.busy, onClick: function () { m.guard.request(backFn); }, title: "Back (Esc)" }, props.back.label || "Back"))
          : props.prev || props.next ? h("div", { className: "bb-panel-step" },
            h(Button, { size: "sm", variant: "secondary", icon: "arrow-left", disabled: !props.prev || m.busy, onClick: go(props.prev), title: "Previous (Alt + Up)" }, props.prev ? props.prev.label : "Previous"),
            h(Button, { size: "sm", variant: "secondary", iconRight: "arrow-right", disabled: !props.next || m.busy, onClick: go(props.next), title: "Next (Alt + Down)" }, props.next ? props.next.label : "Next"),
            props.position ? h("span", { className: "bb-panel-pos" }, props.position) : null) : h("span"),
          h("div", { className: "bb-panel-navright" },
            props.openFull ? h("a", { className: "bb-btn bb-btn-ghost bb-size-sm", href: props.openFull.href }, h(Icon, { name: "maximize", size: 16 }), h("span", { className: "bb-btn-label" }, props.openFull.label || "Open full record")) : null,
            h(IconButton, { icon: "x", label: props.closeLabel || "Close (Esc)", variant: "ghost", disabled: m.busy, onClick: function () { m.guard.request(); } }))),
        props.trail ? h("nav", { className: "bb-panel-trail", "aria-label": "Records opened", title: props.trail.join(" › ") }, props.trail.map(function (t, i) { return h(R().Fragment, { key: i }, i ? h("span", { className: "bb-panel-trail-sep", "aria-hidden": true }, "›") : null, h("span", { className: i === props.trail.length - 1 ? "bb-panel-trail-here" : undefined, "aria-current": i === props.trail.length - 1 ? "page" : undefined }, t)); })) : null,
        h("header", { className: "bb-panel-head" },
          props.media ? h("div", { className: "bb-panel-media" }, props.media) : null,
          h("div", { className: "bb-panel-titles" },
            props.eyebrow ? h("p", { className: "bb-panel-eyebrow" }, props.eyebrow) : null,
            h("h2", { id: titleId, className: "bb-panel-title" }, props.title),
            props.subtitle ? h("p", { className: "bb-panel-sub" }, props.subtitle) : null),
          props.status ? h("div", { className: "bb-panel-status" }, props.status) : null),
        stats.length ? h("dl", { className: "bb-panel-stats" }, stats.map(function (st, i) {
          return h("div", { key: i, className: "bb-panel-stat" }, h("dt", null, st.label), h("dd", null, st.value));
        })) : null,
        props.tabs ? h("div", { className: "bb-panel-tabs" }, props.tabs) : null,
        m.wrapBody("bb-panel-body", props.loading ? h(Skeleton, { height: 200 }) : props.children),
        m.footer("bb-panel-foot")));
    inner = h(ctxOf("panel").Provider, { value: panelApi }, inner);
    return recordValue ? h(ctxOf("record").Provider, { value: recordValue }, inner) : inner;
  }

  /* ---------- MetricCard and MetricGrid: same-size cards, scanned at a glance ---------- */
  function MetricCard(props) {
    var reveal = useReveal(props.loading);
    var det = useChartDetail(props.empty || props.loading ? null : props.detail, props.label);
    var trend = props.trend, good = props.goodWhen || "up";
    var tone = props.trendTone || (!trend || trend === "flat" ? "neutral" : trend === good ? "success" : "danger");
    var empty = props.empty;
    return h("section", { className: cx("bb-metric", props.lead && "bb-metric-lead", props.className), "aria-label": typeof props.label === "string" ? props.label : undefined },
      h("header", { className: "bb-metric-head" },
        h("h3", { className: "bb-metric-label" }, props.onLabelClick ? h("button", { type: "button", className: "bb-titlelink", onClick: props.onLabelClick }, props.label) : props.label, props.help ? h(InfoTip, { label: props.label }, props.help) : null),
        det[0] || props.menu ? h("div", { className: "bb-metric-tools" }, det[0], props.menu ? h(MenuButton, { items: props.menu, label: "More for " + props.label }) : null) : null),
      props.loading ? h(Skeleton, { width: "50%", height: 30 })
        : h("p", { className: cx("bb-metric-value", reveal && "bb-reveal") }, empty ? h("span", { className: "bb-metric-none" }, "–") : h(AnimatedValue, { value: props.value }),
          !empty && props.unit ? h("span", { className: "bb-stat-unit" }, props.unit) : null,
          !empty && props.delta ? h("span", { className: cx("bb-metric-delta", "bb-tone-text-" + tone) },
            trend === "up" || trend === "down" ? h(Icon, { name: trend === "down" ? "arrow-down" : "arrow-up", size: 14 }) : null, props.delta) : null),
      props.hint && !empty ? h("p", { className: "bb-metric-hint" }, props.hint) : null,
      h("div", { className: "bb-metric-body", style: { minHeight: props.chartHeight || 0 } },
        props.loading ? null
          : empty ? h("p", { className: "bb-metric-empty" }, typeof empty === "string" ? empty : "No data for these dates")
          : props.children),
      props.drill && !empty && !props.loading ? h(props.drill.href ? "a" : "button", { type: props.drill.href ? undefined : "button", href: props.drill.href, className: "bb-metric-drill", onClick: props.drill.onClick },
        h("span", null, props.drill.label || "View"), h(Icon, { name: "arrow-right", size: 14 })) : null,
      det[1]);
  }
  function MetricGrid(props) {
    return h("div", { className: cx("bb-metricgrid", props.className), style: { "--bb-cols": props.columns || 4, "--bb-min": (props.minWidth || 220) + "px" } }, props.children);
  }
  function MenuButton(props) {
    var React = R();
    var open = React.useState(false);
    var ref = usePopover(open);
    return h("div", { className: "bb-chipwrap", ref: ref },
      h(IconButton, { icon: "more", label: props.label || "More", size: "sm", variant: "ghost", onClick: function () { open[1](!open[0]); }, "aria-haspopup": "menu", "aria-expanded": open[0] }),
      open[0] ? h("div", { className: "bb-menu bb-menu-right", role: "menu" }, menuRows(props.items, function () { open[1](false); })) : null);
  }

  var TOAST_ICON = { success: "check", danger: "alert", warning: "alert", info: "info", neutral: "info" };
  function Toast(props) {
    var tone = props.tone || "neutral";
    return h("div", { className: cx("bb-toast", "bb-toast-" + tone, props.className), role: tone === "danger" ? "alert" : "status" },
      h("span", { className: "bb-toast-icon" }, h(Icon, { name: TOAST_ICON[tone] || "info", size: 18 })),
      h("div", { className: "bb-toast-text" },
        props.title ? h("p", { className: "bb-toast-title" }, props.title) : null,
        props.children ? h("p", { className: "bb-toast-body" }, props.children) : null),
      props.action ? h("div", { className: "bb-toast-action" }, props.action) : null,
      props.onDismiss ? h(IconButton, { icon: "x", label: "Dismiss", size: "sm", onClick: props.onDismiss }) : null
    );
  }

  function Tooltip(props) {
    var id = useId("bb-tip");
    var child = props.children;
    var React = R();
    var trigger = React.isValidElement(child) ? React.cloneElement(child, { "aria-describedby": id }) : child;
    return h("span", { className: cx("bb-tipwrap", "bb-tip-" + (props.side || "top")) },
      trigger,
      h("span", { role: "tooltip", id: id, className: "bb-tip" }, props.content));
  }

  /* ================= Data visualisation ================= */
  var FMT = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 2 });
  var FMT_C = new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 });
  function fmtNum(v, compact) {
    if (v == null || isNaN(v)) return "–";
    return compact ? FMT_C.format(v) : FMT.format(v);
  }
  function niceStep(range, count) {
    var raw = range / Math.max(1, count), p = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / p;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
  }
  function niceTicks(min, max, count) {
    if (max === min) { max = min + 1; }
    var st = niceStep(max - min, count || 4);
    var lo = Math.floor(min / st) * st, hi = Math.ceil(max / st) * st, out = [];
    for (var v = lo; v <= hi + st / 2; v += st) out.push(+v.toFixed(10));
    return out;
  }
  function placeXLabels(n, X, label, lo, hi, step) {
    var out = [], idxs = [];
    for (var i = 0; i < n; i += step) idxs.push(i);
    if (n && idxs[idxs.length - 1] !== n - 1) idxs.push(n - 1);
    function span(i) { var w = textW(label(i)); var c = Math.max(lo + w / 2, Math.min(hi - w / 2, X(i))); return { i: i, x: c, a: c - w / 2, b: c + w / 2 }; }
    var last = n ? span(n - 1) : null, right = -Infinity;
    idxs.forEach(function (i) {
      var sp = i === n - 1 ? last : span(i);
      if (i !== n - 1 && (sp.a < right + 10 || (last && sp.b > last.a - 10))) return;
      out.push(sp); right = sp.b;
    });
    return out;
  }
  function seriesColor(s, i) { return "var(--chart-" + (s.slot || (i + 1)) + ")"; }
  function textW(str, px) { return String(str).length * (px || 12) * 0.7; }

  function useWidth() {
    var React = R();
    var ref = React.useRef(null);
    var st = React.useState(0);
    React.useLayoutEffect(function () {
      var el = ref.current; if (!el) return;
      st[1](el.clientWidth);
      if (typeof ResizeObserver === "undefined") return;
      var ro = new ResizeObserver(function () { st[1](el.clientWidth); });
      ro.observe(el);
      return function () { ro.disconnect(); };
    }, []);
    return [ref, st[0]];
  }

  function ChartLegend(props) {
    var items = props.items || [];
    if (items.length < 2) return null;
    return h("div", { className: "bb-legend" }, items.map(function (it, i) {
      var off = props.hidden && props.hidden[it.key];
      var key = it.kind === "dash" ? h("span", { className: "bb-key-dash" })
        : it.kind === "line"
        ? h("span", { className: "bb-key-line", style: { background: it.color } })
        : h("span", { className: "bb-key-box", style: { background: it.color, opacity: it.opacity } });
      if (!props.onToggle) return h("span", { key: it.key || i, className: "bb-legend-item" }, key, it.label);
      return h("button", {
        key: it.key || i, type: "button", className: cx("bb-legend-item", "bb-legend-btn", off && "bb-legend-off"),
        "aria-pressed": !off, onClick: function () { props.onToggle(it.key); }
      }, key, it.label);
    }));
  }

  function useHidden(series) {
    var React = R();
    var st = React.useState({});
    function toggle(k) {
      var next = Object.assign({}, st[0]); next[k] = !next[k];
      var visible = series.filter(function (s) { return !next[s.key]; }).length;
      st[1](visible === 0 ? {} : next);
    }
    return [st[0], toggle];
  }

  function Tip(props) {
    if (!props.show) return null;
    var left = props.x, flip = props.x > props.width * 0.6;
    return h("div", {
      className: "bb-charttip", role: "presentation",
      style: { left: flip ? undefined : left + 12, right: flip ? (props.width - left + 12) : undefined, top: props.y }
    },
      props.title ? h("p", { className: "bb-charttip-title" }, props.title) : null,
      (props.rows || []).map(function (r, i) {
        return h("div", { key: i, className: "bb-charttip-row" },
          h("span", { className: r.kind === "box" ? "bb-key-box" : "bb-key-line", style: { background: r.color } }),
          h("strong", null, r.value),
          h("span", { className: "bb-charttip-label" }, r.label),
          r.delta ? h("span", { className: cx("bb-charttip-delta", "bb-tone-text-" + r.deltaTone) }, r.delta) : null);
      }));
  }

  function deltaPct(a, b) {
    if (a == null || b == null || b === 0) return null;
    var d = (a - b) / Math.abs(b) * 100;
    return { text: (d > 0 ? "+" : d < 0 ? "−" : "") + FMT.format(Math.abs(Math.round(d * 10) / 10)) + "%", sign: d };
  }

  /* ---------- LineChart: line, area, stacked area, with optional previous-period comparison ---------- */
  function LineChart(props) {
    var React = R();
    var data = props.data || [], xKey = props.x || "x";
    var series = props.series || [];
    var variant = props.variant || "line";
    var hid = useHidden(series), hidden = hid[0];
    var wm = useWidth(), wrapRef = wm[0], W = wm[1];
    var hov = React.useState(null), idx = hov[0], setIdx = hov[1];
    var H = props.height || 240;
    var gapMode = variant === "gap" && series.length >= 2;
    var vis = series.map(function (s, i) { return Object.assign({ color: gapMode && i === 1 ? "var(--ink-muted)" : seriesColor(s, i) }, s); }).filter(function (s) { return !hidden[s.key]; });
    var stacked = variant === "stacked";
    var lineLike = variant === "line" || variant === "gap";
    var n = data.length;
    // y domain
    var maxV = 0, minV = Infinity;
    data.forEach(function (row) {
      var sum = 0;
      vis.forEach(function (s) {
        var v = row[s.key]; if (v == null) return;
        sum += v; maxV = Math.max(maxV, stacked ? sum : v); minV = Math.min(minV, v);
        if (s.compareKey && row[s.compareKey] != null) { maxV = Math.max(maxV, row[s.compareKey]); minV = Math.min(minV, row[s.compareKey]); }
      });
      if (props.targetKey && row[props.targetKey] != null) { maxV = Math.max(maxV, row[props.targetKey]); minV = Math.min(minV, row[props.targetKey]); }
    });
    if (!isFinite(minV)) minV = 0;
    var lo = (props.zero === false && !stacked && variant !== "area") ? minV : 0;
    var yt = niceTicks(lo, maxV || 1, props.yTicks || (props.detail ? 6 : 4));
    var y0 = yt[0], y1 = yt[yt.length - 1];
    var compact = y1 >= 10000;
    var yFmt = props.yFormat || function (v) { return fmtNum(v, compact); };
    var valFmt = props.valueFormat || function (v) { return fmtNum(v, false); };
    var xFmt = props.xFormat || function (v) { return v; };
    var endLabels = props.endLabels !== false && vis.length >= 2 && vis.length <= 4 && !stacked;
    var mL = Math.max.apply(null, yt.map(function (t) { return textW(yFmt(t)); })) + 12;
    var mR = endLabels ? Math.max.apply(null, vis.map(function (s) { return textW(s.label); })) + 20 : 16;
    var mT = 8, mB = 28;
    var pw = Math.max(10, W - mL - mR), ph = H - mT - mB;
    function X(i) { return mL + (n <= 1 ? pw / 2 : i * pw / (n - 1)); }
    function Y(v) { return mT + ph - (v - y0) / (y1 - y0) * ph; }
    // stacked accumulations
    var acc = data.map(function () { return 0; });
    var layers = vis.map(function (s) {
      var lower = acc.slice(), upper = data.map(function (row, i) { var v = row[s.key] || 0; return stacked ? acc[i] + v : row[s.key]; });
      if (stacked) acc = upper.slice();
      return { s: s, lower: lower, upper: upper };
    });
    function linePath(vals) {
      var d = "", pen = false;
      vals.forEach(function (v, i) { if (v == null) { pen = false; return; } d += (pen ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); pen = true; });
      return d;
    }
    function areaPath(up, low) {
      var top = up.map(function (v, i) { return X(i).toFixed(1) + " " + Y(v == null ? 0 : v).toFixed(1); });
      var bot = low.map(function (v, i) { return X(i).toFixed(1) + " " + Y(v).toFixed(1); }).reverse();
      return "M" + top.join("L") + "L" + bot.join("L") + "Z";
    }
    /* gap: fill between the measure (series 0) and the limit (series 1), split where the lines cross */
    var gapKeys = gapMode ? [series[0].key, series[1].key] : null;
    var gapOn = gapMode && !hidden[gapKeys[0]] && !hidden[gapKeys[1]];
    var gapPaths = { under: "", over: "" };
    if (gapOn && n > 1) {
      var run = null;
      var closeRun = function () {
        if (run && run.top.length > 1) gapPaths[run.over ? "over" : "under"] += "M" + run.top.concat(run.bot.slice().reverse()).map(function (pt) { return pt[0].toFixed(1) + " " + pt[1].toFixed(1); }).join("L") + "Z";
        run = null;
      };
      for (var gi = 0; gi < n; gi++) {
        var gm = data[gi][gapKeys[0]], gl = data[gi][gapKeys[1]];
        if (gm == null || gl == null) { closeRun(); continue; }
        var gOver = gm > gl;
        if (run && run.over !== gOver) {
          var pm = data[gi - 1][gapKeys[0]], pl = data[gi - 1][gapKeys[1]];
          var da = pm - pl, db = gm - gl, t = da === db ? 0 : da / (da - db);
          var cxp = X(gi - 1) + t * (X(gi) - X(gi - 1)), cyp = Y(pm + t * (gm - pm));
          run.top.push([cxp, cyp]); run.bot.push([cxp, cyp]); closeRun();
          run = { over: gOver, top: [[cxp, cyp]], bot: [[cxp, cyp]] };
        }
        if (!run) run = { over: gOver, top: [], bot: [] };
        run.top.push([X(gi), Y(gm)]); run.bot.push([X(gi), Y(gl)]);
      }
      closeRun();
    }
    var gapUnder = props.gapUnderLabel || "Under", gapOver = props.gapOverLabel || "Over";
    // x labels that fit
    var maxXL = Math.max.apply(null, data.map(function (r) { return textW(xFmt(r[xKey])); }).concat([10]));
    var step = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(pw / (maxXL + 16)))));
    // end labels, dropping collisions
    var ends = [];
    if (endLabels && n) {
      layers.map(function (L) {
        var li = n - 1; while (li > 0 && L.upper[li] == null) li--;
        return { y: Y(L.upper[li]), label: L.s.label };
      }).sort(function (a, b) { return a.y - b.y; }).forEach(function (e) {
        if (!ends.length || e.y - ends[ends.length - 1].y >= 14) ends.push(e);
      });
    }
    function onMove(e) {
      var r = e.currentTarget.getBoundingClientRect();
      var px = e.clientX - r.left;
      var i = n <= 1 ? 0 : Math.round((px - mL) / pw * (n - 1));
      setIdx(Math.max(0, Math.min(n - 1, i)));
    }
    function onKey(e) {
      if (e.key === "ArrowRight") { setIdx(idx == null ? 0 : Math.min(n - 1, idx + 1)); e.preventDefault(); }
      if (e.key === "ArrowLeft") { setIdx(idx == null ? n - 1 : Math.max(0, idx - 1)); e.preventDefault(); }
      if (e.key === "Escape") setIdx(null);
    }
    var tipRows = [];
    if (idx != null && data[idx]) {
      var row = data[idx];
      vis.forEach(function (s) {
        var dl = s.compareKey ? deltaPct(row[s.key], row[s.compareKey]) : null;
        tipRows.push({ color: s.color, value: valFmt(row[s.key]), label: s.label, delta: dl && dl.text, deltaTone: dl ? (dl.sign >= 0 ? "success" : "danger") : null });
        if (s.compareKey) tipRows.push({ color: "var(--chart-other)", value: valFmt(row[s.compareKey]), label: s.compareLabel || "Previous period" });
      });
      if (gapOn && row[gapKeys[0]] != null && row[gapKeys[1]] != null) { var gdiff = Math.round((row[gapKeys[0]] - row[gapKeys[1]]) * 1e6) / 1e6;
        tipRows.push({ kind: "box", color: gdiff > 0 ? "var(--danger)" : "var(--success)", value: valFmt(Math.abs(gdiff)), label: gdiff > 0 ? gapOver : gapUnder }); }
      if (stacked && vis.length > 1) tipRows.push({ color: "transparent", value: valFmt(vis.reduce(function (a, s) { return a + (row[s.key] || 0); }, 0)), label: "Total" });
      if (props.targetKey && row[props.targetKey] != null) { var tsv = vis[0] ? row[vis[0].key] : null, tst2 = tsv == null ? null : tgtStatus(tsv, { value: row[props.targetKey], lower: props.targetLower, band: props.targetBand });
        tipRows.push({ color: "var(--ink-muted)", value: valFmt(row[props.targetKey]), label: "Target" + (tst2 ? " · " + TGT_WORD[tst2] + (props.targetGap && tsv != null ? ", " + props.targetGap(tsv, row[props.targetKey]) : "") : "") }); }
      if (props.tipExtra) (props.tipExtra(row, idx) || []).forEach(function (x) { tipRows.push({ color: x.color || "transparent", kind: x.color ? "box" : undefined, value: x.value, label: x.label }); });
    }
    var tgtVals = props.targetKey ? data.map(function (r) { return r[props.targetKey]; }) : null;
    function stepPath(vals) {
      var d = "", pen = false;
      vals.forEach(function (v, i) {
        if (v == null) { pen = false; return; }
        if (!pen) { d += "M" + (n <= 1 ? mL : Math.max(mL, X(i) - (i ? pw / (n - 1) / 2 : 0))).toFixed(1) + " " + Y(v).toFixed(1); pen = true; }
        else if (vals[i - 1] !== v) { var xm = (X(i - 1) + X(i)) / 2; d += "L" + xm.toFixed(1) + " " + Y(vals[i - 1]).toFixed(1) + "L" + xm.toFixed(1) + " " + Y(v).toFixed(1); }
        var nx = i === n - 1 || vals[i + 1] == null ? (n <= 1 ? mL + pw : Math.min(mL + pw, X(i) + (i < n - 1 ? pw / (n - 1) / 2 : 0))) : X(i);
        d += "L" + nx.toFixed(1) + " " + Y(v).toFixed(1);
      });
      return d;
    }
    var legendItems = series.map(function (s, i) { return { key: s.key, label: s.label, color: s.color || (gapMode && i === 1 ? "var(--ink-muted)" : seriesColor(s, i)), kind: lineLike ? "line" : "box" }; });
    if (gapMode) { legendItems.push({ key: "__under", label: gapUnder, color: "var(--success)", opacity: 0.35 }); legendItems.push({ key: "__over", label: gapOver, color: "var(--danger)", opacity: 0.35 }); }
    var tween = useTween(JSON.stringify([data, Object.keys(hidden).filter(function (k) { return hidden[k]; })]));
    var hasCompare = vis.some(function (s) { return s.compareKey; });
    if (hasCompare) legendItems.push({ key: "__cmp", label: vis.find(function (s) { return s.compareKey; }).compareLabel || "Previous period", color: "var(--chart-other)", kind: "line" });
    if (tgtVals) legendItems.push({ key: "__tgt", label: "Target", kind: "dash" });
    return h("div", { className: cx("bb-chart", props.className) },
      series.length >= 2 || hasCompare || tgtVals ? h(ChartLegend, { items: legendItems, hidden: hidden, onToggle: function (k) { if (k.indexOf("__") !== 0) hid[1](k); } }) : null,
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H } },
        W ? h("svg", {
          width: W, height: H, role: "img", tabIndex: 0, className: cx("bb-chart-svg", tween && "bb-tween"),
          "aria-label": props.ariaLabel || "Line chart. Use the table view for exact values; arrow keys step through points.",
          onPointerMove: onMove, onPointerLeave: function () { setIdx(null); }, onBlur: function () { setIdx(null); },
          onKeyDown: function (e) { if (e.key === "Enter" && props.onSelect && idx != null) { props.onSelect(idx); return; } onKey(e); },
          onClick: props.onSelect ? function () { if (idx != null) props.onSelect(idx); } : undefined, style: props.onSelect ? { cursor: "pointer" } : undefined
        },
          yt.map(function (t) { return h("g", { key: t },
            h("line", { x1: mL, x2: mL + pw, y1: Y(t), y2: Y(t), className: t === y0 ? "bb-axis" : "bb-grid" }),
            h("text", { x: mL - 8, y: Y(t), dy: "0.32em", textAnchor: "end", className: "bb-tick" }, yFmt(t))); }),
          placeXLabels(n, X, function (i) { return xFmt(data[i][xKey]); }, mL, mL + pw, step).map(function (sp) {
            return h("text", { key: sp.i, x: sp.x, y: H - 8, textAnchor: "middle", className: "bb-tick" }, xFmt(data[sp.i][xKey]));
          }),
          h("g", { className: cx("bb-chart-draw", lineLike && "bb-chart-wipe") },
            gapOn && gapPaths.under ? h("path", { key: "gu", d: gapPaths.under, className: "bb-gap-under" }) : null,
            gapOn && gapPaths.over ? h("path", { key: "go", d: gapPaths.over, className: "bb-gap-over" }) : null,
            // comparison lines sit behind
            vis.filter(function (s) { return s.compareKey; }).map(function (s) {
              return h("path", { key: "c" + s.key, d: linePath(data.map(function (r) { return r[s.compareKey]; })), className: "bb-line bb-line-cmp" });
            }),
            !lineLike ? layers.map(function (L) {
              return h("path", { key: "a" + L.s.key, d: areaPath(L.upper, stacked ? L.lower : data.map(function () { return y0; })), fill: L.s.color, className: stacked ? "bb-area-stack" : "bb-area" });
            }) : null,
            tgtVals ? h("path", { key: "tgt", d: stepPath(tgtVals), className: "bb-tgt-line" }) : null,
            variant === "line" && layers.length === 1 && n > 1 && layers[0].upper.every(function (v) { return v != null; }) ? h("path", { key: "fill", d: areaPath(layers[0].upper, data.map(function () { return y0; })), fill: layers[0].s.color, className: "bb-line-fill" }) : null,
            layers.map(function (L) { return h("path", { key: "l" + L.s.key, d: linePath(L.upper), stroke: L.s.color, className: "bb-line bb-line-draw" }); }),
            /* points below target are hollow, so a miss doesn't rely on colour */
            tgtVals && layers.length === 1 && n <= 60 ? layers[0].upper.map(function (v, i) {
              if (v == null || tgtVals[i] == null) return null; var st = tgtStatus(v, { value: tgtVals[i], lower: props.targetLower, band: props.targetBand });
              return h("circle", { key: "tp" + i, cx: X(i), cy: Y(v), r: st === "ok" ? 3 : 4, fill: st === "ok" ? layers[0].s.color : "var(--surface)", stroke: layers[0].s.color, strokeWidth: 2, className: "bb-tgt-pt" });
            }) : null,
            n && lineLike ? layers.map(function (L) {
              var li = n - 1; while (li > 0 && L.upper[li] == null) li--;
              return L.upper[li] == null ? null : h("circle", { key: "e" + L.s.key, cx: X(li), cy: Y(L.upper[li]), r: 4, fill: L.s.color, className: "bb-dot" });
            }) : null
          ),
          gapOn && n <= 120 ? h("g", { className: "bb-gap-marks", "aria-hidden": true }, data.map(function (r, i) {
            var gm2 = r[gapKeys[0]], gl2 = r[gapKeys[1]]; if (gm2 == null || gl2 == null || gm2 <= gl2) return null;
            return h("circle", { key: "gx" + i, cx: X(i), cy: Y(gm2), r: 4, className: "bb-gap-pt" });
          })) : null,
          /* Detail view: a dot on every point and the highest and lowest values written on the chart */
          (props.markers || props.detail) && n > 1 && n <= 120 ? h("g", { className: "bb-chart-markers", "aria-hidden": true }, layers.map(function (L) {
            return L.upper.map(function (v, i) { return v == null ? null : h("circle", { key: L.s.key + i, cx: X(i), cy: Y(v), r: n > 60 ? 2.25 : 3, fill: L.s.color, className: "bb-dot bb-dot-sm" }); });
          })) : null,
          props.detail && n > 2 && layers.length ? (function () {
            var L = layers[0], hiI = -1, loI = -1;
            L.upper.forEach(function (v, i) { if (v == null) return; if (hiI < 0 || v > L.upper[hiI]) hiI = i; if (loI < 0 || v < L.upper[loI]) loI = i; });
            if (hiI < 0 || hiI === loI) return null;
            function anchor(i) { var x = X(i); return x < mL + 30 ? "start" : x > mL + pw - 30 ? "end" : "middle"; }
            return h("g", { className: "bb-chart-extremes" },
              h("text", { x: X(hiI), y: Y(L.upper[hiI]) - 10, textAnchor: anchor(hiI), className: "bb-chart-extreme" }, "Highest " + valFmt(L.upper[hiI])),
              h("text", { x: X(loI), y: Math.min(mT + ph - 4, Y(L.upper[loI]) + 20), textAnchor: anchor(loI), className: "bb-chart-extreme" }, "Lowest " + valFmt(L.upper[loI])));
          })() : null,
          ends.map(function (e) { return h("text", { key: e.label, x: mL + pw + 10, y: e.y, dy: "0.32em", className: "bb-endlabel" }, e.label); }),
          idx != null ? h("g", null,
            h("line", { x1: X(idx), x2: X(idx), y1: mT, y2: mT + ph, className: "bb-crosshair" }),
            layers.map(function (L) {
              var v = L.upper[idx]; if (v == null) return null;
              return h("circle", { key: "h" + L.s.key, cx: X(idx), cy: Y(v), r: 4.5, fill: L.s.color, className: "bb-dot" });
            })) : null
        ) : null,
        h(Tip, { show: idx != null && W, x: idx != null ? X(idx) : 0, y: mT, width: W, title: idx != null && data[idx] ? xFmt(data[idx][xKey]) : "", rows: tipRows })
      )
    );
  }

  /* ---------- BarChart: columns or bars, grouped or stacked ---------- */
  function barPath(x, y, w, hgt, horizontal, round) {
    if (w <= 0 || hgt <= 0) return "";
    var r = round ? Math.min(4, horizontal ? hgt / 2 : w / 2, horizontal ? w : hgt) : 0;
    if (!horizontal) {
      return "M" + x + " " + (y + hgt) + "V" + (y + r) + "Q" + x + " " + y + " " + (x + r) + " " + y + "H" + (x + w - r) + "Q" + (x + w) + " " + y + " " + (x + w) + " " + (y + r) + "V" + (y + hgt) + "Z";
    }
    return "M" + x + " " + y + "H" + (x + w - r) + "Q" + (x + w) + " " + y + " " + (x + w) + " " + (y + r) + "V" + (y + hgt - r) + "Q" + (x + w) + " " + (y + hgt) + " " + (x + w - r) + " " + (y + hgt) + "H" + x + "Z";
  }

  function BarChart(props) {
    var React = R();
    var sheenId = useId("bb-sheen");
    var data = props.data || [], xKey = props.x || "x";
    var series = props.series || [];
    var horizontal = props.layout === "horizontal";
    var stacked = !!props.stacked && series.length > 1;
    var hid = useHidden(series), hidden = hid[0];
    var tween = useTween(JSON.stringify([data, Object.keys(hidden).filter(function (k) { return hidden[k]; })]));
    var wm = useWidth(), wrapRef = wm[0], W = wm[1];
    var hov = React.useState(null), idx = hov[0], setIdx = hov[1];
    var vis = series.map(function (s, i) { return Object.assign({ color: seriesColor(s, i) }, s); }).filter(function (s) { return !hidden[s.key]; });
    var n = data.length, m = vis.length;
    var maxV = 0;
    data.forEach(function (row) {
      if (stacked) maxV = Math.max(maxV, vis.reduce(function (a, s) { return a + (row[s.key] || 0); }, 0));
      else vis.forEach(function (s) { maxV = Math.max(maxV, row[s.key] || 0); });
      if (props.targetKey && row[props.targetKey] != null) maxV = Math.max(maxV, row[props.targetKey]);
    });
    var vt = niceTicks(0, maxV || 1, props.ticks || 4), v1 = vt[vt.length - 1];
    var compact = v1 >= 10000;
    var tFmt = props.tickFormat || function (v) { return fmtNum(v, compact); };
    var valFmt = props.valueFormat || function (v) { return fmtNum(v, false); };
    var xFmt = props.xFormat || function (v) { return v; };
    /* valueLabelsEach writes a figure at the end of every bar, not only the total (grouped bars, bars with last period). */
    var each = !!props.valueLabelsEach && !stacked && m > 1;
    var showValues = each || (props.valueLabels !== undefined ? props.valueLabels : (n <= (props.detail ? 40 : 12) && (m === 1 || stacked)));
    var catW = Math.max.apply(null, data.map(function (r) { return textW(xFmt(r[xKey]), horizontal ? 13 : 12); }).concat([10]));
    var H, band, mL, mR, mT, mB, pw, ph;
    if (horizontal) {
      band = props.bandSize || 36;
      mL = Math.min(180, catW + 12); mR = showValues ? (props.targetKey && props.targetGap ? 150 : 56) : 16; mT = props.targetKey ? 22 : 4; mB = 24;
      H = mT + mB + band * n; pw = Math.max(10, W - mL - mR); ph = band * n;
    } else {
      H = props.height || 240; mT = showValues ? 20 : 8; mB = 28;
      mL = Math.max.apply(null, vt.map(function (t) { return textW(tFmt(t)); })) + 12; mR = 8;
      pw = Math.max(10, W - mL - mR); ph = H - mT - mB; band = pw / Math.max(1, n);
    }
    function V(v) { return (v / v1) * (horizontal ? pw : ph); }
    var groupSpan = band * (stacked || m === 1 ? 0.6 : 0.75);
    /* flush: bars fill their band with a 2px gap, for a histogram whose bands follow on from each other. */
    var thick = props.flush && m === 1 ? Math.max(2, band - 2) : Math.max(2, Math.min(24, stacked || m === 1 ? groupSpan : (groupSpan - (m - 1) * 2) / m));
    var GAP = 2;
    var marks = [], labels = [];
    data.forEach(function (row, i) {
      var c0 = (horizontal ? mT : mL) + i * band;
      var groupW = stacked || m === 1 ? thick : m * thick + (m - 1) * GAP;
      var start = c0 + (band - groupW) / 2;
      var run = 0;
      vis.forEach(function (s, j) {
        var v = row[s.key] || 0; if (v <= 0) return;
        var len = V(v), off = stacked ? V(run) : 0;
        var isTop = !stacked || vis.slice(j + 1).every(function (t) { return !(row[t.key] > 0); });
        var segLen = stacked && !isTop ? Math.max(0, len - GAP) : len;
        var pos = stacked ? start : start + j * (thick + GAP);
        var d = horizontal
          ? barPath(mL + off, pos, segLen, thick, true, isTop)
          : barPath(pos, mT + ph - off - len + (stacked && !isTop ? GAP : 0), thick, segLen, false, isTop);
        marks.push(h("path", { key: i + "-" + s.key, d: d, fill: s.color, opacity: s.opacity, className: cx(horizontal ? "bb-bar-h" : "bb-bar", idx != null && idx !== i && "bb-bar-dim", idx === i && "bb-bar-on") }));
        marks.push(h("path", { key: "s" + i + "-" + s.key, d: d, fill: "url(#" + sheenId + ")", opacity: s.opacity, className: cx("bb-sheen", horizontal ? "bb-sheen-h" : "bb-sheen-v", idx != null && idx !== i && "bb-bar-dim"), "aria-hidden": true }));
        if (each) labels.push(horizontal
          ? h("text", { key: "v" + i + s.key, x: mL + len + 6, y: pos + thick / 2, dy: "0.32em", className: cx("bb-vlabel", s.muted && "bb-vlabel-muted", s.strong && "bb-vlabel-strong") }, valFmt(v))
          : h("text", { key: "v" + i + s.key, x: pos + thick / 2, y: mT + ph - len - 5, textAnchor: "middle", className: cx("bb-vlabel", s.muted && "bb-vlabel-muted", s.strong && "bb-vlabel-strong") }, valFmt(v)));
        run += v;
      });
      if (showValues && !each) {
        var total = stacked ? run : (row[vis[0] && vis[0].key] || 0);
        if (vis.length) labels.push(horizontal
          ? h("text", { key: "v" + i, x: mL + V(total) + 6, y: start + thick / 2, dy: "0.32em", className: "bb-vlabel" }, valFmt(total))
          : h("text", { key: "v" + i, x: start + groupW / 2, y: mT + ph - V(total) - 6, textAnchor: "middle", className: "bb-vlabel" }, valFmt(total)));
      }
    });
    var tgtMarks = null;
    if (props.targetKey && !stacked) {
      var tv = data.map(function (r) { return r[props.targetKey]; }), one = tv.every(function (x) { return x != null && x === tv[0]; });
      tgtMarks = [];
      if (one) {
        var p0 = V(tv[0]);
        tgtMarks.push(horizontal ? h("line", { key: "tl", x1: mL + p0, x2: mL + p0, y1: mT - 2, y2: mT + ph, className: "bb-tgt-line" }) : h("line", { key: "tl", x1: mL, x2: mL + pw, y1: mT + ph - p0, y2: mT + ph - p0, className: "bb-tgt-line" }));
        tgtMarks.push(horizontal ? h("text", { key: "tt", x: mL + p0, y: mT - 6, textAnchor: p0 > pw - 60 ? "end" : "middle", className: "bb-tgt-label" }, "Target " + valFmt(tv[0])) : h("text", { key: "tt", x: mL + pw, y: mT + ph - p0 - 6, textAnchor: "end", className: "bb-tgt-label" }, "Target " + valFmt(tv[0])));
      } else tv.forEach(function (t, i) {
        if (t == null) return; var c0 = (horizontal ? mT : mL) + i * band, pT = V(t);
        tgtMarks.push(horizontal ? h("line", { key: "tm" + i, x1: mL + pT, x2: mL + pT, y1: c0 + 3, y2: c0 + band - 3, className: "bb-tgt-mark" }) : h("line", { key: "tm" + i, x1: c0 + 3, x2: c0 + band - 3, y1: mT + ph - pT, y2: mT + ph - pT, className: "bb-tgt-mark" }));
      });
      /* each bar's gap to its target, in words */
      if (horizontal && props.targetGap && m === 1 && showValues) data.forEach(function (r, i) {
        var t = r[props.targetKey], v = r[vis[0] && vis[0].key]; if (t == null || v == null) return;
        var c0 = mT + i * band, gw = thick, st0 = c0 + (band - gw) / 2;
        labels.push(h("text", { key: "g" + i, x: mL + Math.max(V(v), V(t)) + 6 + textW(valFmt(v)) + 8, y: st0 + thick / 2, dy: "0.32em", className: "bb-tgt-gap" }, props.targetGap(v, t)));
      });
    }
    var maxXL = catW;
    var step = horizontal ? 1 : Math.max(1, Math.ceil(n / Math.max(1, Math.floor(pw / (maxXL + 12)))));
    function onKey(e) {
      if (e.key === "Enter" && props.onSelect && idx != null) { props.onSelect(idx, vis.length === 1 ? vis[0].key : null); return; }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { setIdx(idx == null ? 0 : Math.min(n - 1, idx + 1)); e.preventDefault(); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { setIdx(idx == null ? n - 1 : Math.max(0, idx - 1)); e.preventDefault(); }
      if (e.key === "Escape") setIdx(null);
    }
    var tipRows = [];
    if (idx != null && data[idx]) {
      vis.forEach(function (s) { tipRows.push({ kind: "box", color: s.color, value: valFmt(data[idx][s.key] || 0), label: s.label }); });
      if (stacked && m > 1) tipRows.push({ color: "transparent", value: valFmt(vis.reduce(function (a, s) { return a + (data[idx][s.key] || 0); }, 0)), label: "Total" });
      if (props.targetKey && data[idx][props.targetKey] != null) { var bv = vis[0] ? data[idx][vis[0].key] : null, bst = bv == null ? null : tgtStatus(bv, { value: data[idx][props.targetKey], lower: props.targetLower, band: props.targetBand });
        tipRows.push({ color: "var(--ink-muted)", value: valFmt(data[idx][props.targetKey]), label: "Target" + (bst ? " · " + TGT_WORD[bst] : "") }); }
    }
    var tipPos = idx == null ? { x: 0, y: 0 } : horizontal ? { x: mL + pw * 0.5, y: mT + idx * band + band } : { x: mL + (idx + 0.5) * band, y: mT };
    return h("div", { className: cx("bb-chart", props.className) },
      series.length >= 2 ? h(ChartLegend, { items: series.map(function (s, i) { return { key: s.key, label: s.label, color: s.color || seriesColor(s, i), opacity: s.opacity, kind: "box" }; }), hidden: hidden, onToggle: hid[1] }) : null,
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H } },
        W ? h("svg", {
          width: W, height: H, role: "img", tabIndex: 0, className: cx("bb-chart-svg", tween && "bb-tween"), onKeyDown: onKey, onBlur: function () { setIdx(null); },
          onPointerLeave: function () { setIdx(null); },
          "aria-label": props.ariaLabel || "Bar chart. Use the table view for exact values; arrow keys step through bars."
        },
          vt.map(function (t) {
            return horizontal
              ? h("g", { key: t }, h("line", { x1: mL + V(t), x2: mL + V(t), y1: mT, y2: mT + ph, className: t === 0 ? "bb-axis" : "bb-grid" }),
                  h("text", { x: mL + V(t), y: H - 6, textAnchor: t === 0 ? "start" : "middle", className: "bb-tick" }, tFmt(t)))
              : h("g", { key: t }, h("line", { x1: mL, x2: mL + pw, y1: mT + ph - V(t), y2: mT + ph - V(t), className: t === 0 ? "bb-axis" : "bb-grid" }),
                  h("text", { x: mL - 8, y: mT + ph - V(t), dy: "0.32em", textAnchor: "end", className: "bb-tick" }, tFmt(t)));
          }),
          idx != null ? h("rect", { className: "bb-band-hover", x: horizontal ? 0 : mL + idx * band, y: horizontal ? mT + idx * band : mT, width: horizontal ? W : band, height: horizontal ? band : ph }) : null,
          data.map(function (r, i) {
            if (horizontal) return h("text", { key: "c" + i, x: mL - 10, y: mT + (i + 0.5) * band, dy: "0.32em", textAnchor: "end", className: "bb-tick bb-tick-cat" }, xFmt(r[xKey]));
            if (i % step !== 0) return null;
            return h("text", { key: "c" + i, x: mL + (i + 0.5) * band, y: H - 8, textAnchor: "middle", className: "bb-tick" }, xFmt(r[xKey]));
          }),
          h("defs", null, h("linearGradient", { id: sheenId, x1: 0, y1: 0, x2: horizontal ? 0 : 1, y2: horizontal ? 1 : 0 },
            h("stop", { offset: "0", stopColor: "#ffffff", stopOpacity: 0.24 }), h("stop", { offset: "0.45", stopColor: "#ffffff", stopOpacity: 0 }), h("stop", { offset: "1", stopColor: "#000000", stopOpacity: 0.1 }))),
          h("g", { className: "bb-chart-draw" }, marks),
          tgtMarks,
          labels,
          data.map(function (r, i) {
            return h("rect", {
              key: "hit" + i, className: "bb-hit",
              x: horizontal ? 0 : mL + i * band, y: horizontal ? mT + i * band : mT, width: horizontal ? W : band, height: horizontal ? band : ph,
              onPointerEnter: function () { setIdx(i); },
              style: props.onSelect ? { cursor: "pointer" } : undefined,
              onClick: props.onSelect ? function (e) {
                var row = data[i], key = vis.length === 1 ? vis[0].key : null;
                if (vis.length > 1) {
                  var box = e.currentTarget.ownerSVGElement.getBoundingClientRect();
                  if (stacked) {
                    var at = horizontal ? e.clientX - box.left - mL : mT + ph - (e.clientY - box.top), run2 = 0;
                    vis.forEach(function (sx) { var v2 = row[sx.key] || 0; if (!key && v2 > 0 && at <= V(run2 + v2)) key = sx.key; run2 += v2; });
                    if (!key) { var lastOn = vis.filter(function (sx) { return row[sx.key] > 0; }).pop(); key = lastOn && lastOn.key; }
                  } else {
                    var c0 = (horizontal ? mT : mL) + i * band, gw = m * thick + (m - 1) * GAP, st0 = c0 + (band - gw) / 2;
                    var along = horizontal ? e.clientY - box.top : e.clientX - box.left;
                    var j2 = Math.max(0, Math.min(m - 1, Math.floor((along - st0) / (thick + GAP)))); key = vis[j2].key;
                  }
                }
                props.onSelect(i, key);
              } : undefined
            });
          })
        ) : null,
        h(Tip, { show: idx != null && W, x: tipPos.x, y: tipPos.y, width: W, title: idx != null && data[idx] ? xFmt(data[idx][xKey]) : "", rows: tipRows })
      )
    );
  }

  /* ---------- Sparkline ---------- */
  function Sparkline(props) {
    var vals = props.data || [];
    var wm = useWidth(), ref = wm[0], W = wm[1];
    var H = props.height || 32;
    var nums = vals.filter(function (v) { return v != null; });
    var mn = Math.min.apply(null, nums), mx = Math.max.apply(null, nums);
    if (mx === mn) { mx = mn + 1; }
    function X(i) { return 4 + (vals.length <= 1 ? 0 : i * (W - 8) / (vals.length - 1)); }
    function Y(v) { return 4 + (H - 8) - (v - mn) / (mx - mn) * (H - 8); }
    var d = vals.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); }).join("");
    var last = vals.length - 1;
    return h("div", { className: cx("bb-spark", props.className), ref: ref, style: { height: H }, "aria-hidden": true },
      W && vals.length ? h("svg", { width: W, height: H },
        vals.length > 1 ? h("path", { d: d + "L" + X(last).toFixed(1) + " " + (H - 1) + "L" + X(0).toFixed(1) + " " + (H - 1) + "Z", className: "bb-spark-area" }) : null,
        h("path", { d: d, className: "bb-spark-line" }),
        h("circle", { cx: X(last), cy: Y(vals[last]), r: 3.5, className: "bb-dot bb-spark-dot" })) : null);
  }

  /* ---------- Meter ---------- */
  function Meter(props) {
    var max = props.max || 100, v = Math.max(0, Math.min(props.value || 0, max));
    var pct = v / max * 100;
    var tone = props.tone || "primary";
    var unit = props.unit ? (/^[A-Za-z]/.test(props.unit) ? " " + props.unit : props.unit) : "";
    var valFmt = props.valueFormat || function (x) { return fmtNum(x, false); };
    return h("div", { className: cx("bb-meter", "bb-meter-" + tone, props.className) },
      h("div", { className: "bb-meter-head" },
        h("span", { className: "bb-meter-label" }, props.label),
        h("span", { className: "bb-meter-value" }, h("strong", null, valFmt(props.value) + unit), props.showMax !== false ? " / " + valFmt(max) + unit : null)),
      h("div", {
        className: "bb-meter-track", role: "meter", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": props.value,
        "aria-label": props.label, "aria-valuetext": valFmt(props.value) + unit + " of " + valFmt(max) + unit + (props.status ? ", " + props.status : "")
      },
        h("span", { className: "bb-meter-fill", style: { width: pct + "%" } }),
        props.target != null ? h("span", { className: "bb-meter-target", style: { left: Math.min(100, props.target / max * 100) + "%" }, title: "Target " + valFmt(props.target) + unit }) : null),
      (props.status || props.hint || props.target != null) ? h("div", { className: "bb-meter-foot" },
        props.status ? h("span", { className: cx("bb-meter-status", "bb-tone-text-" + (tone === "primary" ? "success" : tone)) }, h(Icon, { name: tone === "danger" || tone === "warning" ? "alert" : "check", size: 14 }), props.status) : null,
        props.target != null ? h("span", null, "Target " + valFmt(props.target) + unit) : null,
        props.hint ? h("span", null, props.hint) : null) : null
    );
  }

  /* ---------- Heatmap ---------- */
  function Heatmap(props) {
    var React = R();
    var rows = props.rows || [], cols = props.cols || [], vals = props.data || [];
    var wm = useWidth(), wrapRef = wm[0], W = wm[1];
    var hov = React.useState(null), cell = hov[0], setCell = hov[1];
    var all = []; vals.forEach(function (r) { (r || []).forEach(function (v) { if (v != null) all.push(v); }); });
    var mn = props.min != null ? props.min : Math.min.apply(null, all), mx = props.max != null ? props.max : Math.max.apply(null, all);
    if (!isFinite(mn)) { mn = 0; mx = 1; } if (mx === mn) mx = mn + 1;
    var valFmt = props.valueFormat || function (v) { return fmtNum(v, false); };
    function step(v) { return Math.max(1, Math.min(7, 1 + Math.floor((v - mn) / (mx - mn) * 7 - 1e-9))); }
    var labW = Math.max.apply(null, rows.map(function (r) { return textW(r, 13); }).concat([10])) + 14;
    var ch = props.cellHeight || 28, top = 22;
    var cw = Math.max(8, (W - labW) / Math.max(1, cols.length));
    var H = top + rows.length * ch;
    var showVals = props.showValues !== false && cw >= 36;
    var colStep = Math.max(1, Math.ceil(cols.length / Math.max(1, Math.floor((W - labW) / (Math.max.apply(null, cols.map(function (c) { return textW(c); }).concat([10])) + 8)))));
    return h("div", { className: cx("bb-chart", "bb-heatmap", props.className) },
      h("div", { className: "bb-chart-plot", ref: wrapRef, style: { height: H } },
        W ? h("svg", { width: W, height: H, role: "img", "aria-label": props.ariaLabel || "Heatmap. Use the table view for exact values." },
          cols.map(function (c, j) { return j % colStep ? null : h("text", { key: "c" + j, x: labW + (j + 0.5) * cw, y: 12, textAnchor: "middle", className: "bb-tick" }, c); }),
          rows.map(function (r, i) {
            return h("g", { key: "r" + i },
              h("text", { x: labW - 10, y: top + (i + 0.5) * ch, dy: "0.32em", textAnchor: "end", className: "bb-tick bb-tick-cat" }, r),
              cols.map(function (c, j) {
                var v = vals[i] && vals[i][j];
                var s = v == null ? 0 : step(v);
                return h("g", { key: j, onPointerEnter: function () { setCell({ i: i, j: j }); }, onPointerLeave: function () { setCell(null); },
                    onClick: props.onSelect && v != null ? function () { props.onSelect(i, j); } : undefined, style: props.onSelect && v != null ? { cursor: "pointer" } : undefined },
                  h("rect", {
                    x: labW + j * cw + 1, y: top + i * ch + 1, width: Math.max(1, cw - 2), height: ch - 2, rx: 2,
                    fill: v == null ? "var(--surface-sunken)" : "var(--heat-" + s + ")",
                    className: cx("bb-heat-cell", cell && cell.i === i && cell.j === j && "bb-heat-on")
                  }),
                  showVals && v != null ? h("text", { x: labW + (j + 0.5) * cw, y: top + (i + 0.5) * ch, dy: "0.32em", textAnchor: "middle", className: "bb-heat-label", "data-step": s }, valFmt(v)) : null);
              }));
          })
        ) : null,
        cell ? h(Tip, {
          show: true, x: labW + (cell.j + 0.5) * cw, y: top + (cell.i + 1) * ch, width: W,
          title: rows[cell.i] + ", " + cols[cell.j],
          rows: [{ kind: "box", color: vals[cell.i][cell.j] == null ? "var(--surface-sunken)" : "var(--heat-" + step(vals[cell.i][cell.j]) + ")", value: vals[cell.i][cell.j] == null ? "No data" : valFmt(vals[cell.i][cell.j]), label: props.valueLabel || "" }]
        }) : null),
      h("div", { className: "bb-scale" },
        h("span", null, valFmt(mn)),
        [1, 2, 3, 4, 5, 6, 7].map(function (s) { return h("span", { key: s, className: "bb-scale-step", style: { background: "var(--heat-" + s + ")" } }); }),
        h("span", null, valFmt(mx)),
        props.valueLabel ? h("span", { className: "bb-scale-label" }, props.valueLabel) : null)
    );
  }

  /* ================= Part of a whole ================= */
  function foldParts(parts, max) {
    var list = (parts || []).filter(function (p) { return p.value > 0; }).map(function (p, i) { return Object.assign({ slot: p.slot || (i + 1) }, p); });
    if (list.length <= max) return list;
    var keep = list.slice(0, max - 1), rest = list.slice(max - 1);
    keep.push({ key: "__other", label: "Other (" + rest.length + ")", value: rest.reduce(function (a, p) { return a + p.value; }, 0), slot: "other", members: rest });
    return keep;
  }
  function pctText(v, total) {
    var p = total ? v / total * 100 : 0;
    return (p > 0 && p < 1 ? "<1" : FMT.format(Math.round(p))) + "%";
  }
  function partColor(p) { return p.slot === "other" ? "var(--chart-other)" : "var(--chart-" + p.slot + ")"; }

  function SplitBar(props) {
    var React = R();
    var parts = foldParts(props.parts, props.max || 6);
    var total = parts.reduce(function (a, p) { return a + p.value; }, 0);
    var wm = useWidth(), ref = wm[0], W = wm[1];
    var hov = React.useState(null);
    var thin = props.size === "thin";
    var valFmt = props.valueFormat || function (v) { return fmtNum(v, false); };
    var gap = 2, avail = Math.max(0, W - gap * (parts.length - 1));
    var tip = hov[0] != null ? parts[hov[0]] : null;
    var x = 0;
    return h("figure", { className: cx("bb-split", thin && "bb-split-thin", props.className), "aria-label": props.label },
      props.label || props.totalLabel ? h("figcaption", { className: "bb-split-head" },
        props.label ? h("span", { className: "bb-split-title" }, props.label) : null,
        h("span", { className: "bb-split-total" }, (props.totalLabel ? props.totalLabel + " " : "") + valFmt(total))) : null,
      h("div", { className: "bb-split-track", ref: ref, onPointerLeave: function () { hov[1](null); } },
        W ? parts.map(function (p, i) {
          var w = total ? avail * p.value / total : 0;
          var left = x; x += w + gap;
          var label = pctText(p.value, total);
          var fits = !thin && w >= textW(label, 12) + 16;
          return h("div", {
            key: p.key || i, className: cx("bb-split-part", "bb-on-" + p.slot, hov[0] === i && "bb-split-on"), tabIndex: 0, role: "img",
            "aria-label": p.label + ": " + valFmt(p.value) + ", " + label,
            style: { left: left, width: Math.max(1, w), background: partColor(p), animationDelay: (i * 40) + "ms" },
            onPointerEnter: function () { hov[1](i); }, onFocus: function () { hov[1](i); }, onBlur: function () { hov[1](null); },
            onClick: props.onSelect ? function () { props.onSelect(p.key, i); } : undefined,
            onKeyDown: props.onSelect ? function (e) { if (e.key === "Enter") props.onSelect(p.key, i); } : undefined
          }, fits ? label : null);
        }) : null,
        tip ? h(Tip, { show: true, x: (function () { var a = 0; for (var k = 0; k < hov[0]; k++) a += avail * parts[k].value / total + gap; return a + avail * tip.value / total / 2; })(), y: thin ? 14 : 34, width: W, title: tip.label,
          rows: [{ kind: "box", color: partColor(tip), value: valFmt(tip.value), label: pctText(tip.value, total) }].concat((tip.members || []).map(function (m) { return { color: "transparent", value: valFmt(m.value), label: m.label }; })) }) : null),
      props.legend !== false ? h("ul", { className: "bb-split-legend" }, parts.map(function (p, i) {
        return h("li", { key: p.key || i, className: "bb-legend-item" },
          h("span", { className: "bb-key-box", style: { background: partColor(p) } }),
          h("span", null, p.label),
          h("span", { className: "bb-split-legend-val" }, valFmt(p.value) + (thin || props.showPercentInLegend ? " · " + pctText(p.value, total) : "")));
      })) : null);
  }

  function DonutChart(props) {
    var React = R();
    var parts = foldParts(props.parts, Math.min(props.max || 5, 5));
    var total = parts.reduce(function (a, p) { return a + p.value; }, 0);
    var hov = React.useState(null);
    var size = props.size || 180, r = size / 2, ring = props.thickness || Math.round(size * 0.16);
    var r0 = r - ring - 4, r1 = r - 4;
    var valFmt = props.valueFormat || function (v) { return fmtNum(v, false); };
    function arc(a0, a1, ri, ro) {
      var big = a1 - a0 > Math.PI ? 1 : 0;
      function pt(rr, a) { return (r + rr * Math.sin(a)).toFixed(2) + " " + (r - rr * Math.cos(a)).toFixed(2); }
      if (a1 - a0 >= Math.PI * 2 - 1e-6) {
        return "M" + pt(ro, 0) + "A" + ro + " " + ro + " 0 1 1 " + pt(ro, Math.PI) + "A" + ro + " " + ro + " 0 1 1 " + pt(ro, 0) + "Z" +
          "M" + pt(ri, 0) + "A" + ri + " " + ri + " 0 1 0 " + pt(ri, Math.PI) + "A" + ri + " " + ri + " 0 1 0 " + pt(ri, 0) + "Z";
      }
      return "M" + pt(ro, a0) + "A" + ro + " " + ro + " 0 " + big + " 1 " + pt(ro, a1) + "L" + pt(ri, a1) + "A" + ri + " " + ri + " 0 " + big + " 0 " + pt(ri, a0) + "Z";
    }
    var a = 0, gapA = parts.length > 1 ? 2 / r1 : 0;
    var slices = parts.map(function (p) {
      var span = total ? p.value / total * Math.PI * 2 : 0;
      var s = { p: p, a0: a + gapA / 2, a1: a + span - gapA / 2 }; a += span; return s;
    });
    var cur = hov[0] != null ? parts[hov[0]] : null;
    return h("figure", { className: cx("bb-donut", props.className), "aria-label": props.label },
      h("div", { className: "bb-donut-chart", style: { width: size, height: size } },
        h("svg", { width: size, height: size, viewBox: "0 0 " + size + " " + size, role: "img", "aria-label": (props.label ? props.label + ". " : "") + parts.map(function (p) { return p.label + " " + pctText(p.value, total); }).join(", ") },
          slices.map(function (s, i) {
            var on = hov[0] === i;
            return h("path", {
              key: s.p.key || i, d: arc(s.a0, Math.max(s.a0 + 0.001, s.a1), r0, on ? r1 + 4 : r1), fill: partColor(s.p),
              className: cx("bb-donut-slice", hov[0] != null && !on && "bb-donut-dim", on && "bb-donut-on"), tabIndex: 0,
              "aria-label": s.p.label + ": " + valFmt(s.p.value) + ", " + pctText(s.p.value, total),
              onPointerEnter: function () { hov[1](i); }, onPointerLeave: function () { hov[1](null); }, onFocus: function () { hov[1](i); }, onBlur: function () { hov[1](null); },
              onClick: props.onSelect ? function () { props.onSelect(s.p.key, i); } : undefined, style: props.onSelect ? { cursor: "pointer" } : undefined,
              onKeyDown: props.onSelect ? function (e) { if (e.key === "Enter") props.onSelect(s.p.key, i); } : undefined
            });
          })),
        h("div", { className: "bb-donut-centre", "aria-hidden": true },
          h("span", { className: "bb-donut-value" }, cur ? pctText(cur.value, total) : valFmt(total)),
          h("span", { className: "bb-donut-label" }, cur ? cur.label : (props.totalLabel || "Total")))),
      h("ul", { className: "bb-donut-legend" }, parts.map(function (p, i) {
        return h("li", { key: p.key || i, className: cx("bb-donut-row", hov[0] === i && "bb-donut-row-on"), onPointerEnter: function () { hov[1](i); }, onPointerLeave: function () { hov[1](null); } },
          h("span", { className: "bb-key-box", style: { background: partColor(p) } }),
          h("span", { className: "bb-donut-name" }, p.label),
          h("span", { className: "bb-donut-pct" }, pctText(p.value, total)),
          h("span", { className: "bb-donut-val" }, valFmt(p.value)));
      })));
  }

  /* ---------- CSV ---------- */
  function csvCell(v) {
    if (v == null) return "";
    var s = String(v);
    if (/^[=+\-@\t\r]/.test(s) && isNaN(Number(s))) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCSV(rows, columns) {
    var cols = columns || Object.keys(rows[0] || {}).map(function (k) { return { key: k, label: k }; });
    var head = cols.map(function (c) { return csvCell(typeof c.label === "string" ? c.label : c.key); }).join(",");
    var body = rows.map(function (r) { return cols.map(function (c) { return csvCell(c.csv ? c.csv(r) : r[c.key]); }).join(","); });
    return [head].concat(body).join("\r\n");
  }
  function downloadCSV(filename, rows, columns) {
    var blob = new Blob(["﻿" + toCSV(rows, columns)], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = /\.csv$/i.test(filename || "") ? filename : (filename || "export") + ".csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ---------- SegmentedControl ---------- */
  function SegmentedControl(props) {
    var opts = (props.options || []).map(norm);
    return h("div", { className: cx("bb-seg", props.className), role: "radiogroup", "aria-label": props.label },
      opts.map(function (o) {
        var on = o.value === props.value;
        return h("button", {
          key: o.value, type: "button", role: "radio", "aria-checked": on, className: cx("bb-seg-btn", on && "bb-seg-on"),
          title: o.icon && !o.showLabel ? o.label : undefined,
          "aria-label": o.icon && !o.showLabel ? o.label : undefined,
          onClick: function () { if (props.onChange) props.onChange(o.value); }
        }, o.icon ? h(Icon, { name: o.icon, size: 16 }) : null, !o.icon || o.showLabel ? o.label : null);
      }));
  }

  /* ---------- ChartCard: title, chart/table toggle, CSV export, refetch hold ---------- */
  /* Highest, lowest, average (and total where the column totals) for the full-screen detail view */
  function chartStats(data, columns, totals, key) {
    if (!data || data.length < 2 || !columns || columns.length < 2) return null;
    var labelCol = columns[0];
    var col = key ? columns.find(function (c) { return c.key === key; }) : columns.slice(1).find(function (c) { return data.some(function (r) { return typeof r[c.key] === "number"; }); });
    if (!col) return null;
    var vals = data.map(function (r) { return { r: r, v: r[col.key] }; }).filter(function (x) { return typeof x.v === "number" && isFinite(x.v); });
    if (vals.length < 2) return null;
    var fmt = col.format ? function (v) { return col.format(v); } : function (v) { return fmtNum(v, false); };
    var lab = function (r) { var x = r[labelCol.key]; return labelCol.format ? labelCol.format(x) : x; };
    var hi = vals[0], lo = vals[0], sum = 0;
    vals.forEach(function (x) { if (x.v > hi.v) hi = x; if (x.v < lo.v) lo = x; sum += x.v; });
    var per = typeof labelCol.label === "string" ? "Per " + labelCol.label.toLowerCase() : "Each";
    var items = [];
    if (totals && totals[col.key] === "sum") items.push({ label: "Total", value: fmt(sum), sub: vals.length + " " + (typeof labelCol.label === "string" ? labelCol.label.toLowerCase() + (vals.length === 1 ? "" : "s") : "rows") });
    var whole = vals.every(function (x) { return Math.round(x.v) === x.v; });
    items.push({ label: "Average", value: fmt(whole ? Math.round(sum / vals.length * 10) / 10 : Math.round(sum / vals.length * 100) / 100), sub: per });
    items.push({ label: "Highest", value: fmt(hi.v), sub: lab(hi.r) });
    items.push({ label: "Lowest", value: fmt(lo.v), sub: lab(lo.r) });
    return { label: col.label, items: items };
  }
  function ChartCard(props) {
    var React = R();
    var view = React.useState("chart");
    var mode = React.useState("both");
    var full = useFullscreen(props.fullscreenOpen, props.onFullscreenChange);
    var fs = full[0];
    var cardRef = React.useRef(null), backRef = React.useRef(null);
    React.useEffect(function () {
      if (!fs) return;
      backRef.current = document.activeElement;
      if (cardRef.current) cardRef.current.focus({ preventScroll: true });
      return function () { var b = backRef.current; if (b && b.focus && document.body.contains(b)) b.focus({ preventScroll: true }); };
    }, [fs]);
    var reveal = useReveal(props.loading);
    var hasTable = !!(props.data && props.columns);
    var child = props.children;
    function sized(hgt) {
      if (!React.isValidElement(child)) return child;
      var extra = { height: hgt };
      if (typeof child.type === "function") { extra.detail = true; if (child.props.bandSize) extra.bandSize = Math.max(child.props.bandSize, 36); }
      return React.cloneElement(child, extra);
    }
    function table(maxHeight, density) {
      return h(Table, { columns: props.columns, rows: props.data, rowKey: props.rowKey || (props.columns[0] && props.columns[0].key), density: density || "sm", className: "bb-chartcard-table", fullscreen: false, totals: props.totals, maxHeight: maxHeight });
    }
    var body;
    if (props.empty) body = h(EmptyState, { compact: true, icon: "chart", title: props.empty.title || "No data for this period" }, props.empty.body);
    else if (props.loading && !props.data) body = h(Skeleton, { height: props.skeletonHeight || 200, radius: 4 });
    else if (fs) {
      /* Full screen is a detail view: key figures, a big chart with point values, and the table under it */
      var stats = props.summary !== false && hasTable ? chartStats(props.data, props.columns, props.totals, props.summaryKey) : null;
      var showChart = !hasTable || mode[0] !== "table", showTable = hasTable && mode[0] !== "chart";
      var vh = typeof window !== "undefined" ? window.innerHeight : 800;
      var chartH = Math.max(280, Math.round((vh - (stats ? 330 : 250)) * (showTable ? 0.62 : 1)));
      body = h("div", { className: "bb-chartdetail" },
        stats ? h("dl", { className: "bb-chartstats", "aria-label": "Key figures" + (typeof stats.label === "string" ? " for " + stats.label.toLowerCase() : "") }, stats.items.map(function (it) {
          return h("div", { key: it.label, className: "bb-chartstat" }, h("dt", null, it.label), h("dd", null, it.value), it.sub != null ? h("p", { className: "bb-chartstat-sub" }, it.sub) : null);
        })) : null,
        showChart ? h("div", { className: "bb-chartdetail-chart" }, sized(chartH)) : null,
        showTable ? h("div", { className: "bb-chartdetail-table" }, table(undefined, "md")) : null);
    }
    else if (view[0] === "table" && hasTable) body = table(props.tableHeight || 320);
    else body = child;
    var toggle = !hasTable ? null
      : fs ? h(SegmentedControl, { label: "Show", value: mode[0], onChange: mode[1], options: [{ value: "both", label: "Chart and table", icon: "grid" }, { value: "chart", label: "Chart", icon: "chart" }, { value: "table", label: "Table", icon: "table" }] })
      : props.tableToggle === false ? null
      : h(SegmentedControl, { label: "View", value: view[0], onChange: view[1], options: [{ value: "chart", label: "Chart", icon: "chart" }, { value: "table", label: "Table", icon: "table" }] });
    return h("section", { ref: cardRef, tabIndex: fs ? -1 : undefined, className: cx("bb-card", "bb-chartcard", fs && "bb-fullscreen", props.className), role: fs ? "dialog" : undefined, "aria-modal": fs || undefined, "aria-label": fs && typeof props.title === "string" ? props.title : undefined },
      h("header", { className: "bb-card-head" },
        h("div", null,
          h("h3", { className: "bb-card-title" }, props.onTitleClick && !fs ? h("button", { type: "button", className: "bb-titlelink", onClick: props.onTitleClick }, props.title) : props.title, props.help ? h(InfoTip, { label: typeof props.title === "string" ? props.title : "this chart" }, props.help) : null),
          props.description ? h("p", { className: "bb-card-desc" }, props.description) : null),
        h("div", { className: "bb-card-actions" },
          props.actions,
          toggle,
          hasTable && props.exportName !== false ? h(IconButton, { icon: "download", label: "Download CSV", size: "sm", variant: "outline", onClick: function () { downloadCSV(props.exportName || props.title, props.data, props.columns); } }) : null,
          props.fullscreen !== false ? h(FullscreenButton, { on: fs, set: full[1] }) : null,
          props.menu && props.menu.length ? h(MenuButton, { items: props.menu, label: "More for " + (typeof props.title === "string" ? props.title : "this chart") }) : null)),
      h("div", { className: cx("bb-card-body", "bb-chartcard-body", props.loading && props.data && "bb-refetch", reveal && "bb-reveal"), "aria-busy": props.loading ? true : undefined }, body),
      props.footnote ? h("footer", { className: "bb-chartcard-note" }, props.footnote) : null
    );
  }
  /* A full-screen detail view for a chart that sits in a small card (metric cards, stat tiles) */
  function useChartDetail(detail, title) {
    var React = R(); var open = React.useState(false);
    if (!detail || !detail.chart) return [null, null];
    var name = detail.title || title;
    var button = h(IconButton, { icon: "maximize", label: "Open " + (typeof name === "string" ? name.toLowerCase() : "chart") + " in full screen", size: "sm", variant: "ghost", className: "bb-expand", onClick: function () { open[1](true); } });
    var overlay = open[0] ? h(ChartCard, { title: name, description: detail.description, help: detail.help, data: detail.data, columns: detail.columns, totals: detail.totals, rowKey: detail.rowKey, exportName: detail.exportName, summaryKey: detail.summaryKey, className: "bb-chartcard-overlay",
      fullscreenOpen: true, onFullscreenChange: function (v) { if (!v) open[1](false); } }, detail.chart) : null;
    return [button, overlay];
  }

  /* ---------- Date range ---------- */
  var DAY = 86400000;
  function startOfDay(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  var PRESETS = [
    { value: "today", label: "Today" },
    { value: "yesterday", label: "Yesterday" },
    { value: "7d", label: "Last 7 days" },
    { value: "30d", label: "Last 30 days" },
    { value: "90d", label: "Last 90 days" },
    { value: "wtd", label: "Week to date" },
    { value: "mtd", label: "Month to date" },
    { value: "qtd", label: "Quarter to date" },
    { value: "lastmonth", label: "Last month" },
    { value: "ytd", label: "Year to date" }
  ];
  var DFMT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
  var DFMT_Y = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
  var MFMT = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
  function isoDay(d) { var x = new Date(d); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return startOfDay(x); }
  function dayDiff(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / DAY); }
  function fromIso(s) { return startOfDay(new Date(s + "T00:00:00")); }
  function rangeText(from, to) {
    if (dayDiff(from, to) === 0) return DFMT_Y.format(from);
    return (from.getFullYear() === to.getFullYear() ? DFMT.format(from) : DFMT_Y.format(from)) + " – " + DFMT_Y.format(to);
  }
  function quarterOf(d) { return Math.floor(d.getMonth() / 3); }
  function resolveRange(value, now) {
    var today = startOfDay(now || new Date());
    var v = value || { preset: "30d" }, from, to = today, label;
    var p = PRESETS.find(function (x) { return x.value === v.preset; });
    if (v.preset === "custom" && v.from && v.to) {
      from = fromIso(v.from); to = fromIso(v.to); label = rangeText(from, to);
    } else if (v.preset === "last" && v.n > 0) {
      var n = Math.floor(v.n), unit = v.unit || "day", inc = v.includeToday !== false;
      to = inc ? today : addDays(today, -1);
      if (unit === "week") from = addDays(to, -(n * 7 - 1));
      else if (unit === "month") { from = new Date(to.getFullYear(), to.getMonth() - n, to.getDate() + 1); from = startOfDay(from); }
      else from = addDays(to, -(n - 1));
      label = "Last " + n + " " + unit + (n === 1 ? "" : "s");
    } else if (v.preset === "quarter" && v.year && v.q) {
      from = new Date(v.year, (v.q - 1) * 3, 1); to = new Date(v.year, v.q * 3, 0);
      if (to > today) to = today;
      label = "Q" + v.q + " " + v.year;
    } else {
      if (v.preset === "today") from = today;
      else if (v.preset === "yesterday") { from = addDays(today, -1); to = from; }
      else if (v.preset === "7d") from = addDays(today, -6);
      else if (v.preset === "90d") from = addDays(today, -89);
      else if (v.preset === "wtd") from = addDays(today, -((today.getDay() + 6) % 7));
      else if (v.preset === "mtd") from = new Date(today.getFullYear(), today.getMonth(), 1);
      else if (v.preset === "qtd") from = new Date(today.getFullYear(), quarterOf(today) * 3, 1);
      else if (v.preset === "lastmonth") { from = new Date(today.getFullYear(), today.getMonth() - 1, 1); to = new Date(today.getFullYear(), today.getMonth(), 0); }
      else if (v.preset === "ytd") from = new Date(today.getFullYear(), 0, 1);
      else from = addDays(today, -29);
      label = p ? p.label : "Last 30 days";
    }
    var days = dayDiff(from, to) + 1;
    var prev;
    if (v.compare === "year") {
      var pf = new Date(from); pf.setFullYear(pf.getFullYear() - 1); var pt = new Date(to); pt.setFullYear(pt.getFullYear() - 1);
      prev = { from: startOfDay(pf), to: startOfDay(pt), label: "Same dates last year" };
    } else if (v.compare === "none" || v.compare === "target") {
      prev = null;
    } else {
      var prevTo = addDays(from, -1); prev = { from: addDays(prevTo, -(days - 1)), to: prevTo, label: "Previous " + days + (days === 1 ? " day" : " days") };
    }
    if (prev) prev.dates = rangeText(prev.from, prev.to);
    return { from: from, to: to, days: days, label: label, dates: rangeText(from, to), previous: prev };
  }

  function usePopover(open) {
    var React = R(), ref = React.useRef(null);
    React.useEffect(function () {
      if (!open[0]) return;
      function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) open[1](false); }
      function onKey(e) { if (e.key === "Escape") open[1](false); }
      document.addEventListener("pointerdown", onDoc); document.addEventListener("keydown", onKey);
      return function () { document.removeEventListener("pointerdown", onDoc); document.removeEventListener("keydown", onKey); };
    }, [open[0]]);
    return ref;
  }

  function CalendarMonth(props) {
    var first = new Date(props.year, props.month, 1), start = (first.getDay() + 6) % 7;
    var n = new Date(props.year, props.month + 1, 0).getDate(), cells = [];
    for (var i = 0; i < start; i++) cells.push(null);
    for (var d = 1; d <= n; d++) cells.push(new Date(props.year, props.month, d));
    var weeks = []; for (var w = 0; w < cells.length; w += 7) weeks.push(cells.slice(w, w + 7));
    var lo = props.from, hi = props.to || props.hover || props.from;
    if (lo && hi && hi < lo) { var t = lo; lo = hi; hi = t; }
    return h("table", { className: "bb-cal", role: "grid", "aria-label": MFMT.format(first) },
      props.showTitle !== false ? h("caption", { className: "bb-cal-title" }, MFMT.format(first)) : null,
      h("thead", null, h("tr", null, ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(function (x, i) { return h("th", { key: i, scope: "col", abbr: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i] }, x); }))),
      h("tbody", null, weeks.map(function (wk, wi) {
        while (wk.length < 7) wk.push(null);
        return h("tr", { key: wi }, wk.map(function (day, di) {
          if (!day) return h("td", { key: di });
          var t = day.getTime(), inR = lo && hi && t >= lo.getTime() && t <= hi.getTime();
          var isStart = lo && t === lo.getTime(), isEnd = hi && t === hi.getTime();
          var future = props.max && t > props.max.getTime();
          return h("td", { key: di, className: cx(inR && "bb-cal-in", isStart && "bb-cal-start", isEnd && "bb-cal-end", di === 0 && "bb-cal-rowstart", di === 6 && "bb-cal-rowend") },
            h("button", { type: "button", className: cx("bb-cal-day", (isStart || isEnd) && "bb-cal-sel", props.today && t === props.today.getTime() && "bb-cal-today"), disabled: future,
              "aria-pressed": !!(isStart || isEnd), "aria-label": DFMT_Y.format(day),
              onClick: function () { props.onPick(day); }, onMouseEnter: function () { if (props.onHover) props.onHover(day); } }, day.getDate()));
        }));
      })));
  }

  /* Shopify-style: choices on the left, settings for the choice on top, two months, then Cancel / Apply. */
  var PERIODS = [{ value: "wtd", label: "Week to date" }, { value: "mtd", label: "Month to date" }, { value: "qtd", label: "Quarter to date" }, { value: "ytd", label: "Year to date" }];
  function modeOf(p) {
    if (p === "today" || p === "yesterday") return p;
    if (p === "last" || p === "7d" || p === "30d" || p === "90d") return "last";
    if (p === "wtd" || p === "mtd" || p === "qtd" || p === "ytd") return "period";
    if (p === "quarter") return "quarter";
    if (p === "lastmonth" || p === "custom") return "custom";
    return "last";
  }
  function DateRange(props) {
    var React = R();
    var open = React.useState(false);
    var ref = usePopover(open);
    var value = props.value || { preset: "30d" };
    var today = startOfDay(props.now || new Date());
    var r = resolveRange(value, today);
    var draft = React.useState(null);
    var hover = React.useState(null);
    var view = React.useState(null);
    var id = useId("bb-daterange");
    function toDraft(v) {
      var rr = resolveRange(v, today);
      var std = { "7d": 7, "30d": 30, "90d": 90 }[v.preset];
      var nv = Object.assign({}, v);
      if (std) nv = { preset: "last", n: std, unit: "day", includeToday: true };
      return Object.assign({ mode: modeOf(v.preset), n: nv.n || rr.days, unit: nv.unit || "day", includeToday: nv.includeToday !== false, picking: false, from: rr.from, to: rr.to, value: nv });
    }
    function begin() { var d0 = toDraft(value); draft[1](d0); view[1](new Date(d0.to.getFullYear(), d0.to.getMonth() - 1, 1)); open[1](true); }
    var d = draft[0] || {};
    function setVal(v, extra) {
      var rr = resolveRange(v, today), nd = Object.assign({}, d, extra || {}, { value: v, from: rr.from, to: rr.to, picking: false });
      draft[1](nd); view[1](new Date(rr.to.getFullYear(), rr.to.getMonth() - 1, 1));
    }
    function setLast(n, unit, inc) {
      var nn = Math.max(1, Math.min(unit === "month" ? 36 : unit === "week" ? 156 : 1095, Math.floor(Number(n)) || 1));
      setVal({ preset: "last", n: nn, unit: unit, includeToday: inc }, { mode: "last", n: n, unit: unit, includeToday: inc });
    }
    function pickDay(day) {
      if (!d.picking) { draft[1](Object.assign({}, d, { mode: "custom", picking: true, from: day, to: null, value: null })); return; }
      var a = d.from, b = day; if (b < a) { var t = a; a = b; b = t; }
      draft[1](Object.assign({}, d, { mode: "custom", picking: false, from: a, to: b, value: { preset: "custom", from: isoDay(a), to: isoDay(b) } }));
    }
    function typed(which, s2) {
      if (!s2) return; var day = fromIso(s2); if (isNaN(day) || day > today) return;
      var a = which === "from" ? day : d.from, b = which === "to" ? day : (d.to || d.from);
      if (b < a) { if (which === "from") b = a; else a = b; }
      draft[1](Object.assign({}, d, { mode: "custom", picking: false, from: a, to: b, value: { preset: "custom", from: isoDay(a), to: isoDay(b) } }));
      view[1](new Date(b.getFullYear(), b.getMonth() - 1, 1));
    }
    function apply() {
      var out = d.value || (d.from ? { preset: "custom", from: isoDay(d.from), to: isoDay(d.to || d.from) } : null);
      if (!out) return;
      if (out.preset === "last" && out.unit === "day" && out.includeToday !== false && [7, 30, 90].indexOf(out.n) >= 0) out = { preset: out.n + "d" };
      out = Object.assign({}, out); if (value.compare) out.compare = value.compare;
      open[1](false); draft[1](null); if (props.onChange) props.onChange(out);
    }
    var v0 = view[0] || new Date(today.getFullYear(), today.getMonth() - 1, 1);
    var v1 = new Date(v0.getFullYear(), v0.getMonth() + 1, 1);
    var canNext = v1.getFullYear() * 12 + v1.getMonth() < today.getFullYear() * 12 + today.getMonth();
    var summary = d.from ? (d.picking ? DFMT_Y.format(d.from) + " – choose an end date" : rangeText(d.from, d.to || d.from)) : "";
    var dayCount = d.from && !d.picking ? dayDiff(d.from, d.to || d.from) + 1 : 0;
    var chip = props.variant === "chip";
    var modes = [["today", "Today"], ["yesterday", "Yesterday"], ["last", "Last"], ["period", "Period to date"], ["quarter", "Quarters"], ["custom", "Custom range"]];
    var quarters = []; for (var qi = 0; qi < 6; qi++) { var qd = new Date(today.getFullYear(), quarterOf(today) * 3 - qi * 3, 1); quarters.push({ year: qd.getFullYear(), q: quarterOf(qd) + 1 }); }
    var cv = d.value || {};
    var top = null;
    if (d.mode === "last") top = h("div", { className: "bb-dp-row" },
      h("span", { className: "bb-dp-word" }, "Last"),
      h("input", { type: "number", min: 1, className: "bb-dp-n", "aria-label": "Number", value: d.n, onChange: function (e) { setLast(e.target.value, d.unit, d.includeToday); } }),
      h("select", { className: "bb-dp-unit", "aria-label": "Unit", value: d.unit, onChange: function (e) { setLast(d.n, e.target.value, d.includeToday); } },
        h("option", { value: "day" }, "Days"), h("option", { value: "week" }, "Weeks"), h("option", { value: "month" }, "Months")),
      h("label", { className: "bb-dp-check" }, h("input", { type: "checkbox", checked: d.includeToday, onChange: function (e) { setLast(d.n, d.unit, e.target.checked); } }), "Include today"));
    else if (d.mode === "period") top = h("div", { className: "bb-dp-row bb-dp-pills" }, PERIODS.map(function (p) {
      return h("button", { key: p.value, type: "button", className: cx("bb-dp-pill", cv.preset === p.value && "bb-on"), "aria-pressed": cv.preset === p.value, onClick: function () { setVal({ preset: p.value }); } }, p.label);
    }));
    else if (d.mode === "quarter") top = h("div", { className: "bb-dp-row bb-dp-pills" }, quarters.map(function (q) {
      var on = cv.preset === "quarter" && cv.year === q.year && cv.q === q.q;
      return h("button", { key: q.year + "-" + q.q, type: "button", className: cx("bb-dp-pill", on && "bb-on"), "aria-pressed": on, onClick: function () { setVal({ preset: "quarter", year: q.year, q: q.q }); } }, "Q" + q.q + " " + q.year);
    }));
    else if (d.mode === "custom") top = h("div", { className: "bb-dp-row" },
      h("label", { className: "bb-dp-field" }, h("span", null, "From"), h("input", { type: "date", className: "bb-dp-date", max: isoDay(today), value: d.from ? isoDay(d.from) : "", onChange: function (e) { typed("from", e.target.value); } })),
      h("span", { className: "bb-dp-dash", "aria-hidden": true }, "–"),
      h("label", { className: "bb-dp-field" }, h("span", null, "To"), h("input", { type: "date", className: "bb-dp-date", max: isoDay(today), value: d.to ? isoDay(d.to) : "", onChange: function (e) { typed("to", e.target.value); } })),
      h("span", { className: "bb-hint" }, d.picking ? "Now click the end date" : "Or click two dates below"));
    else top = h("div", { className: "bb-dp-row" }, h("span", { className: "bb-dp-word" }, d.mode === "today" ? "Today, " + DFMT_Y.format(today) : "Yesterday, " + DFMT_Y.format(addDays(today, -1))));
    return h("div", { className: cx("bb-field bb-daterange", chip && "bb-daterange-chip"), ref: ref },
      !chip && props.label !== false ? h("span", { className: "bb-label", id: id + "-l" }, props.label || "Period") : null,
      h("button", {
        type: "button", className: chip ? "bb-chip" : "bb-btn bb-btn-secondary bb-size-" + (props.size || "md") + " bb-daterange-btn",
        "aria-haspopup": "dialog", "aria-expanded": open[0], "aria-labelledby": !chip && props.label !== false ? id + "-l " + id + "-v" : undefined,
        onClick: function () { open[0] ? open[1](false) : begin(); }
      }, h(Icon, { name: "calendar", size: 16 }), h("span", { id: id + "-v", className: "bb-btn-label" }, r.label),
        chip && value.preset !== "custom" ? h("span", { className: "bb-chip-sub" }, r.dates) : null,
        h(Icon, { name: "chevron-down", size: 16 })),
      open[0] ? h("div", { className: "bb-datepop bb-dp", role: "dialog", "aria-label": "Choose dates" },
        h("div", { className: "bb-dp-modes", role: "tablist", "aria-orientation": "vertical" }, modes.map(function (m) {
          var on = d.mode === m[0];
          return h("button", { key: m[0], type: "button", role: "tab", "aria-selected": on, className: cx("bb-dp-mode", on && "bb-on"),
            onClick: function () {
              if (m[0] === "today") setVal({ preset: "today" }, { mode: "today" });
              else if (m[0] === "yesterday") setVal({ preset: "yesterday" }, { mode: "yesterday" });
              else if (m[0] === "last") setLast(d.mode === "last" ? d.n : 30, d.unit || "day", d.includeToday !== false);
              else if (m[0] === "period") setVal({ preset: "mtd" }, { mode: "period" });
              else if (m[0] === "quarter") setVal({ preset: "quarter", year: quarters[0].year, q: quarters[0].q }, { mode: "quarter" });
              else draft[1](Object.assign({}, d, { mode: "custom" }));
            } }, m[1], m[0] === "period" || m[0] === "quarter" ? h(Icon, { name: "chevron-right", size: 14 }) : null);
        })),
        h("div", { className: "bb-dp-main" },
          top,
          h("div", { className: "bb-dp-cals" },
            h(IconButton, { icon: "chevron-left", label: "Earlier months", size: "sm", variant: "ghost", className: "bb-datepop-prev", onClick: function () { view[1](new Date(v0.getFullYear(), v0.getMonth() - 1, 1)); } }),
            h(CalendarMonth, { year: v0.getFullYear(), month: v0.getMonth(), from: d.from, to: d.to, hover: d.picking ? hover[0] : null, today: today, max: today, onPick: pickDay, onHover: hover[1] }),
            h(CalendarMonth, { year: v1.getFullYear(), month: v1.getMonth(), from: d.from, to: d.to, hover: d.picking ? hover[0] : null, today: today, max: today, onPick: pickDay, onHover: hover[1] }),
            h(IconButton, { icon: "chevron-right", label: "Later months", size: "sm", variant: "ghost", className: "bb-datepop-next", disabled: !canNext, onClick: function () { view[1](v1); } })),
          h("div", { className: "bb-dp-foot" },
            h("span", { className: "bb-dp-sum", "aria-live": "polite" }, summary, dayCount ? h("span", { className: "bb-dp-days" }, dayCount + (dayCount === 1 ? " day" : " days")) : null),
            h(Button, { size: "sm", variant: "secondary", onClick: function () { open[1](false); draft[1](null); } }, "Cancel"),
            h(Button, { size: "sm", disabled: !d.from || d.picking, onClick: apply }, "Apply")))) : null
    );
  }

  /* A filter pill with a single-choice menu: compare period, site, species. */
  function FilterChip(props) {
    var React = R();
    var open = React.useState(false);
    var ref = usePopover(open);
    var opts = (props.options || []).map(function (o) { return typeof o === "string" ? { value: o, label: o } : o; });
    var cur = opts.find(function (o) { return o.value === props.value; });
    return h("div", { className: "bb-chipwrap", ref: ref },
      h("button", { type: "button", className: cx("bb-chip", cur && props.value !== props.clearValue && props.highlight !== false && "bb-chip-set"), "aria-haspopup": "menu", "aria-expanded": open[0], onClick: function () { open[1](!open[0]); } },
        props.icon ? h(Icon, { name: props.icon, size: 16 }) : null,
        h("span", { className: "bb-chip-label" }, props.label ? props.label + ": " : ""),
        h("span", { className: "bb-btn-label" }, cur ? cur.label : (props.placeholder || "Any")),
        h(Icon, { name: "chevron-down", size: 16 })),
      open[0] ? h("div", { className: "bb-menu", role: "menu" }, opts.map(function (o) {
        var on = o.value === props.value;
        return h("button", { key: String(o.value), type: "button", role: "menuitemradio", "aria-checked": on, className: "bb-menu-item", onClick: function () { open[1](false); if (props.onChange) props.onChange(o.value); } },
          h("span", { className: "bb-menu-check" }, on ? h(Icon, { name: "check", size: 16 }) : null), o.label, o.hint ? h("span", { className: "bb-menu-hint" }, o.hint) : null);
      })) : null);
  }

  function FilterBar(props) {
    return h("div", { className: cx("bb-filterbar", props.variant === "chips" && "bb-filterbar-chips", props.className), role: "group", "aria-label": props.label || "Filters" },
      h("div", { className: "bb-filterbar-main" }, props.children),
      props.actions || props.refreshed ? h("div", { className: "bb-filterbar-actions" },
        props.refreshed ? h("span", { className: "bb-refreshed" }, props.refreshed) : null, props.actions) : null);
  }

  /* ================= Floor tools ================= */
  /* Scanner feedback: one set of sounds and vibrations for every app */
  var audioCtx = null;
  var TONES = {
    ok: [[1320, 0.08]],
    warning: [[520, 0.1], [0, 0.07], [520, 0.1]],
    error: [[220, 0.32]],
    done: [[880, 0.08], [0, 0.04], [1320, 0.14]]
  };
  var VIBES = { ok: 0, warning: [80, 60, 80], error: [250], done: [40] };
  var soundOn = true;
  try { soundOn = window.localStorage.getItem("bb-sound") !== "off"; } catch (e) { soundOn = true; }
  function setSound(on) { soundOn = !!on; try { window.localStorage.setItem("bb-sound", on ? "on" : "off"); } catch (e) { /* storage is optional */ } }
  function soundEnabled() { return soundOn; }
  function feedback(kind, opts) {
    var seq = TONES[kind]; if (!seq) return;
    if (soundOn && !(opts && opts.sound === false)) {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          audioCtx = audioCtx || new AC();
          if (audioCtx.state === "suspended") audioCtx.resume();
          var t = audioCtx.currentTime;
          seq.forEach(function (n) {
            if (n[0]) {
              var o = audioCtx.createOscillator(), g = audioCtx.createGain();
              o.type = kind === "error" ? "square" : "sine"; o.frequency.value = n[0];
              g.gain.setValueAtTime(kind === "error" ? 0.05 : 0.09, t); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1]);
              o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + n[1]);
            }
            t += n[1];
          });
        }
      } catch (e) { /* sound is optional */ }
    }
    if (VIBES[kind] && navigator.vibrate) { try { navigator.vibrate(VIBES[kind]); } catch (e) { /* optional */ } }
  }

  /* ScanField: takes scanner (keyboard wedge) input, ending with Enter */
  function ScanField(props) {
    var React = R();
    var autoId = useId("bb-scan"), id = props.id || autoId;
    var inputRef = React.useRef(null);
    var val = React.useState("");
    var flash = React.useState(0);
    var kb = React.useState(!!props.keyboard);
    var status = props.status || "idle";
    React.useEffect(function () {
      if (status === "ok" || status === "error" || status === "warning") {
        flash[1](function (n) { return n + 1; });
        if (props.sound !== false) feedback(status);
      }
    }, [status, props.statusKey]);
    React.useEffect(function () { if (props.autoFocus !== false && inputRef.current) inputRef.current.focus(); }, []);
    function submit() {
      var code = val[0].trim(); if (!code) return;
      val[1](""); if (props.onScan) props.onScan(code);
    }
    var icon = status === "ok" ? "check" : status === "error" || status === "warning" ? "alert" : "scan";
    return h("div", { className: cx("bb-field", "bb-scan", "bb-scan-" + status, props.className) },
      props.label !== false ? h("label", { className: "bb-label", htmlFor: id }, props.label || "Scan") : null,
      h("div", { key: flash[0], className: cx("bb-scan-box", flash[0] && "bb-scan-flash") },
        h("span", { className: "bb-scan-icon" }, status === "checking" ? h("span", { className: "bb-spinner bb-spinner-inline" }) : h(Icon, { name: icon, size: 24 })),
        h("input", {
          id: id, ref: inputRef, className: "bb-scan-input", value: val[0], autoComplete: "off", autoCapitalize: "off", spellCheck: false,
          inputMode: kb[0] ? "text" : "none",
          placeholder: props.placeholder || "Scan a barcode",
          "aria-describedby": id + "-msg",
          onChange: function (e) { val[1](e.target.value); },
          onKeyDown: function (e) { if (e.key === "Enter") { e.preventDefault(); submit(); } },
          onBlur: function () { if (props.keepFocus && inputRef.current) setTimeout(function () { if (inputRef.current && document.activeElement === document.body) inputRef.current.focus(); }, 0); }
        }),
        h("button", { type: "button", className: "bb-scan-type", onClick: function () { if (val[0].trim()) { submit(); return; } kb[1](true); setTimeout(function () { if (inputRef.current) { inputRef.current.blur(); inputRef.current.focus(); } }, 0); } }, val[0].trim() ? "Enter" : "Type")),
      h("p", { id: id + "-msg", className: cx("bb-scan-msg", status === "error" && "bb-error", status === "ok" && "bb-tone-text-success", status === "warning" && "bb-tone-text-warning"), role: "status", "aria-live": "polite" },
        props.message || (status === "checking" ? "Checking…" : props.hint || "Point the scanner at the barcode and press the trigger.")),
      props.recent && props.recent.length ? h("ul", { className: "bb-scan-recent", "aria-label": "Recent scans" },
        props.recent.slice(0, props.recentLimit || 5).map(function (r, i) {
          return h("li", { key: (r.code || "") + i, className: cx("bb-scan-row", i === 0 && "bb-scan-new") },
            h(Icon, { name: r.ok === true || r.ok === undefined ? "check" : "alert", size: 16, className: r.ok === false ? "bb-tone-text-danger" : r.ok === "warning" ? "bb-tone-text-warning" : "bb-tone-text-success" }),
            h("span", { className: "bb-scan-code" }, r.code),
            h("span", { className: "bb-scan-label" }, r.label),
            r.time ? h("span", { className: "bb-scan-time" }, r.time) : null);
        })) : null
    );
  }

  /* WeightCapture: live scale reading, tare, capture, or manual entry with a reason */
  function WeightCapture(props) {
    var React = R();
    var manual = React.useState(false), mv = React.useState(""), reason = React.useState("");
    var unit = props.unit || "kg", dp = props.decimals != null ? props.decimals : 2;
    var connected = props.connected !== false;
    var v = props.value;
    var reading = v == null || !connected ? "– –" : Number(v).toFixed(dp);
    var stable = connected && props.stable && v != null && v > 0;
    var reasons = props.reasons || ["Scale not working", "Scale not connected", "Item too big for the scale", "Weight from the supplier"];
    var canManual = props.allowManual !== false;
    var manualOk = mv[0] !== "" && !isNaN(Number(mv[0])) && Number(mv[0]) > 0 && reason[0];
    return h("div", { className: cx("bb-weigh", props.className) },
      h("div", { className: "bb-weigh-head" },
        h("span", { className: "bb-label" }, props.label || "Weight"),
        !connected ? h(StatusPill, { tone: "danger" }, "Scale not connected")
          : stable ? h(StatusPill, { tone: "success" }, "Stable") : h(StatusPill, { tone: "warning" }, v ? "Settling" : "Waiting for item")),
      manual[0] ? h("div", { className: "bb-weigh-manual" },
        h(Input, { label: "Weight", suffix: unit, inputMode: "decimal", value: mv[0], onChange: function (e) { mv[1](e.target.value); }, size: "lg", autoFocus: true }),
        h(Select, { label: "Reason for entering by hand", placeholder: "Choose a reason", value: reason[0], onChange: function (e) { reason[1](e.target.value); }, options: reasons, size: "lg" }),
        h("div", { className: "bb-weigh-actions" },
          h(Button, { variant: "secondary", size: "lg", onClick: function () { manual[1](false); } }, "Use the scale"),
          h(Button, { size: "lg", disabled: !manualOk, onClick: function () { if (props.onManual) props.onManual({ value: Number(mv[0]), reason: reason[0] }); } }, "Save weight")))
      : h(React.Fragment, null,
        h("div", { className: cx("bb-weigh-reading", stable && "bb-weigh-stable"), role: "status", "aria-live": "polite", "aria-label": (connected ? reading + " " + unit : "Scale not connected") + (stable ? ", stable" : "") },
          h("span", { className: "bb-weigh-num" }, reading), h("span", { className: "bb-weigh-unit" }, unit)),
        props.tare ? h("p", { className: "bb-hint bb-weigh-tare" }, "Tare " + Number(props.tare).toFixed(dp) + " " + unit + " taken off") : null,
        h("div", { className: "bb-weigh-actions" },
          props.onTare ? h(Button, { variant: "secondary", size: "lg", disabled: !connected, onClick: props.onTare }, "Tare") : null,
          h(Button, { size: "lg", icon: "scale", disabled: !stable, onClick: function () { if (props.onCapture) props.onCapture(v); } }, props.captureLabel || "Use this weight")),
        canManual ? h("button", { type: "button", className: "bb-linkbtn", onClick: function () { manual[1](true); } }, "Enter the weight by hand") : null)
    );
  }

  /* QuantityStepper: large − and + for gloved hands */
  function QuantityStepper(props) {
    var React = R();
    var autoId = useId("bb-qty"), id = props.id || autoId;
    var st = React.useState(props.defaultValue != null ? props.defaultValue : (props.min || 0));
    var value = props.value != null ? props.value : st[0];
    var min = props.min != null ? props.min : 0, max = props.max != null ? props.max : Infinity, step = props.step || 1;
    var stepDec = (String(step).split(".")[1] || "").length;
    var dec = props.decimals != null ? props.decimals : stepDec;
    var size = props.size || "md";
    function show(n) { return n == null || isNaN(n) ? "" : (dec ? Number(n).toFixed(dec) : String(Math.round(n * 1000) / 1000)); }
    var dr = React.useState(null), draft = dr[0], setDraft = dr[1];   // text while typing; null when not typing
    function set(n) {
      n = Math.max(min, Math.min(max, n));
      n = Math.round(n * 1e6) / 1e6;
      if (props.snapToStep) n = Math.round(Math.round((n - (props.min || 0)) / step) * step * 1e6) / 1e6 + (props.min || 0);
      n = Math.max(min, Math.min(max, Math.round(n * 1e6) / 1e6));
      st[1](n); if (props.onChange && n !== value) props.onChange(n);
      return n;
    }
    function parse(t) { t = String(t).trim().replace(/\s/g, "").replace(",", "."); if (t === "" || t === "-" || t === ".") return NaN; return Number(t); }
    function commit() {
      if (draft == null) return;
      var n = parse(draft);
      if (!isNaN(n)) set(n);
      setDraft(null);
    }
    var big = size === "md";
    return h("div", { className: cx("bb-field", "bb-qty", "bb-qty-" + size, props.className) },
      props.label ? h("label", { className: "bb-label", htmlFor: id }, props.label) : null,
      h("div", { className: "bb-qty-row" },
        h("button", { type: "button", className: "bb-qty-btn", tabIndex: big ? undefined : -1, "aria-label": props.lessLabel || "Less", disabled: props.disabled || value <= min, onClick: function () { setDraft(null); set(value - step); } }, h(Icon, { name: "minus", size: big ? 24 : 14 })),
        h("div", { className: "bb-qty-value" },
          h("input", { id: id, className: "bb-qty-input", inputMode: dec || step % 1 ? "decimal" : "numeric", value: draft != null ? draft : show(value),
            disabled: props.disabled, "aria-label": props.label ? undefined : props.ariaLabel, "aria-invalid": draft != null && isNaN(parse(draft)) ? true : undefined,
            onChange: function (e) { setDraft(e.target.value); },
            onFocus: function (e) { e.target.select(); },
            onBlur: commit,
            onKeyDown: function (e) {
              if (e.key === "Enter") { e.preventDefault(); commit(); }
              else if (e.key === "Escape") { if (draft != null) { e.preventDefault(); setDraft(null); } }
              else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                var base = draft != null && !isNaN(parse(draft)) ? parse(draft) : value;
                setDraft(null); set(base + (e.key === "ArrowUp" ? 1 : -1) * step * (e.shiftKey ? 10 : 1));
              }
            } }),
          props.unit ? h("span", { className: "bb-qty-unit", "aria-hidden": props.label || props.ariaLabel ? true : undefined }, props.unit) : null),
        h("button", { type: "button", className: "bb-qty-btn", tabIndex: big ? undefined : -1, "aria-label": props.moreLabel || "More", disabled: props.disabled || value >= max, onClick: function () { setDraft(null); set(value + step); } }, h(Icon, { name: "plus", size: big ? 24 : 14 }))),
      props.hint ? h("p", { className: "bb-hint" }, props.hint) : null
    );
  }

  /* TaskFlow: one task split into steps */
  function TaskFlow(props) {
    var steps = props.steps || [], cur = props.current || 0;
    return h("section", { className: cx("bb-task", props.className), "aria-label": props.title },
      h("header", { className: "bb-task-head" },
        h("div", { className: "bb-task-top" },
          h("h2", { className: "bb-task-title" }, props.title),
          props.onCancel ? h(Button, { variant: "ghost", size: "sm", onClick: props.onCancel }, props.cancelLabel || "Cancel") : null),
        h("p", { className: "bb-task-step" }, "Step " + (cur + 1) + " of " + steps.length + ": ", h("strong", null, steps[cur] && (steps[cur].label || steps[cur]))),
        h("ol", { className: "bb-task-bar", "aria-hidden": true }, steps.map(function (s, i) {
          return h("li", { key: i, className: cx("bb-task-seg", i < cur && "bb-task-done", i === cur && "bb-task-now") });
        }))),
      h("div", { className: "bb-task-body", key: cur }, props.children),
      ((props.onBack && cur > 0) || props.onNext) ? h("footer", { className: "bb-task-foot" },
        props.onBack && cur > 0 ? h(Button, { variant: "secondary", size: "lg", icon: "chevron-left", onClick: props.onBack }, "Back") : h("span"),
        props.onNext ? h(Button, { size: "lg", disabled: props.nextDisabled, loading: props.nextLoading, onClick: props.onNext }, props.nextLabel || (cur === steps.length - 1 ? "Finish" : "Next")) : null) : null
    );
  }

  /* ================= Records ================= */
  /* Previous and next record in the list it was opened from: "3 of 18 in Hanging  < >". J and K step too. */
  function RecordPager(props) {
    var React = R(), p = props.pager;
    function go(t) { if (!t) return; if (t.onClick) t.onClick(); else if (t.href) location.href = t.href; }
    React.useEffect(function () {
      function onKey(e) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        var el = document.activeElement, tag = el && el.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (el && el.isContentEditable)) return;
        if (document.querySelector(".bb-dialog, .bb-panel[aria-modal], [role=dialog]")) return;
        if (e.key === "k" || e.key === "K") { if (p.prev) { e.preventDefault(); go(p.prev); } }
        if (e.key === "j" || e.key === "J") { if (p.next) { e.preventDefault(); go(p.next); } }
      }
      document.addEventListener("keydown", onKey);
      return function () { document.removeEventListener("keydown", onKey); };
    }, [p.prev, p.next]);
    function btn(t, dir) {
      var name = dir === "prev" ? "Previous" : "Next";
      var label = t ? name + ": " + t.label + " (" + (dir === "prev" ? "K" : "J") + ")" : "No " + name.toLowerCase() + " record";
      return h("button", { type: "button", className: "bb-pager-btn", disabled: !t, "aria-label": label, title: label, onClick: function () { go(t); } },
        h(Icon, { name: dir === "prev" ? "chevron-left" : "chevron-right", size: 16 }));
    }
    return h("div", { className: "bb-pager", role: "navigation", "aria-label": "Records in this list" },
      p.position != null && p.total != null ? h("span", { className: "bb-pager-pos" }, h("strong", null, p.position + " of " + p.total), p.of ? " " + p.of : null) : null,
      btn(p.prev, "prev"), btn(p.next, "next"));
  }

  function RecordHeader(props) {
    return h("header", { className: cx("bb-record", props.className) },
      h("div", { className: "bb-record-main" },
        props.pager ? h("div", { className: "bb-record-navrow" }, headNav(props) || h("span"), h(RecordPager, { pager: props.pager })) : headNav(props),
        props.eyebrow ? h("p", { className: "bb-eyebrow" }, props.eyebrow) : null,
        h("div", { className: "bb-record-titlerow" },
          h("h1", { className: "bb-pagehead-title" }, props.title), props.help ? h(PageHelp, props.help) : null,
          props.status ? h(StatusPill, { tone: props.statusTone || "neutral" }, props.status) : null),
        props.meta && props.meta.length ? h("ul", { className: "bb-record-meta" }, props.meta.map(function (m, i) { return h("li", { key: i }, m); })) : null),
      headActions(props));
  }

  /* Click a detail to change it where it is. The page keeps the draft and shows SaveBar; a changed value shows "was …". */
  function DetailEdit(props) {
    var React = R(), it = props.item, ed = it.edit;
    var editing = React.useState(false), val = React.useState(""), ref = React.useRef(null);
    var shown = ed.value != null ? ed.value : it.value;
    var opts = ed.options ? optList(ed.options) : null;
    React.useEffect(function () { if (editing[0] && ref.current) { ref.current.focus(); if (ref.current.select) ref.current.select(); } }, [editing[0]]);
    function start() { val[1](shown == null ? "" : String(shown)); editing[1](true); }
    function commit(v) { editing[1](false); var nv = ed.type === "number" ? (v === "" ? null : Number(v)) : v; if (String(nv == null ? "" : nv) !== String(shown == null ? "" : shown)) ed.onChange(nv); }
    var changed = ed.was !== undefined && String(ed.was == null ? "" : ed.was) !== String(shown == null ? "" : shown);
    if (editing[0]) {
      var common = { ref: ref, className: "bb-input bb-detail-input", "aria-label": it.label, value: val[0],
        onChange: function (e) { val[1](e.target.value); if (opts) commit(e.target.value); },
        onBlur: function () { if (editing[0]) commit(val[0]); },
        onKeyDown: function (e) { if (e.key === "Enter") { e.preventDefault(); commit(val[0]); } if (e.key === "Escape") { e.preventDefault(); editing[1](false); } } };
      return opts ? h("select", common, opts.map(function (o) { return h("option", { key: o.value, value: o.value }, o.label); }))
        : h("input", Object.assign({ type: ed.type === "number" ? "number" : "text", inputMode: ed.type === "number" ? "decimal" : undefined }, common));
    }
    var label = opts && shown != null ? ((opts.filter(function (o) { return String(o.value) === String(shown); })[0] || {}).label || shown) : shown;
    return h("button", { type: "button", className: cx("bb-detail-editbtn", changed && "bb-detail-changed"), "aria-label": "Change " + it.label + ": " + (label == null || label === "" ? "empty" : label), onClick: start },
      h("span", null, label == null || label === "" ? h("span", { className: "bb-muted" }, "Add") : label, ed.unit && label != null && label !== "" ? " " + ed.unit : null),
      changed ? h("small", { className: "bb-detail-was" }, "was " + (ed.was == null || ed.was === "" ? "empty" : ed.was)) : null,
      h(Icon, { name: "pencil", size: 14, className: "bb-detail-pen" }));
  }
  function DetailList(props) {
    return h("dl", { className: cx("bb-details", "bb-details-" + (props.columns || 2), props.className) },
      (props.items || []).map(function (it, i) {
        return h("div", { key: i, className: cx("bb-detail", it.wide && "bb-detail-wide", it.edit && "bb-detail-editable") },
          h("dt", null, it.label),
          h("dd", null, it.edit ? h(DetailEdit, { item: it }) : it.link ? h(RecordLink, { type: it.link.type, id: it.link.id != null ? it.link.id : it.value, showType: it.link.showType }) : it.value == null || it.value === "" ? h("span", { className: "bb-detail-empty" }, props.emptyText || "Not set") : it.value));
      }));
  }

  function ActivityLog(props) {
    var items = props.items || [];
    if (!items.length) return h(EmptyState, { compact: true, icon: "clock", title: props.emptyTitle || "No activity yet" });
    return h("ol", { className: cx("bb-log", props.className) }, items.map(function (it, i) {
      return h("li", { key: i, className: "bb-log-item" },
        h("span", { className: cx("bb-log-dot", it.tone && "bb-log-" + it.tone), "aria-hidden": true }),
        h("div", { className: "bb-log-text" },
          h("p", { className: "bb-log-line" }, it.who ? h("strong", null, it.who + " ") : null, it.action),
          it.detail ? h("p", { className: "bb-log-detail" }, it.detail) : null),
        h("time", { className: "bb-log-time", dateTime: it.datetime }, it.when));
    }));
  }

  function StatusBoard(props) {
    var React = R();
    var drag = React.useState(null), over = React.useState(null);
    var cols = props.columns || [], items = props.items || [];
    return h("div", { className: cx("bb-board", props.className), style: { gridTemplateColumns: "repeat(" + cols.length + ", minmax(160px, 1fr))" } },
      cols.map(function (c) {
        var mine = items.filter(function (it) { return it.column === c.key; });
        return h("section", {
          key: c.key, className: cx("bb-board-col", over[0] === c.key && "bb-board-over"), "aria-label": c.label,
          onDragOver: props.onMove ? function (e) { e.preventDefault(); over[1](c.key); } : undefined,
          onDragLeave: props.onMove ? function () { over[1](null); } : undefined,
          onDrop: props.onMove ? function (e) { e.preventDefault(); over[1](null); if (drag[0] && props.onMove) props.onMove(drag[0], c.key); drag[1](null); } : undefined
        },
          h("header", { className: "bb-board-head" }, h("span", null, c.label), h(Badge, null, mine.length)),
          h("div", { className: "bb-board-list" },
            mine.length ? mine.map(function (it) {
              return h("article", {
                key: it.id, className: cx("bb-board-card", drag[0] === it.id && "bb-board-dragging", props.onCardClick && "bb-board-click"),
                draggable: !!props.onMove, tabIndex: props.onCardClick ? 0 : undefined,
                onDragStart: props.onMove ? function (e) { drag[1](it.id); try { e.dataTransfer.setData("text/plain", it.id); } catch (x) { /* ignore */ } } : undefined,
                onDragEnd: function () { drag[1](null); over[1](null); },
                onClick: props.onCardClick ? function () { props.onCardClick(it); } : undefined,
                onKeyDown: props.onCardClick ? function (e) { if (e.key === "Enter") props.onCardClick(it); } : undefined
              },
                h("p", { className: "bb-board-title" }, it.title),
                it.meta ? h("p", { className: "bb-board-meta" }, it.meta) : null,
                it.status ? h("div", { className: "bb-board-tags" }, h(StatusPill, { tone: it.statusTone || "neutral" }, it.status)) : null);
            }) : h("p", { className: "bb-board-empty" }, c.emptyText || "None")));
      }));
  }

  /* CheckList: HACCP-style checks. A fail needs a corrective action; then sign off. */
  function checkResult(c, v) {
    if (!v) return null;
    if (c.kind === "reading") {
      if (v.reading === "" || v.reading == null || isNaN(Number(v.reading))) return null;
      var n = Number(v.reading);
      return (c.min != null && n < c.min) || (c.max != null && n > c.max) ? "fail" : "pass";
    }
    return v.result || null;
  }
  function CheckList(props) {
    var React = R();
    var st = React.useState({});
    var values = props.value || st[0];
    function update(id, patch) {
      var next = Object.assign({}, values); next[id] = Object.assign({}, values[id], patch);
      st[1](next); if (props.onChange) props.onChange(next);
    }
    var checks = props.checks || [];
    var done = checks.every(function (c) {
      var r = checkResult(c, values[c.id]);
      return r && (r === "pass" || (values[c.id].action || "").trim().length > 2);
    });
    var fails = checks.filter(function (c) { return checkResult(c, values[c.id]) === "fail"; }).length;
    return h("div", { className: cx("bb-checks", props.className) },
      h("ol", { className: "bb-checks-list" }, checks.map(function (c, i) {
        var v = values[c.id] || {}, r = checkResult(c, v);
        var u = c.unit ? " " + c.unit : "";
        var limit = c.kind === "reading" ? (c.min != null && c.max != null ? c.min + u + " to " + c.max + u : c.max != null ? c.max + u + " or below" : c.min + u + " or above") : null;
        return h("li", { key: c.id, className: cx("bb-check-row", r === "fail" && "bb-check-fail") },
          h("div", { className: "bb-check-q" },
            h("span", { className: "bb-check-n" }, i + 1),
            h("div", null, h("p", { className: "bb-check-label" }, c.label), limit ? h("p", { className: "bb-hint" }, "Limit: " + limit) : c.hint ? h("p", { className: "bb-hint" }, c.hint) : null)),
          h("div", { className: "bb-check-a" },
            c.kind === "reading"
              ? h(Input, { label: false, "aria-label": c.label, inputMode: "decimal", suffix: c.unit, value: v.reading || "", onChange: function (e) { update(c.id, { reading: e.target.value }); }, size: "lg", className: "bb-checkrow-input" })
              : h(SegmentedControl, { label: c.label, value: v.result, onChange: function (x) { update(c.id, { result: x }); }, options: [{ value: "pass", label: "Pass" }, { value: "fail", label: "Fail" }], className: "bb-check-seg" }),
            r ? h(StatusPill, { tone: r === "pass" ? "success" : "danger" }, r === "pass" ? "Pass" : "Fail") : null),
          r === "fail" ? h("div", { className: "bb-check-action" },
            h("label", { className: "bb-label", htmlFor: "bb-ca-" + c.id }, "What did you do about it?"),
            h("textarea", { id: "bb-ca-" + c.id, className: "bb-textarea", rows: 2, placeholder: c.actionHint || "E.g. moved stock to Chiller 1 and called the engineer", value: v.action || "", onChange: function (e) { update(c.id, { action: e.target.value }); } })) : null);
      })),
      h("footer", { className: "bb-checks-foot" },
        h("p", { className: "bb-hint" }, done ? (fails ? fails + (fails === 1 ? " check failed. Actions recorded." : " checks failed. Actions recorded.") : "All checks passed.") : "Answer every check. A fail needs an action."),
        h("div", { className: "bb-checks-sign" },
          props.signedBy ? h("span", { className: "bb-hint" }, "Signing as " + props.signedBy) : null,
          h(Button, { size: "lg", disabled: !done, onClick: function () { if (props.onSubmit) props.onSubmit(values); } }, props.submitLabel || "Sign off checks"))));
  }

  /* ================= Office tools ================= */
  function Combobox(props) {
    var React = R();
    var autoId = useId("bb-combo"), id = props.id || autoId;
    var opts = (props.options || []).map(norm);
    var sel = opts.find(function (o) { return o.value === props.value; });
    var q = React.useState(""), open = React.useState(false), act = React.useState(0);
    var ref = React.useRef(null);
    var query = q[0].trim().toLowerCase();
    var list = query ? opts.filter(function (o) { return (o.label + " " + (o.meta || "")).toLowerCase().indexOf(query) >= 0; }) : opts;
    list = list.slice(0, props.limit || 50);
    React.useEffect(function () {
      if (!open[0]) return;
      function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) { open[1](false); q[1](""); } }
      document.addEventListener("pointerdown", onDoc);
      return function () { document.removeEventListener("pointerdown", onDoc); };
    }, [open[0]]);
    function choose(o) { open[1](false); q[1](""); if (props.onChange) props.onChange(o ? o.value : null, o); }
    function onKey(e) {
      if (e.key === "ArrowDown") { open[1](true); act[1](Math.min(list.length - 1, act[0] + 1)); e.preventDefault(); }
      else if (e.key === "ArrowUp") { act[1](Math.max(0, act[0] - 1)); e.preventDefault(); }
      else if (e.key === "Enter" && open[0] && list[act[0]]) { choose(list[act[0]]); e.preventDefault(); }
      else if (e.key === "Escape") { open[1](false); q[1](""); }
    }
    var shown = open[0] ? q[0] : (sel ? sel.label : "");
    return h("div", { className: cx("bb-field", "bb-combo", props.error && "bb-field-invalid", props.className), ref: ref },
      props.label ? h("label", { className: "bb-label", htmlFor: id }, props.label) : null,
      h("div", { className: "bb-combo-anchor" },
      h("div", { className: cx("bb-inputwrap", "bb-size-" + (props.size || "md")) },
        h(Icon, { name: "search", size: 18, className: "bb-input-icon" }),
        h("input", {
          id: id, className: "bb-input", role: "combobox", "aria-expanded": open[0], "aria-controls": id + "-list", "aria-autocomplete": "list",
          "aria-activedescendant": open[0] && list[act[0]] ? id + "-o" + act[0] : undefined,
          placeholder: sel && open[0] ? sel.label : (props.placeholder || "Search"), value: shown,
          onFocus: function () { open[1](true); act[1](0); },
          onChange: function (e) { q[1](e.target.value); open[1](true); act[1](0); },
          onKeyDown: onKey
        }),
        sel && props.clearable !== false ? h("button", { type: "button", className: "bb-combo-clear", "aria-label": "Clear", onClick: function () { choose(null); } }, h(Icon, { name: "x", size: 16 })) : null),
      open[0] ? h("ul", { className: "bb-menu bb-combo-list", role: "listbox", id: id + "-list" },
        list.length ? list.map(function (o, i) {
          return h("li", {
            key: o.value, id: id + "-o" + i, role: "option", "aria-selected": props.value === o.value,
            className: cx("bb-menu-item", i === act[0] && "bb-menu-active"),
            onPointerDown: function (e) { e.preventDefault(); choose(o); }, onPointerEnter: function () { act[1](i); }
          }, h("span", { className: "bb-menu-check" }, props.value === o.value ? h(Icon, { name: "check", size: 16 }) : null),
            h("span", { className: "bb-combo-text" }, h("span", null, o.label), o.meta ? h("span", { className: "bb-combo-meta" }, o.meta) : null));
        }) : h("li", { className: "bb-combo-none" }, "No matches for “" + q[0].trim() + "”")) : null),
      props.error ? h("p", { className: "bb-error" }, h(Icon, { name: "alert", size: 14 }), props.error) : props.hint ? h("p", { className: "bb-hint" }, props.hint) : null
    );
  }

  function BulkActionBar(props) {
    if (!props.count) return null;
    return h("div", { className: cx("bb-bulk", props.className), role: "region", "aria-label": "Selected rows" },
      h("span", { className: "bb-bulk-count" }, props.count + " selected"),
      h("div", { className: "bb-bulk-actions" }, props.children),
      props.onClear ? h(Button, { variant: "ghost", size: "sm", onClick: props.onClear }, "Clear") : null);
  }

  function LabelPreview(props) {
    var React = R();
    var w = props.widthMm || 100, hgt = props.heightMm || 140;
    var mode = React.useState(props.defaultScale || "fit");
    var PX = 96 / 25.4;
    var fitW = props.fitWidth || 280;
    var scale = mode[0] === "actual" ? 1 : Math.min(1, fitW / (w * PX));
    return h("figure", { className: cx("bb-labelprev", props.className) },
      h("div", { className: "bb-labelprev-bar" },
        h("figcaption", null, h("strong", null, props.title || "Label"), h("span", { className: "bb-hint" }, w + " × " + hgt + " mm")),
        h(SegmentedControl, { label: "Preview size", value: mode[0], onChange: mode[1], options: [{ value: "fit", label: "Fit" }, { value: "actual", label: "Actual size" }] })),
      h("div", { className: "bb-labelprev-stage" },
        h("div", { className: "bb-labelprev-sizer", style: { width: w * PX * scale, height: hgt * PX * scale } },
          h("div", { className: "bb-labelprev-paper", style: { width: w + "mm", height: hgt + "mm", transform: "scale(" + scale + ")" } }, props.children))),
      mode[0] === "actual" ? h("p", { className: "bb-hint" }, "Actual size depends on the screen. Hold a label against it to check.") : null,
      props.actions ? h("div", { className: "bb-labelprev-actions" }, props.actions) : null);
  }

  function Alert(props) {
    var tone = props.tone || "info";
    var icon = tone === "success" ? "check" : tone === "danger" || tone === "warning" ? "alert" : "info";
    return h("div", { className: cx("bb-alert", "bb-tone-" + tone, props.className), role: tone === "danger" ? "alert" : "status" },
      h(Icon, { name: icon, size: 20, className: "bb-alert-icon" }),
      h("div", { className: "bb-alert-text" },
        props.title ? h("p", { className: "bb-alert-title" }, props.title) : null,
        props.children ? h("div", { className: "bb-alert-body" }, props.children) : null),
      props.action ? h("div", { className: "bb-alert-action" }, props.action) : null,
      props.onDismiss ? h(IconButton, { icon: "x", label: "Dismiss", size: "sm", onClick: props.onDismiss, className: "bb-alert-x" }) : null);
  }

  function DateField(props) {
    var autoId = useId("bb-date"), id = props.id || autoId;
    var quick = props.quick === true ? [{ label: "Today", days: 0 }, { label: "Tomorrow", days: 1 }] : (props.quick || []);
    var today = startOfDay(new Date());
    var rest = omit(props, ["label", "hint", "error", "quick", "className", "id", "onChange", "size"]);
    function fire(v) { if (props.onChange) props.onChange(v); }
    var dayName = props.value ? new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date(props.value + "T00:00:00")) : null;
    return h(Field, { id: id, label: props.label, hint: props.error ? null : (props.hint || dayName), error: props.error, required: props.required, className: cx("bb-datefield", props.className) },
      h("div", { className: "bb-datefield-row" },
        h("div", { className: cx("bb-inputwrap", "bb-size-" + (props.size || "md")) },
          h(Icon, { name: "calendar", size: 18, className: "bb-input-icon" }),
          h("input", Object.assign({}, rest, { id: id, type: "date", className: "bb-input bb-date-input", value: props.value || "", onChange: function (e) { fire(e.target.value); }, "aria-describedby": id + "-msg" }))),
        quick.map(function (qd) {
          var d = isoDay(new Date(today.getTime() + qd.days * DAY));
          return h(Tag, { key: qd.label, active: props.value === d, onClick: function () { fire(d); } }, qd.label);
        })));
  }

  function ConnectionStatus(props) {
    var React = R();
    var st = React.useState(typeof navigator !== "undefined" ? navigator.onLine : true);
    React.useEffect(function () {
      if (props.online !== undefined) return;
      function on() { st[1](true); } function off() { st[1](false); }
      window.addEventListener("online", on); window.addEventListener("offline", off);
      return function () { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
    }, [props.online]);
    var online = props.online !== undefined ? props.online : st[0];
    var q = props.queued || 0;
    var state = !online ? "offline" : props.syncing ? "syncing" : "online";
    var text = state === "offline" ? "Offline" + (q ? ": " + q + (q === 1 ? " scan" : " scans") + " waiting" : "")
      : state === "syncing" ? "Sending " + q + (q === 1 ? " scan" : " scans") + "…"
      : props.lastSync ? "Online. Last sent " + props.lastSync : "Online";
    return h("span", { className: cx("bb-conn", "bb-conn-" + state, props.className), role: "status", "aria-live": "polite" },
      state === "syncing" ? h("span", { className: "bb-spinner bb-spinner-inline" }) : h(Icon, { name: state === "offline" ? "wifi-off" : "wifi", size: 16 }),
      text);
  }

  function FileUpload(props) {
    var React = R();
    var autoId = useId("bb-file"), id = props.id || autoId;
    var over = React.useState(false), err = React.useState(null);
    var files = props.files || [];
    var maxMb = props.maxSizeMb || 10;
    function add(list) {
      var arr = Array.prototype.slice.call(list || []);
      var bad = arr.filter(function (f) { return f.size > maxMb * 1048576; });
      err[1](bad.length ? bad.map(function (f) { return f.name; }).join(", ") + (bad.length === 1 ? " is" : " are") + " larger than " + maxMb + " MB." : null);
      var ok = arr.filter(function (f) { return f.size <= maxMb * 1048576; }).map(function (f) {
        return { id: f.name + "-" + f.size + "-" + Date.now(), name: f.name, size: f.size, type: f.type, file: f, url: /^image\//.test(f.type) ? URL.createObjectURL(f) : null };
      });
      if (ok.length && props.onChange) props.onChange(props.multiple === false ? ok.slice(0, 1) : files.concat(ok));
    }
    function sizeText(b) { return b >= 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; }
    return h("div", { className: cx("bb-field", "bb-upload", props.className) },
      props.label ? h("span", { className: "bb-label", id: id + "-l" }, props.label) : null,
      h("label", {
        htmlFor: id, className: cx("bb-drop", over[0] && "bb-drop-over"),
        onDragOver: function (e) { e.preventDefault(); over[1](true); }, onDragLeave: function () { over[1](false); },
        onDrop: function (e) { e.preventDefault(); over[1](false); add(e.dataTransfer.files); }
      },
        h(Icon, { name: props.camera ? "camera" : "upload", size: 24 }),
        h("span", { className: "bb-drop-main" }, props.camera ? "Take a photo or choose a file" : "Drop files here or choose a file"),
        h("span", { className: "bb-hint" }, (props.acceptText || "Photos or PDFs") + ", up to " + maxMb + " MB each"),
        h("input", { id: id, type: "file", className: "bb-drop-input", accept: props.accept || "image/*,application/pdf", multiple: props.multiple !== false, capture: props.camera ? "environment" : undefined, "aria-labelledby": props.label ? id + "-l" : undefined, onChange: function (e) { add(e.target.files); e.target.value = ""; } })),
      err[0] ? h("p", { className: "bb-error" }, h(Icon, { name: "alert", size: 14 }), err[0]) : props.hint ? h("p", { className: "bb-hint" }, props.hint) : null,
      files.length ? h("ul", { className: "bb-files" }, files.map(function (f) {
        return h("li", { key: f.id || f.name, className: "bb-file" },
          f.url ? h("img", { src: f.url, alt: "", className: "bb-file-thumb" }) : h("span", { className: "bb-file-thumb bb-file-icon" }, h(Icon, { name: "file", size: 20 })),
          h("span", { className: "bb-file-name" }, f.name, f.size ? h("span", { className: "bb-hint" }, sizeText(f.size)) : null),
          props.onChange ? h(IconButton, { icon: "x", size: "sm", label: "Remove " + f.name, onClick: function () { props.onChange(files.filter(function (x) { return x !== f; })); } }) : null);
      })) : null);
  }

  /* ================= Sign-in ================= */
  function BadgeSignIn(props) {
    return h("div", { className: cx("bb-signin", props.className) },
      h("div", { className: "bb-signin-brand" },
        h("span", { className: "bb-brand-house" }, "Butcher Ben"),
        h("span", { className: "bb-signin-app" }, props.appName)),
      h("div", { className: "bb-signin-card" },
        h("span", { className: "bb-signin-icon", "aria-hidden": true }, h(Icon, { name: "badge", size: 40 })),
        h("h1", { className: "bb-signin-title" }, props.title || "Scan your badge to sign in"),
        h(ScanField, { label: false, placeholder: "Scan badge", status: props.status, statusKey: props.statusKey, message: props.message || (props.status === "error" ? null : "Hold your badge under the scanner and press the trigger."), onScan: props.onScan, keepFocus: true, sound: props.sound, autoFocus: props.autoFocus }),
        props.help ? h("p", { className: "bb-hint bb-signin-help" }, props.help) : null));
  }

  function UserChip(props) {
    return h("span", { className: cx("bb-userchip", props.className) },
      h("span", { className: "bb-avatar", "aria-hidden": true }, String(props.name || "?").split(" ").map(function (p) { return p[0]; }).join("").slice(0, 2)),
      h("span", { className: "bb-userchip-name" }, props.name),
      props.onSwitch ? h("button", { type: "button", className: "bb-userchip-switch", onClick: props.onSwitch }, props.switchLabel || "Switch user") : null);
  }

  /* ================= Piece tree ================= */
  function PieceTree(props) {
    var React = R();
    var open = React.useState(function () {
      var o = {};
      (function walk(ns, depth) { (ns || []).forEach(function (n) { if (n.children && n.children.length && depth < (props.openDepth != null ? props.openDepth : 9)) o[n.id] = true; walk(n.children, depth + 1); }); })(props.nodes, 0);
      return o;
    });
    function toggle(id) { var n = Object.assign({}, open[0]); n[id] = !n[id]; open[1](n); }
    function hangText(hg) {
      if (!hg) return null;
      var range = hg.min != null && hg.max != null && hg.min !== hg.max ? hg.min + " to " + hg.max : (hg.max != null ? hg.max : hg.min);
      return hg.days + " of " + range + " days";
    }
    function rows(ns, depth) {
      return h("ul", { className: cx("bb-tree-list", depth === 0 && "bb-tree-root"), role: depth === 0 ? "tree" : "group" },
        ns.map(function (n) {
          var kids = n.children && n.children.length, isOpen = !!open[0][n.id];
          return h("li", { key: n.id, role: "treeitem", "aria-expanded": kids ? isOpen : undefined, "aria-selected": props.selected === n.id, className: "bb-tree-item" },
            h("div", {
              className: cx("bb-tree-row", props.selected === n.id && "bb-tree-on", props.onSelect && "bb-tree-click"), style: { paddingLeft: 8 + depth * 24 },
              tabIndex: props.onSelect ? 0 : undefined,
              onClick: props.onSelect ? function () { props.onSelect(n); } : undefined,
              onKeyDown: function (e) {
                if (e.key === "Enter" && props.onSelect) props.onSelect(n);
                if (e.key === "ArrowRight" && kids && !isOpen) toggle(n.id);
                if (e.key === "ArrowLeft" && kids && isOpen) toggle(n.id);
              }
            },
              kids ? h("button", { type: "button", className: cx("bb-tree-toggle", isOpen && "bb-tree-toggle-open"), "aria-label": (isOpen ? "Hide parts of " : "Show parts of ") + n.label, onClick: function (e) { e.stopPropagation(); toggle(n.id); } }, h(Icon, { name: "chevron-right", size: 16 })) : h("span", { className: "bb-tree-spacer" }),
              h("div", { className: "bb-tree-text" },
                h("span", { className: "bb-tree-id" }, n.label),
                n.meta ? h("span", { className: "bb-tree-meta" }, n.meta) : null),
              n.hang ? h("span", { className: cx("bb-tree-hang", n.hang.days >= (n.hang.min || 0) ? "bb-tone-text-success" : "bb-tree-hang-wait") }, hangText(n.hang)) : null,
              n.status ? h(StatusPill, { tone: n.statusTone || "neutral" }, n.status) : null),
            kids && isOpen ? rows(n.children, depth + 1) : null);
        }));
    }
    return h("div", { className: cx("bb-tree", props.className) }, rows(props.nodes || [], 0));
  }

  /* ================= Printing ================= */
  var PRINTER_STATE = { ready: ["success", "Ready"], busy: ["info", "Printing"], offline: ["danger", "Offline"], "no-labels": ["warning", "Out of labels"], error: ["danger", "Error"] };
  function PrinterStatus(props) {
    return h("ul", { className: cx("bb-printers", props.className), "aria-label": "Printers" }, (props.printers || []).map(function (p) {
      var st = PRINTER_STATE[p.status] || PRINTER_STATE.ready;
      return h("li", { key: p.name, className: "bb-printer" },
        h(Icon, { name: "printer", size: 18, className: "bb-printer-icon" }),
        h("span", { className: "bb-printer-name" }, p.name, p.use ? h("span", { className: "bb-hint" }, p.use) : null),
        h(StatusPill, { tone: st[0] }, p.statusText || st[1]));
    }));
  }

  var JOB_STATE = { queued: ["neutral", "Waiting"], printing: ["info", "Printing"], printed: ["success", "Printed"], failed: ["danger", "Failed"] };
  function PrintQueue(props) {
    var jobs = props.jobs || [];
    if (!jobs.length) return h(EmptyState, { compact: true, icon: "printer", title: props.emptyTitle || "Nothing printed yet today" });
    return h("ul", { className: cx("bb-jobs", props.className), "aria-label": "Print jobs" }, jobs.map(function (j) {
      var st = JOB_STATE[j.status] || JOB_STATE.queued;
      return h("li", { key: j.id, className: cx("bb-job", j.status === "failed" && "bb-job-failed") },
        h("div", { className: "bb-job-main" },
          h("p", { className: "bb-job-label" }, j.label),
          h("p", { className: "bb-job-meta" }, [j.printer, j.copies > 1 ? j.copies + " copies" : null, j.time].filter(Boolean).join(". ")),
          j.status === "failed" && j.error ? h("p", { className: "bb-error" }, h(Icon, { name: "alert", size: 14 }), j.error) : null),
        j.status === "printing" ? h("span", { className: "bb-spinner bb-spinner-inline bb-tone-text-info" }) : null,
        h(StatusPill, { tone: st[0] }, st[1]),
        props.onReprint && (j.status === "printed" || j.status === "failed") ? h(Button, { size: "sm", variant: j.status === "failed" ? "primary" : "secondary", icon: "printer", onClick: function () { props.onReprint(j); } }, j.status === "failed" ? "Try again" : "Reprint") : null);
    }));
  }

  /* ================= Pick line (scanner) ================= */
  function PickLine(props) {
    var steps = [["bin", "Bin"], ["item", "Item"], ["qty", "Count"]];
    var at = props.stage || "bin";
    var idx = steps.findIndex(function (s) { return s[0] === at; });
    return h("section", { className: cx("bb-pick", props.className), "aria-label": "Pick line" },
      h("div", { className: "bb-pick-top" },
        h("span", null, "Line " + props.line + " of " + props.total),
        props.order ? h("span", null, props.order) : null),
      h("p", { className: "bb-pick-loc-label" }, "Go to"),
      h("p", { className: "bb-pick-loc" }, props.bin || props.location),
      h("p", { className: "bb-pick-product" }, props.product),
      h("p", { className: "bb-pick-qty" }, h("strong", null, props.quantity + (props.unit ? " " + props.unit : "")), props.picked != null ? h("span", null, " (" + props.picked + " picked)") : null),
      h("ol", { className: "bb-pick-steps" }, steps.map(function (s, i) {
        return h("li", { key: s[0], className: cx("bb-pick-step", i < idx && "bb-pick-step-done", i === idx && "bb-pick-step-now") },
          h("span", { className: "bb-pick-dot" }, i < idx ? h(Icon, { name: "check", size: 14 }) : i + 1), s[1]);
      })),
      props.children ? h("div", { className: "bb-pick-body" }, props.children) : null);
  }

  /* ================= Forms ================= */
  function FormSection(props) {
    return h("section", { className: cx("bb-formsec", props.className) },
      h("div", { className: "bb-formsec-head" },
        h("h2", { className: "bb-formsec-title" }, props.title),
        props.description ? h("p", { className: "bb-formsec-desc" }, props.description) : null),
      h("div", { className: cx("bb-formsec-body", "bb-formsec-cols-" + (props.columns || 2)) }, props.children));
  }

  function useUnsavedWarning(dirty) {
    var React = R();
    React.useEffect(function () {
      if (!dirty) return;
      function onBefore(e) { e.preventDefault(); e.returnValue = ""; return ""; }
      window.addEventListener("beforeunload", onBefore);
      return function () { window.removeEventListener("beforeunload", onBefore); };
    }, [dirty]);
  }

  function SaveBar(props) {
    var React = R();
    useUnsavedWarning(props.dirty && props.warnOnLeave !== false);
    var op = React.useState(false), open = op[0], setOpen = op[1];
    var boxRef = React.useRef(null), panelId = useId("bb-sbl");
    var blockers = props.blockers || [], warnings = props.warnings || [];
    var nB = blockers.length, nW = warnings.length;
    React.useEffect(function () {
      if (!open) return;
      function down(e) { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); }
      function key(e) { if (e.key === "Escape") setOpen(false); }
      document.addEventListener("mousedown", down); document.addEventListener("keydown", key);
      return function () { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
    }, [open]);
    React.useEffect(function () { if (!nB && !nW) setOpen(false); }, [nB, nW]);
    if (!props.dirty && !props.saving && !props.error) return null;
    var L = Object.assign({ cannot: "Cannot publish yet", check: "Check these", toFix: "to fix", toCheck: "to check",
      problem: "problem", problems: "problems", unsaved: "Unsaved changes" }, props.labels || {});
    var chipText = [nB ? nB + " " + L.toFix : null, nW ? nW + " " + L.toCheck : null].filter(Boolean).join(" · ");
    var chipShort = [nB || null, nW || null].filter(function (x) { return x != null; }).join(" · ");
    function line(it, i, tone) {
      var inner = [h(Icon, { key: "i", name: tone === "danger" ? "x" : "alert", size: 16, className: "bb-sbl-icon" }), h("span", { key: "t", className: "bb-sbl-text" }, it.text)];
      return h("li", { key: i, className: cx("bb-sbl-item", "bb-tone-text-" + tone) },
        it.onSelect ? h("button", { type: "button", className: "bb-sbl-btn", onClick: function () { setOpen(false); it.onSelect(); } }, inner, h(Icon, { name: "chevron-right", size: 16, className: "bb-sbl-go" })) : h("span", { className: "bb-sbl-btn bb-sbl-static" }, inner));
    }
    var reason = nB ? L.cannot + ": " + nB + " " + (nB === 1 ? L.problem : L.problems) : null;
    return h("div", { className: cx("bb-savebar", props.placement !== "inline" && "bb-savebar-top", props.error && "bb-savebar-error", props.className), role: "region", "aria-label": props.regionLabel || "Save changes" },
      h("p", { className: "bb-savebar-text" }, props.error ? h(React.Fragment, null, h(Icon, { name: "alert", size: 16 }), props.error) : props.message || L.unsaved),
      h("div", { className: "bb-savebar-actions" },
        nB || nW ? h("div", { className: "bb-sbl", ref: boxRef },
          h("button", { type: "button", className: cx("bb-sbl-chip", nB ? "bb-sbl-chip-danger" : "bb-sbl-chip-warn"), "aria-expanded": open, "aria-controls": panelId, onClick: function () { setOpen(!open); } },
            h(Icon, { name: "alert", size: 16 }), h("span", { className: "bb-sbl-long" }, chipText), h("span", { className: "bb-sbl-short", "aria-hidden": true }, chipShort), h(Icon, { name: open ? "chevron-up" : "chevron-down", size: 14 })),
          open ? h("div", { id: panelId, className: "bb-sbl-panel", role: "dialog", "aria-label": chipText },
            nB ? h(React.Fragment, null, h("p", { className: "bb-sbl-head" }, L.cannot), h("ul", { className: "bb-sbl-list" }, blockers.map(function (it, i) { return line(it, "b" + i, "danger"); }))) : null,
            nW ? h(React.Fragment, null, h("p", { className: "bb-sbl-head" }, L.check), h("ul", { className: "bb-sbl-list" }, warnings.map(function (it, i) { return line(it, "w" + i, "warning"); }))) : null) : null) : null,
        props.onDiscard ? h(Button, { variant: "secondary", disabled: props.saving, onClick: props.onDiscard }, props.discardLabel || (props.placement !== "inline" ? "Discard" : "Discard changes")) : null,
        h(Button, { loading: props.saving, disabled: props.saveDisabled || nB > 0, disabledReason: nB ? reason : props.saveDisabledReason, onClick: props.onSave }, props.saveLabel || "Save")));
  }

  /* ================= 2.0: Shopify-style record patterns ================= */
  /* Two columns: the work on the left, short summary cards on the right. Stacks on narrow screens. */
  function RecordLayout(props) {
    return h("div", { className: cx("bb-reclayout", props.className) },
      h("div", { className: "bb-reclayout-main" }, props.main != null ? props.main : props.children),
      props.side ? h("aside", { className: "bb-reclayout-side", "aria-label": props.sideLabel || "Summary" }, props.side) : null);
  }

  /* Point at (or tab to) a linked record to see its key details without opening it */
  function HoverPreview(props) {
    var React = R();
    var open = React.useState(false), timer = React.useRef(0), id = useId("bb-hp");
    function show() { clearTimeout(timer.current); timer.current = setTimeout(function () { open[1](true); }, props.delay != null ? props.delay : 350); }
    function hide() { clearTimeout(timer.current); timer.current = setTimeout(function () { open[1](false); }, 120); }
    React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    var content = open[0] ? (typeof props.content === "function" ? props.content() : props.content) : null;
    return h("span", { className: cx("bb-hp", props.className), onMouseEnter: show, onMouseLeave: hide, onFocus: show, onBlur: hide,
        onKeyDown: function (e) { if (e.key === "Escape") { clearTimeout(timer.current); open[1](false); } }, "aria-describedby": open[0] ? id : undefined },
      props.children,
      open[0] && content ? h("span", { id: id, role: "tooltip", className: cx("bb-hp-card", props.align === "end" && "bb-hp-end"), onMouseEnter: show, onMouseLeave: hide }, content) : null);
  }
  /* The usual content of a preview card: title, status, a line, a few facts and a link */
  function PreviewCard(props) {
    return h("span", { className: "bb-hpc" },
      h("span", { className: "bb-hpc-head" }, h("strong", null, props.title), props.status ? h(StatusPill, { tone: props.statusTone || "neutral" }, props.status) : null),
      props.sub ? h("span", { className: "bb-hpc-sub" }, props.sub) : null,
      props.facts && props.facts.length ? h("span", { className: "bb-hpc-facts" }, props.facts.map(function (f, i) {
        return h("span", { key: i, className: "bb-hpc-fact" }, h("span", null, f.label), h("span", { className: "bb-hpc-val" }, f.value)); })) : null,
      props.openLabel ? h("span", { className: "bb-hpc-open" }, props.openLabel, " ", h(Icon, { name: "arrow-right", size: 14 })) : null);
  }

  /* Everything that happened to a record, newest first, with notes and @mentions in the same stream */
  function Timeline(props) {
    var React = R();
    var text = React.useState(""), busy = React.useState(false);
    function post() {
      var t = text[0].trim(); if (!t || !props.onPost) return;
      var r = props.onPost(t);
      if (r && r.then) { busy[1](true); r.then(function () { busy[1](false); text[1](""); }, function () { busy[1](false); }); } else text[1]("");
    }
    var items = props.items || [];
    return h("div", { className: cx("bb-tl", props.className) },
      props.onPost ? h("div", { className: "bb-tl-compose" },
        h("span", { className: "bb-tl-avatar", "aria-hidden": true }, initials(props.user || "")),
        h("div", { className: "bb-tl-box" },
          h("textarea", { className: "bb-tl-text", rows: 1, value: text[0], "aria-label": props.placeholder || "Add a note", placeholder: props.placeholder || "Add a note. Type @ to mention someone.",
            onChange: function (e) { text[1](e.target.value); }, onKeyDown: function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); post(); } } }),
          h(Button, { size: "sm", variant: "secondary", loading: busy[0], disabled: !text[0].trim(), onClick: post }, props.postLabel || "Post"))) : null,
      items.length ? h("ol", { className: "bb-tl-list" }, items.map(function (it, i) {
        var note = it.kind === "note" || it.kind === "comment";
        return h("li", { key: it.id || i, className: cx("bb-tl-item", note && "bb-tl-note", it.tone && "bb-tl-" + it.tone) },
          h("span", { className: "bb-tl-dot", "aria-hidden": true }),
          h("div", { className: "bb-tl-body" },
            note ? h("div", { className: "bb-tl-bubble" }, h("strong", null, it.who), h("p", null, it.text)) : h("p", null, it.who ? h("strong", null, it.who) : null, it.who ? " · " : null, it.text),
            it.detail ? h("div", { className: "bb-tl-detail" }, it.detail) : null,
            h("time", { dateTime: it.datetime }, it.when)));
      })) : h(EmptyState, { compact: true, icon: "clock", title: props.emptyTitle || "Nothing has happened yet" }));
  }

  /* Long jobs (imports, print runs) show progress in the corner while people carry on working */
  function JobProgress(props) {
    var jobs = props.jobs || [];
    if (!jobs.length) return null;
    return h("div", { className: "bb-jps", role: "status", "aria-live": "polite" }, jobs.map(function (j) {
      var pct = j.total ? Math.max(0, Math.min(100, Math.round((j.done || 0) / j.total * 100))) : null;
      var st = j.status || "running";
      return h("div", { key: j.id, className: cx("bb-jp", "bb-jp-" + st) },
        h("div", { className: "bb-jp-head" },
          h(Icon, { name: st === "done" ? "check" : st === "failed" ? "alert" : (j.icon || "clock"), size: 16 }),
          h("strong", null, j.title),
          j.total ? h("span", { className: "bb-jp-count" }, (j.done || 0) + " of " + j.total) : null,
          (st !== "running" && props.onDismiss) ? h("button", { type: "button", className: "bb-jp-x", "aria-label": "Dismiss", onClick: function () { props.onDismiss(j); } }, h(Icon, { name: "x", size: 14 })) : null),
        st === "running" ? h("div", { className: cx("bb-jp-bar", pct == null && "bb-jp-bar-busy"), role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": pct == null ? undefined : pct },
          h("span", { style: pct == null ? null : { width: pct + "%" } })) : null,
        j.detail ? h("p", { className: "bb-jp-detail" }, j.detail) : null,
        st === "failed" && props.onRetry ? h(Button, { size: "sm", variant: "secondary", onClick: function () { props.onRetry(j); } }, "Try again") : null);
    }));
  }

  /* A ? beside the page title opens a short guide: what the page is for, the common jobs, the words used */
  function PageHelp(props) {
    var React = R();
    var open = React.useState(false);
    return h(React.Fragment, null,
      h("button", { type: "button", className: cx("bb-pagehelp", props.className), "aria-label": props.label || "About this page", title: props.label || "About this page", onClick: function () { open[1](true); } }, "?"),
      h(SidePanel, { open: open[0], onClose: function () { open[1](false); }, title: props.title || "About this page", closeLabel: "Close" },
        h("div", { className: "bb-pagehelp-body" },
          props.purpose ? h("p", { className: "bb-pagehelp-purpose" }, props.purpose) : null,
          props.jobs && props.jobs.length ? h(React.Fragment, null, h("h4", null, "Common jobs"), h("ol", null, props.jobs.map(function (j, i) { return h("li", { key: i }, j); }))) : null,
          props.words && props.words.length ? h(React.Fragment, null, h("h4", null, "Words on this page"), h("dl", null, props.words.map(function (w, i) { return h(React.Fragment, { key: i }, h("dt", null, w.word), h("dd", null, w.meaning)); }))) : null,
          props.children,
          props.guide ? h("a", { className: "bb-pagehelp-guide", href: props.guide.href }, props.guide.label || "Full guide", " ", h(Icon, { name: "arrow-right", size: 14 })) : null)));
  }

  /* ================= A4 print page ================= */
  function PrintPage(props) {
    return h("article", { className: cx("bb-printpage", props.className) },
      h("header", { className: "bb-printpage-head" },
        h("div", null,
          h("p", { className: "bb-printpage-house" }, "Butcher Ben"),
          h("h1", { className: "bb-printpage-title" }, props.title),
          props.subtitle ? h("p", { className: "bb-printpage-sub" }, props.subtitle) : null),
        props.meta && props.meta.length ? h("dl", { className: "bb-printpage-meta" }, props.meta.map(function (m, i) { return h("div", { key: i }, h("dt", null, m.label), h("dd", null, m.value)); })) : null),
      h("div", { className: "bb-printpage-body" }, props.children),
      h("footer", { className: "bb-printpage-foot" },
        h("span", null, props.footer || ("Printed " + new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(props.printedAt || new Date())))));
  }

  /* ================= Undo ================= */
  function UndoToast(props) {
    var React = R();
    var ms = props.duration || 6000;
    React.useEffect(function () {
      var t = setTimeout(function () { if (props.onExpire) props.onExpire(); }, ms);
      return function () { clearTimeout(t); };
    }, [props.id]);
    return h("div", { className: cx("bb-toast", "bb-undo", props.className), role: "status" },
      h("span", { className: "bb-toast-icon bb-tone-text-success" }, h(Icon, { name: "check", size: 18 })),
      h("div", { className: "bb-toast-text" },
        h("p", { className: "bb-toast-title" }, props.title),
        props.children ? h("p", { className: "bb-toast-body" }, props.children) : null),
      h(Button, { size: "sm", variant: "secondary", onClick: props.onUndo }, props.undoLabel || "Undo"),
      h("span", { className: "bb-undo-timer", style: { animationDuration: ms + "ms" }, "aria-hidden": true }));
  }

  /* ================= Error pages ================= */
  var ERRORS = {
    "no-access": ["badge", "You do not have access to this page", "Ask a manager to give you access, or sign in as someone who has it."],
    "not-found": ["search", "Page not found", "The link may be wrong, or the page may have been moved or deleted."],
    offline: ["wifi-off", "This needs a connection", "Scans are still saved on this device. This page will load when the connection comes back."],
    error: ["alert", "Something went wrong", "Try again. If it happens again, tell the office and say what you were doing."]
  };
  function ErrorPage(props) {
    var e = ERRORS[props.kind || "error"] || ERRORS.error;
    return h("div", { className: cx("bb-errpage", props.className), role: props.kind === "error" ? "alert" : undefined },
      h("span", { className: cx("bb-errpage-icon", props.kind === "error" && "bb-tone-text-danger") }, h(Icon, { name: e[0], size: 32 })),
      props.code ? h("p", { className: "bb-errpage-code" }, props.code) : null,
      h("h1", { className: "bb-errpage-title" }, props.title || e[1]),
      h("p", { className: "bb-errpage-body" }, props.children || e[2]),
      props.actions ? h("div", { className: "bb-errpage-actions" }, props.actions) : null,
      props.detail ? h("p", { className: "bb-errpage-detail" }, props.detail) : null);
  }

  /* ================= Reports ================= */
  var OPS = {
    text: [["is", "is"], ["not", "is not"], ["has", "contains"], ["empty", "is empty"], ["filled", "is not empty"]],
    choice: [["is", "is"], ["not", "is not"], ["empty", "is empty"], ["filled", "is not empty"]],
    number: [["is", "is"], ["not", "is not"], ["gt", "more than"], ["lt", "less than"], ["gte", "at least"], ["lte", "at most"], ["empty", "is empty"]],
    date: [["is", "is on"], ["gte", "on or after"], ["lte", "on or before"], ["past", "is in the past"], ["future", "is in the future"], ["ago", "is older than"], ["within", "is within the next"], ["empty", "is empty"], ["filled", "is not empty"]]
  };
  var AGGS = [["sum", "Total"], ["avg", "Average"], ["count", "Count"], ["min", "Lowest"], ["max", "Highest"]];
  var DATE_GROUPS = [["day", "Day"], ["week", "Week"], ["month", "Month"]];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function fieldMap(fields) { var m = {}; (fields || []).forEach(function (f) { m[f.key] = f; }); return m; }
  function isEmpty(v) { return v == null || v === ""; }
  function dayKey(v) { if (isEmpty(v)) return null; var d = v instanceof Date ? v : new Date(String(v).length <= 10 ? v + "T00:00:00" : v); return isNaN(d) ? null : d; }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  function testRule(row, rule, f) {
    var v = row[rule.field], t = (f && f.type) || "text", want = rule.value;
    if (rule.op === "empty") return isEmpty(v);
    if (rule.op === "filled") return !isEmpty(v);
    if (rule.op === "past" || rule.op === "future" || rule.op === "ago" || rule.op === "within") {
      var dd = dayKey(v); if (!dd) return false;
      var diff = dayDiff(startOfDay(new Date()), dd); /* days from today: negative is past */
      if (rule.op === "past") return diff < 0;
      if (rule.op === "future") return diff > 0;
      if (isEmpty(want)) return true;
      return rule.op === "ago" ? -diff > Number(want) : diff >= 0 && diff <= Number(want);
    }
    if (isEmpty(want)) return true; // an unfinished rule does not filter anything
    if (t === "number") {
      var n = Number(v), w = Number(want);
      if (isEmpty(v) || isNaN(n)) return false;
      return rule.op === "is" ? n === w : rule.op === "not" ? n !== w : rule.op === "gt" ? n > w : rule.op === "lt" ? n < w : rule.op === "gte" ? n >= w : n <= w;
    }
    if (t === "date") {
      var d = dayKey(v); if (!d) return false;
      var a = iso(d);
      return rule.op === "is" ? a === want : rule.op === "gte" ? a >= want : a <= want;
    }
    var s = String(v == null ? "" : v).toLowerCase(), q = String(want).toLowerCase();
    return rule.op === "is" ? s === q : rule.op === "not" ? s !== q : s.indexOf(q) >= 0;
  }

  function groupLabel(v, f, by) {
    if (!f || f.type !== "date") return isEmpty(v) ? "(blank)" : String(v);
    var d = dayKey(v); if (!d) return "(blank)";
    if (by === "month") return MONTHS[d.getMonth()] + " " + d.getFullYear();
    if (by === "week") { var m = new Date(d); m.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return "w/c " + m.getDate() + " " + MONTHS[m.getMonth()]; }
    if (by === "dow") return ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][(d.getDay() + 6) % 7];
    if (by === "hour") return (d.getHours() < 10 ? "0" : "") + d.getHours() + ":00";
    if (by === "moy") return ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.getMonth()];
    if (by === "quarter") return "Q" + (Math.floor(d.getMonth() / 3) + 1) + " " + d.getFullYear();
    if (by === "year") return String(d.getFullYear());
    return d.getDate() + " " + MONTHS[d.getMonth()];
  }
  function groupSortKey(v, f, by) {
    if (!f || f.type !== "date") return v;
    var d = dayKey(v); if (!d) return "";
    if (by === "month") return iso(new Date(d.getFullYear(), d.getMonth(), 1));
    if (by === "week") { var m = new Date(d); m.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(m); }
    if (by === "dow") return String((d.getDay() + 6) % 7);
    if (by === "hour") return (d.getHours() < 10 ? "0" : "") + d.getHours();
    if (by === "moy") return (d.getMonth() < 9 ? "0" : "") + (d.getMonth() + 1);
    if (by === "quarter") return d.getFullYear() + "-Q" + (Math.floor(d.getMonth() / 3) + 1);
    if (by === "year") return String(d.getFullYear());
    return iso(d);
  }
  function aggregate(rows, key, agg) {
    if (agg === "count") return rows.length;
    var nums = rows.map(function (r) { return Number(r[key]); }).filter(function (n) { return !isNaN(n) && n !== null; });
    if (!nums.length) return null;
    var s = nums.reduce(function (a, b) { return a + b; }, 0);
    var out = agg === "sum" ? s : agg === "avg" ? s / nums.length : agg === "min" ? Math.min.apply(null, nums) : Math.max.apply(null, nums);
    return Math.round(out * 100) / 100;
  }
  function measureKey(m) { return m.agg === "count" ? "count" : m.agg + "_" + m.field; }
  function measureLabel(m, fm) {
    if (m.agg === "count") return m.label || "Count";
    var f = fm[m.field] || { label: m.field };
    var name = f.label + (f.unit ? " (" + f.unit + ")" : "");
    var aggName = (AGGS.find(function (a) { return a[0] === m.agg; }) || ["", ""])[1].toLowerCase();
    return m.label || aggName.charAt(0).toUpperCase() + aggName.slice(1) + " " + name.charAt(0).toLowerCase() + name.slice(1);
  }
  function fmtCell(f) {
    if (!f) return undefined;
    if (f.format) return f.format;
    if (f.type === "date") return function (v) { var d = dayKey(v); return d ? d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() : ""; };
    if (f.type === "number") return function (v) { return isEmpty(v) ? "" : Number(v).toLocaleString("en-GB", { maximumFractionDigits: f.decimals != null ? f.decimals : 2, minimumFractionDigits: f.decimals || 0 }); };
    return undefined;
  }
  function colLabel(f) { return f.label + (f.unit ? " (" + f.unit + ")" : ""); }

  /* Runs a saved report over raw rows. Pure: no React. */
  function runReport(rows, report, fields, now) {
    var fm = fieldMap(fields), rep = report || {};
    var out = (rows || []).slice();
    if (rep.dateField && rep.range) {
      var rr = resolveRange(rep.range, now), from = iso(rr.from), to = iso(rr.to);
      out = out.filter(function (r) { var d = dayKey(r[rep.dateField]); if (!d) return false; var a = iso(d); return a >= from && a <= to; });
    }
    (rep.filters || []).forEach(function (rule) { if (rule.field) out = out.filter(function (r) { return testRule(r, rule, fm[rule.field]); }); });
    var range = rep.dateField && rep.range ? resolveRange(rep.range, now) : null;
    if (rep.groupBy) {
      var gf = fm[rep.groupBy], by = rep.groupDate || "day", groups = {}, order = [];
      out.forEach(function (r) {
        var k = groupSortKey(r[rep.groupBy], gf, by);
        if (!groups[k]) { groups[k] = { label: groupLabel(r[rep.groupBy], gf, by), rows: [] }; order.push(k); }
        groups[k].rows.push(r);
      });
      if (gf && (gf.type === "date" || gf.type === "number")) order.sort(function (a, b) { return a < b ? -1 : a > b ? 1 : 0; });
      var measures = (rep.measures && rep.measures.length) ? rep.measures : [{ agg: "count" }];
      var gRows = order.map(function (k) {
        var row = { id: String(k), group: groups[k].label };
        measures.forEach(function (m) { row[measureKey(m)] = aggregate(groups[k].rows, m.field, m.agg); });
        return row;
      });
      var cols = [{ key: "group", label: gf ? gf.label : rep.groupBy, sortable: true }].concat(measures.map(function (m) {
        var f = fm[m.field];
        return { key: measureKey(m), label: measureLabel(m, fm), align: "right", sortable: true, format: m.agg === "count" ? undefined : fmtCell(f && f.type === "number" ? Object.assign({}, f, { decimals: m.agg === "avg" ? 1 : f.decimals }) : f) };
      }));
      var totals = {};
      measures.forEach(function (m) { if (m.agg === "sum" || m.agg === "count") totals[measureKey(m)] = "sum"; });
      return { rows: gRows, columns: cols, totals: totals, grouped: true, measures: measures, count: out.length, range: range };
    }
    var keys = (rep.fields && rep.fields.length) ? rep.fields : (fields || []).map(function (f) { return f.key; });
    var columns = keys.filter(function (k) { return fm[k]; }).map(function (k) {
      var f = fm[k], label = (rep.labels && rep.labels[k]) || colLabel(f);
      return { key: k, label: label, align: f.type === "number" ? "right" : undefined, sortable: true, format: fmtCell(f) };
    });
    var t = {};
    keys.forEach(function (k) { if (fm[k] && fm[k].type === "number" && fm[k].total !== false) t[k] = "sum"; });
    return { rows: out, columns: columns, totals: t, grouped: false, measures: [], count: out.length, range: range };
  }

  /* ---------- FieldPicker ---------- */
  function FieldPicker(props) {
    var React = R();
    var fields = props.fields || [], chosen = props.value || [], fm = fieldMap(fields);
    var q = React.useState("");
    var labels = props.labels || {};
    function set(next) { if (props.onChange) props.onChange(next); }
    function move(i, d) { var n = chosen.slice(), j = i + d; if (j < 0 || j >= n.length) return; var t = n[i]; n[i] = n[j]; n[j] = t; set(n); }
    var available = fields.filter(function (f) { return chosen.indexOf(f.key) < 0 && (!q[0] || f.label.toLowerCase().indexOf(q[0].toLowerCase()) >= 0); });
    return h("div", { className: cx("bb-fieldpick", props.className) },
      h("div", { className: "bb-fieldpick-col" },
        h("p", { className: "bb-fieldpick-head" }, "Fields you can add"),
        h(Input, { size: "sm", icon: "search", placeholder: "Search fields", value: q[0], onChange: function (e) { q[1](e.target.value); }, "aria-label": "Search fields" }),
        h("ul", { className: "bb-fieldpick-list" },
          available.length ? available.map(function (f) {
            return h("li", { key: f.key },
              h("button", { type: "button", className: "bb-fieldpick-add", onClick: function () { set(chosen.concat([f.key])); } },
                h("span", null, colLabel(f)), h(Icon, { name: "plus", size: 16 })));
          }) : h("li", { className: "bb-fieldpick-none" }, q[0] ? "No fields match" : "All fields added"))),
      h("div", { className: "bb-fieldpick-col" },
        h("p", { className: "bb-fieldpick-head" }, "Columns in the report (" + chosen.length + ")"),
        chosen.length ? h("ol", { className: "bb-fieldpick-list bb-fieldpick-chosen" },
          chosen.map(function (k, i) {
            var f = fm[k] || { label: k };
            return h("li", { key: k, className: "bb-fieldpick-row" },
              h("span", { className: "bb-fieldpick-num" }, i + 1),
              props.onLabelsChange
                ? h("input", { className: "bb-input bb-fieldpick-name", value: labels[k] != null ? labels[k] : colLabel(f), "aria-label": "Column heading for " + f.label,
                    onChange: function (e) { var n = Object.assign({}, labels); n[k] = e.target.value; props.onLabelsChange(n); } })
                : h("span", { className: "bb-fieldpick-name" }, colLabel(f)),
              h(IconButton, { icon: "arrow-up", label: "Move " + f.label + " up", size: "sm", disabled: i === 0, onClick: function () { move(i, -1); } }),
              h(IconButton, { icon: "arrow-down", label: "Move " + f.label + " down", size: "sm", disabled: i === chosen.length - 1, onClick: function () { move(i, 1); } }),
              h(IconButton, { icon: "x", label: "Remove " + f.label, size: "sm", onClick: function () { set(chosen.filter(function (x) { return x !== k; })); } }));
          })) : h("p", { className: "bb-hint bb-fieldpick-empty" }, "Add at least one field.")));
  }

  /* ---------- FilterRules ---------- */
  function FilterRules(props) {
    var fields = props.fields || [], rules = props.value || [], fm = fieldMap(fields);
    function set(n) { if (props.onChange) props.onChange(n); }
    function upd(i, patch) { var n = rules.slice(); n[i] = Object.assign({}, n[i], patch); set(n); }
    var fieldOpts = fields.filter(function (f) { return f.filter !== false; }).map(function (f) { return { value: f.key, label: f.label }; });
    var anyMode = props.match === "any";
    return h("div", { className: cx("bb-rules", props.className) },
      props.onMatchChange && rules.length > 1 ? h("div", { className: "bb-rules-match" }, h("span", null, "Show rows that match"),
        h(SegmentedControl, { label: "Match", value: anyMode ? "any" : "all", onChange: props.onMatchChange, options: [{ value: "all", label: "All of these" }, { value: "any", label: "Any of these" }] })) : null,
      rules.length ? h("ol", { className: "bb-rules-list" }, rules.map(function (r, i) {
        var f = fm[r.field] || { type: "text" }, t = f.type || "text", ops = OPS[t] || OPS.text, noValue = r.op === "empty" || r.op === "filled" || r.op === "past" || r.op === "future";
        var valueEl = noValue ? h("span", { className: "bb-rules-novalue" })
          : t === "date" && (r.op === "ago" || r.op === "within") ? h(Input, { size: "sm", "aria-label": "Days", type: "number", min: 0, suffix: "days", value: r.value == null ? "" : r.value, onChange: function (e) { upd(i, { value: e.target.value === "" ? "" : Number(e.target.value) }); } })
          : t === "choice" ? h(Select, { size: "sm", "aria-label": "Value", placeholder: "Choose", options: f.options || [], value: r.value || "", onChange: function (e) { upd(i, { value: e.target.value }); } })
          : h(Input, { size: "sm", "aria-label": "Value", type: t === "number" ? "number" : t === "date" ? "date" : "text", suffix: t === "number" && f.unit ? f.unit : undefined, value: r.value == null ? "" : r.value, onChange: function (e) { upd(i, { value: e.target.value }); } });
        return h("li", { key: i, className: "bb-rules-row" },
          h("span", { className: "bb-rules-word" }, i === 0 ? "Where" : anyMode ? "or" : "and"),
          h(Select, { size: "sm", "aria-label": "Field", options: fieldOpts, value: r.field || "", placeholder: "Choose a field", onChange: function (e) { var nf = fm[e.target.value]; upd(i, { field: e.target.value, op: (OPS[(nf && nf.type) || "text"] || OPS.text)[0][0], value: "" }); } }),
          h(Select, { size: "sm", "aria-label": "Condition", options: ops.map(function (o) { return { value: o[0], label: o[1] }; }), value: r.op || ops[0][0], onChange: function (e) { upd(i, { op: e.target.value }); } }),
          valueEl,
          h(IconButton, { icon: "x", label: "Remove rule " + (i + 1), size: "sm", onClick: function () { set(rules.filter(function (_, j) { return j !== i; })); } }));
      })) : h("p", { className: "bb-hint" }, props.emptyText || "No filters. The report shows every row in the date range."),
      h(Button, { size: "sm", variant: "secondary", icon: "plus", onClick: function () { set(rules.concat([{ field: "", op: "is", value: "" }])); } }, props.addLabel || "Add filter"));
  }

  /* ---------- ReportSettings: group, total, chart ---------- */
  function ReportSettings(props) {
    var fields = props.fields || [], v = props.value || {}, fm = fieldMap(fields);
    function set(patch) { if (props.onChange) props.onChange(Object.assign({}, v, patch)); }
    var groupable = fields.filter(function (f) { return f.type !== "number" || f.group === true; });
    var numeric = fields.filter(function (f) { return f.type === "number"; });
    var measures = v.measures || [];
    function updM(i, patch) { var n = measures.slice(); n[i] = Object.assign({}, n[i], patch); set({ measures: n }); }
    var gf = fm[v.groupBy];
    return h("div", { className: cx("bb-repset", props.className) },
      h("div", { className: "bb-repset-row" },
        h(Select, { label: "Group rows by", options: [{ value: "", label: "Do not group. Show every row" }].concat(groupable.map(function (f) { return { value: f.key, label: f.label }; })), value: v.groupBy || "",
          onChange: function (e) { set({ groupBy: e.target.value || null, measures: e.target.value && !measures.length ? [{ agg: "count" }] : measures, chart: e.target.value ? v.chart : "none" }); } }),
        gf && gf.type === "date" ? h(Field, { label: "By" }, h(SegmentedControl, { label: "Group dates by", options: DATE_GROUPS.map(function (d) { return { value: d[0], label: d[1] }; }), value: v.groupDate || "day", onChange: function (x) { set({ groupDate: x }); } })) : null),
      v.groupBy ? h("div", { className: "bb-repset-block" },
        h("p", { className: "bb-label" }, "Numbers to show for each group"),
        h("ol", { className: "bb-rules-list" }, measures.map(function (m, i) {
          return h("li", { key: i, className: "bb-rules-row bb-repset-measure" },
            h(Select, { size: "sm", "aria-label": "Calculation", options: AGGS.map(function (a) { return { value: a[0], label: a[1] }; }), value: m.agg, onChange: function (e) { updM(i, { agg: e.target.value, field: e.target.value === "count" ? undefined : (m.field || (numeric[0] && numeric[0].key)) }); } }),
            m.agg === "count" ? h("span", { className: "bb-rules-novalue bb-hint" }, "Number of rows")
              : h(Select, { size: "sm", "aria-label": "Field", options: numeric.map(function (f) { return { value: f.key, label: colLabel(f) }; }), value: m.field || "", placeholder: "Choose a field", onChange: function (e) { updM(i, { field: e.target.value }); } }),
            h(IconButton, { icon: "x", label: "Remove " + measureLabel(m, fm), size: "sm", disabled: measures.length === 1, onClick: function () { set({ measures: measures.filter(function (_, j) { return j !== i; }) }); } }));
        })),
        measures.length < 4 ? h(Button, { size: "sm", variant: "secondary", icon: "plus", onClick: function () { set({ measures: measures.concat([numeric[0] ? { agg: "sum", field: numeric[0].key } : { agg: "count" }]) }); } }, "Add a number") : null) : null,
      v.groupBy ? h(Field, { label: "Chart" },
        h(SegmentedControl, { label: "Chart type", value: v.chart || "none", onChange: function (x) { set({ chart: x }); },
          options: [{ value: "none", label: "No chart" }, { value: "bar", label: "Bar", icon: "chart", showLabel: true }].concat(gf && gf.type === "date" ? [{ value: "line", label: "Line", showLabel: true }] : [{ value: "split", label: "Split bar", showLabel: true }]) }))
        : h(Alert, { tone: "info" }, "Charts need grouped rows. Choose a field to group by to add a chart."));
  }

  /* ---------- ReportView: the result ---------- */
  function ReportView(props) {
    var rep = props.report || {}, res = props.result || runReport(props.rows, rep, props.fields, props.now);
    var chart = null, m0 = res.measures[0];
    if (res.grouped && rep.chart && rep.chart !== "none" && res.rows.length && m0) {
      var series = res.measures.slice(0, 1).map(function (m, i) { return { key: measureKey(m), label: res.columns[i + 1].label, slot: i + 1 }; });
      if (rep.chart === "split") {
        var top = res.rows.slice().sort(function (a, b) { return (b[series[0].key] || 0) - (a[series[0].key] || 0); });
        var parts = top.slice(0, 5).map(function (r, i) { return { key: r.id, label: r.group, value: r[series[0].key] || 0, slot: i + 1 }; });
        if (top.length > 5) parts.push({ key: "other", label: "Other", value: top.slice(5).reduce(function (s, r) { return s + (r[series[0].key] || 0); }, 0) });
        chart = h(SplitBar, { parts: parts, label: series[0].label, size: "tall", legend: true, showPercentInLegend: true });
      } else if (rep.chart === "line") {
        chart = h(LineChart, { data: res.rows, x: "group", series: series, ariaLabel: rep.name });
      } else {
        chart = h(BarChart, { data: res.rows, x: "group", series: series, layout: (props.fields || []).some(function (f) { return f.key === rep.groupBy && f.type === "date"; }) ? "vertical" : "horizontal", valueLabels: res.rows.length <= 12, valueFormat: res.columns[1].format ? function (v) { return String(res.columns[1].format(v)); } : undefined, ariaLabel: rep.name });
      }
    }
    var summary = [res.count + (res.count === 1 ? " row" : " rows"), res.range ? res.range.label : null, (rep.filters || []).filter(function (f) { return f.field; }).length ? (rep.filters.filter(function (f) { return f.field; }).length + " filter" + (rep.filters.filter(function (f) { return f.field; }).length === 1 ? "" : "s")) : null, res.grouped ? res.rows.length + " groups" : null].filter(Boolean).join(" · ");
    var actions = h(R().Fragment, null,
      props.actions,
      h(Button, { size: "sm", variant: "secondary", icon: "download", disabled: !res.rows.length, onClick: function () { downloadCSV(rep.name || "report", res.rows, res.columns); } }, "Download CSV"),
      props.onPrint !== false ? h(Button, { size: "sm", variant: "secondary", icon: "printer", disabled: !res.rows.length, onClick: props.onPrint || function () { window.print(); } }, "Print") : null);
    return h("section", { className: cx("bb-report", props.className) },
      props.showHeader !== false ? h("header", { className: "bb-report-head" },
        h("div", null,
          h("h2", { className: "bb-report-title" }, rep.name || "Untitled report"),
          h("p", { className: "bb-report-meta" }, summary, props.runAt ? " · Run " + props.runAt : "")),
        h("div", { className: "bb-report-actions" }, actions)) : null,
      props.loading ? h(Skeleton, { height: 240 })
        : !res.rows.length ? h(EmptyState, { icon: "search", title: "No rows match" }, props.emptyText || "Change the date range or remove a filter.")
        : h(R().Fragment, null,
            chart ? h(ChartCard, { className: "bb-report-chartcard", title: res.columns[1] ? res.columns[1].label : "Chart", description: rep.name, data: res.rows, columns: res.columns, totals: res.totals, tableToggle: false, exportName: false, rowKey: "id" }, chart) : null,
            h(Table, { columns: res.columns, rows: res.rows, totals: Object.keys(res.totals).length ? res.totals : undefined, pageSize: props.pageSize || (res.grouped ? 0 : 25), maxHeight: props.maxHeight, searchable: !res.grouped && res.rows.length > 10 ? "Search this report" : false, caption: props.showHeader === false ? rep.name : undefined })));
  }

  /* ---------- ReportBuilder: one screen to make or edit a report ---------- */
  function ReportBuilder(props) {
    var React = R();
    var st = React.useState(function () { return Object.assign({ name: "", fields: (props.fields || []).slice(0, 4).map(function (f) { return f.key; }), filters: [], range: { preset: "30d" }, dateField: (props.fields || []).filter(function (f) { return f.type === "date"; }).map(function (f) { return f.key; })[0], chart: "none", shared: "me" }, props.initial || {}); });
    var rep = st[0];
    function set(patch) { var n = Object.assign({}, rep, patch); st[1](n); if (props.onChange) props.onChange(n); }
    var tab = React.useState(rep.groupBy ? "group" : "columns");
    var err = React.useState(null);
    var res = React.useMemo(function () { return runReport(props.rows, rep, props.fields, props.now); }, [props.rows, rep, props.fields]);
    var dateFields = (props.fields || []).filter(function (f) { return f.type === "date"; });
    var nFilters = (rep.filters || []).filter(function (f) { return f.field; }).length;
    function save() {
      if (!String(rep.name || "").trim()) { err[1]("Enter a name for the report"); return; }
      if (!rep.groupBy && !(rep.fields || []).length) { err[1](null); tab[1]("columns"); return; }
      err[1](null); if (props.onSave) props.onSave(rep);
    }
    var tabs = [{ value: "columns", label: rep.groupBy ? "Columns (not used when grouped)" : "Columns" }, { value: "filters", label: nFilters ? "Filters (" + nFilters + ")" : "Filters" }, { value: "group", label: "Group, total and chart" }];
    return h("div", { className: cx("bb-repbuild", props.className) },
      h("div", { className: "bb-repbuild-top" },
        h(Input, { label: "Report name", value: rep.name, placeholder: "For example: Wholesale sales by customer", error: err[0], onChange: function (e) { set({ name: e.target.value }); if (err[0]) err[1](null); } }),
        dateFields.length > 1 ? h(Select, { label: "Date to use", options: dateFields.map(function (f) { return { value: f.key, label: f.label }; }), value: rep.dateField, onChange: function (e) { set({ dateField: e.target.value }); } }) : null,
        dateFields.length ? h(Field, { label: "Dates" }, h(DateRange, { label: false, value: rep.range, onChange: function (r) { set({ range: r }); } })) : null,
        props.sharing !== false ? h(Field, { label: "Who can see it" }, h(SegmentedControl, { label: "Who can see it", value: rep.shared || "me", onChange: function (x) { set({ shared: x }); }, options: [{ value: "me", label: "Only me" }, { value: "team", label: "Everyone" }] })) : null),
      h("div", { className: "bb-repbuild-body" },
        h("div", { className: "bb-repbuild-panel" },
          h(Tabs, { tabs: tabs, value: tab[0], onChange: tab[1] }),
          h("div", { className: "bb-repbuild-tab" },
            tab[0] === "columns" ? (rep.groupBy ? h(Alert, { tone: "info" }, "This report is grouped, so it shows one row per group. To show every row, set Group rows by to Do not group.") : h(FieldPicker, { fields: props.fields, value: rep.fields, onChange: function (k) { set({ fields: k }); }, labels: rep.labels || {}, onLabelsChange: function (l) { set({ labels: l }); } }))
              : tab[0] === "filters" ? h(FilterRules, { fields: props.fields, value: rep.filters, onChange: function (f) { set({ filters: f }); } })
              : h(ReportSettings, { fields: props.fields, value: rep, onChange: function (v) { st[1](v); if (props.onChange) props.onChange(v); } }))),
        h("div", { className: "bb-repbuild-preview" },
          h("p", { className: "bb-fieldpick-head" }, "Preview"),
          h(ReportView, { report: rep, result: res, fields: props.fields, showHeader: true, onPrint: false, pageSize: 10, maxHeight: props.previewHeight }))),
      h("div", { className: "bb-repbuild-foot" },
        props.onCancel ? h(Button, { variant: "ghost", onClick: props.onCancel }, "Cancel") : null,
        h(Button, { variant: "primary", icon: "check", loading: props.saving, onClick: save }, props.saveLabel || "Save report")));
  }

  /* ---------- SavedReports: the list ---------- */
  function SavedReports(props) {
    var React = R();
    var del = React.useState(null);
    var reports = props.reports || [];
    var cols = [
      { key: "name", label: "Report", sortable: true, render: function (r) { return h("button", { type: "button", className: "bb-linkbtn", onClick: function () { if (props.onRun) props.onRun(r); } }, r.name); } },
      { key: "owner", label: "Made by", sortable: true },
      { key: "shared", label: "Who can see it", render: function (r) { return h(StatusPill, { tone: r.shared === "team" ? "info" : "neutral" }, r.shared === "team" ? "Everyone" : "Only me"); }, csv: function (r) { return r.shared === "team" ? "Everyone" : "Only me"; } },
      { key: "lastRun", label: "Last run", sortable: true },
      { key: "actions", label: h("span", { className: "bb-sr-only" }, "Actions"), align: "right", render: function (r) {
        var mine = !props.currentUser || r.owner === props.currentUser;
        return h("span", { className: "bb-report-rowact" },
          h(Button, { size: "sm", variant: "secondary", icon: "play", onClick: function () { if (props.onRun) props.onRun(r); } }, "Run"),
          mine && props.onEdit ? h(IconButton, { icon: "pencil", label: "Edit " + r.name, size: "sm", onClick: function () { props.onEdit(r); } }) : null,
          props.onDuplicate ? h(IconButton, { icon: "copy", label: "Make a copy of " + r.name, size: "sm", onClick: function () { props.onDuplicate(r); } }) : null,
          mine && props.onDelete ? h(IconButton, { icon: "trash", label: "Delete " + r.name, size: "sm", onClick: function () { del[1](r); } }) : null);
      } }
    ];
    return h("div", { className: cx("bb-savedreports", props.className) },
      h(Table, { columns: cols, rows: reports, rowKey: props.rowKey || "id", searchable: reports.length > 6 ? "Search reports" : false, defaultSort: { key: "name", dir: "asc" }, loading: props.loading,
        toolbar: props.onNew ? h(Button, { icon: "plus", size: "sm", onClick: props.onNew }, "New report") : null,
        empty: { icon: "file", title: "No saved reports yet", body: "Make a report and save it. It will show here so you can run it again." } }),
      h(Dialog, { open: !!del[0], title: "Delete this report?", onClose: function () { del[1](null); },
        footer: h(R().Fragment, null,
          h(Button, { variant: "ghost", onClick: function () { del[1](null); } }, "Cancel"),
          h(Button, { variant: "danger", icon: "trash", onClick: function () { var r = del[0]; del[1](null); if (props.onDelete) props.onDelete(r); } }, "Delete report")) },
        del[0] ? h("p", null, "“" + del[0].name + "” will be deleted for everyone. The data it reports on is not changed.") : null));
  }

  /* ================= Entering data and taking actions =================
     One set of rules for every pop-up, form and action button:
     - Cancel, the X and Esc always close. Clicking outside closes only when nothing has been typed.
     - With unsaved changes, closing asks "Discard changes?" (Keep editing / Discard changes).
     - While saving, nothing closes. A failed save keeps the pop-up open with everything typed.
     - Enter saves (Ctrl + Enter in a text box). Focus starts in the first field and returns on close. */
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function focusables(root) { return Array.prototype.filter.call(root.querySelectorAll(FOCUSABLE), function (el) { return el.offsetParent !== null; }); }
  function isTopLayer(root) { var all = document.querySelectorAll(".bb-modal-root"); return !all.length || all[all.length - 1] === root; }
  function useModal(open, ref, onEscape, initialFocus) {
    var React = R();
    var escRef = React.useRef(onEscape); escRef.current = onEscape;
    React.useEffect(function () {
      if (!open) return;
      var prev = document.activeElement;
      var t = setTimeout(function () {
        var root = ref.current; if (!root) return;
        var target = initialFocus ? root.querySelector(initialFocus)
          : root.querySelector('[data-autofocus], .bb-modal-body input:not([type="hidden"]):not([disabled]):not([type="checkbox"]):not([type="radio"]), .bb-modal-body select:not([disabled]), .bb-modal-body textarea:not([disabled])');
        (target || root).focus({ preventScroll: true });
      }, 20);
      function onKey(e) {
        var root = ref.current; if (!root || !isTopLayer(root)) return;
        if (e.key === "Escape") {
          if (root.querySelector(".bb-menu, .bb-dp-pop, [role='listbox']")) return; /* an open menu closes first */
          e.preventDefault(); if (escRef.current) escRef.current();
        } else if (e.key === "Tab") {
          var list = focusables(root);
          if (!list.length) { e.preventDefault(); root.focus(); return; }
          var first = list[0], last = list[list.length - 1], a = document.activeElement;
          if (e.shiftKey && (a === first || a === root || !root.contains(a))) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && (a === last || !root.contains(a))) { e.preventDefault(); first.focus(); }
        }
      }
      document.addEventListener("keydown", onKey);
      return function () { clearTimeout(t); document.removeEventListener("keydown", onKey); if (prev && prev.focus && document.body.contains(prev)) prev.focus({ preventScroll: true }); };
    }, [open]);
  }
  /* Asks before throwing away typed work. request(fn) runs fn now, or after "Discard changes". */
  function useCloseGuard(o) {
    var React = R();
    var ask = React.useState(null);
    React.useEffect(function () { if (!o.open) ask[1](null); }, [o.open]);
    function request(fn) {
      var go = fn || o.onClose;
      if (o.busy) return;
      if (o.dirty) { ask[1](function () { return go; }); return; }
      if (go) go();
    }
    return {
      asking: !!ask[0], request: request,
      keep: function () { ask[1](null); },
      discard: function () { var go = ask[0]; ask[1](null); if (o.onDiscard) o.onDiscard(); if (go) go(); }
    };
  }
  function useSubmit(onSubmit, rootRef) {
    var React = R(); var st = React.useState(false), err = React.useState(null);
    var live = React.useRef(true);
    React.useEffect(function () { live.current = true; return function () { live.current = false; }; }, []);
    function fail(x) { if (live.current) { st[1](false); err[1]((x && x.message) || "Could not save. Nothing you typed has been lost. Try again."); } }
    function run() {
      if (!onSubmit || st[0]) return;
      err[1](null);
      var r; try { r = onSubmit(); } catch (x) { fail(x); return; }
      if (r === false) { /* the form has errors: take the person to the first one */
        setTimeout(function () { var root = rootRef.current; if (root) { var bad = root.querySelector("[aria-invalid='true'], .bb-field-invalid input, .bb-field-invalid select, .bb-field-invalid textarea"); if (bad) { bad.focus(); scrollToElement(bad, { focus: false }); } } }, 0);
        return;
      }
      if (r && r.then) { st[1](true); r.then(function () { if (live.current) st[1](false); }, fail); }
    }
    return { busy: st[0], error: err[0], run: run, clear: function () { err[1](null); } };
  }
  function formKeys(submit, canSubmit) {
    return function (e) {
      if (e.key !== "Enter" || e.defaultPrevented || e.nativeEvent.isComposing) return;
      var t = e.target, tag = t.tagName;
      if (tag === "TEXTAREA" && !(e.ctrlKey || e.metaKey)) return;
      if (tag === "BUTTON" || tag === "A" || tag === "SELECT" || (tag === "INPUT" && (t.type === "checkbox" || t.type === "radio"))) return;
      e.preventDefault(); if (canSubmit()) submit();
    };
  }
  function AskBar(props) {
    return h("div", { className: "bb-askbar", role: "group", "aria-label": props.text },
      h("p", { className: "bb-askbar-text" }, h(Icon, { name: "alert", size: 18 }), props.text),
      h("div", { className: "bb-actions" },
        h(Button, { variant: "secondary", className: "bb-ask-keep", onClick: props.onKeep }, props.keepLabel || "Keep editing"),
        h(Button, { variant: "danger", onClick: props.onDiscard }, props.discardLabel || "Discard changes")));
  }
  function ActionFooter(p) {
    var pr = p.primary || {};
    return h(R().Fragment, null,
      p.destructive ? h("div", { className: "bb-actions-left" },
        h(Button, { variant: "ghost", className: "bb-btn-dangertext", icon: p.destructive.icon, disabled: p.busy || p.destructive.disabled, disabledReason: p.destructive.disabledReason, onClick: p.destructive.onClick }, p.destructive.label)) : null,
      h("div", { className: "bb-actions" },
        p.secondary ? p.secondary : null,
        p.hideCancel ? null : h(Button, { variant: "secondary", className: "bb-modal-cancel", disabled: p.busy, onClick: p.onCancel }, p.cancelLabel || "Cancel"),
        p.primary ? h(Button, {
          type: p.formId ? "submit" : "button", form: p.formId, variant: pr.tone === "danger" ? "danger" : "primary", icon: pr.icon,
          loading: p.busy, status: pr.status, disabled: pr.disabled, disabledReason: pr.disabledReason,
          onClick: p.formId ? undefined : pr.onClick
        }, pr.label || "Save") : null));
  }
  function modalParts(props, rootRef) {
    var formId = useId("bb-form");
    var sub = useSubmit(props.onSubmit, rootRef);
    var busy = !!(props.busy || sub.busy);
    var guard = useCloseGuard({ open: props.open, dirty: props.dirty, busy: busy, onClose: props.onClose, onDiscard: props.onDiscard });
    var React = R();
    React.useEffect(function () { if (!props.open) sub.clear(); }, [props.open]);
    React.useEffect(function () { if (guard.asking && rootRef.current) { var b = rootRef.current.querySelector(".bb-ask-keep"); if (b) b.focus(); } }, [guard.asking]);
    useUnsavedWarning(!!(props.open && props.dirty));
    function canSubmit() { return !busy && !(props.primary && props.primary.disabled); }
    function submit() { if (canSubmit()) sub.run(); }
    function wrapBody(cls, children) {
      var err = props.error || sub.error;
      var inner = [err ? h(Alert, { key: "err", tone: "danger", className: "bb-modal-error" }, err) : null, h(R().Fragment, { key: "c" }, children)];
      return props.onSubmit
        ? h("form", { id: formId, className: cx(cls, "bb-modal-body"), noValidate: true, onSubmit: function (e) { e.preventDefault(); submit(); }, onKeyDown: formKeys(submit, canSubmit) }, inner)
        : h("div", { className: cx(cls, "bb-modal-body") }, inner);
    }
    function footer(cls) {
      if (guard.asking) return h("footer", { className: cx(cls, "bb-modal-foot bb-modal-foot-ask") }, h(AskBar, { text: props.discardText || "Discard the changes you have made?", onKeep: guard.keep, onDiscard: guard.discard }));
      if (props.primary || props.onSubmit) return h("footer", { className: cx(cls, "bb-modal-foot") }, h(ActionFooter, {
        primary: props.primary || { label: "Save" }, secondary: props.secondary, destructive: props.destructive, cancelLabel: props.cancelLabel, hideCancel: props.hideCancel,
        busy: busy, formId: props.onSubmit ? formId : null, onCancel: function () { guard.request(); }
      }));
      return props.footer ? h("footer", { className: cls }, props.footer) : null;
    }
    return { guard: guard, busy: busy, wrapBody: wrapBody, footer: footer };
  }

  function Dialog(props) {
    var React = R();
    var titleId = useId("bb-dialog");
    var panelRef = React.useRef(null);
    var m = modalParts(props, panelRef);
    useModal(props.open, panelRef, function () { if (m.guard.asking) m.guard.keep(); else m.guard.request(); }, props.initialFocus);
    if (!props.open) return null;
    return h("div", { className: cx("bb-dialog-layer", props.inline && "bb-dialog-inline") },
      h("div", { className: "bb-dialog-scrim", onClick: function () { if (!m.guard.asking) m.guard.request(); } }),
      h("div", { className: cx("bb-dialog", "bb-modal-root", m.guard.asking && "bb-asking", props.className), role: "dialog", "aria-modal": true, "aria-labelledby": titleId, "aria-busy": m.busy || undefined, tabIndex: -1, ref: panelRef, style: { width: props.width || 440 } },
        h("header", { className: "bb-dialog-head" },
          h("div", { className: "bb-dialog-titles" },
            h("h2", { id: titleId, className: "bb-dialog-title" }, props.title),
            props.description ? h("p", { className: "bb-dialog-desc" }, props.description) : null),
          props.onClose ? h(IconButton, { icon: "x", label: "Close (Esc)", size: "sm", disabled: m.busy, onClick: function () { m.guard.request(); } }) : null),
        m.wrapBody("bb-dialog-body", props.children),
        m.footer("bb-dialog-foot")));
  }

  function Textarea(props) {
    var autoId = useId("bb-textarea"); var id = props.id || autoId;
    var rest = omit(props, ["label", "hint", "error", "className", "id", "rows"]);
    return h(Field, { id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, className: props.className },
      h("textarea", Object.assign({}, rest, { id: id, rows: props.rows || 3, className: "bb-input bb-textarea", "aria-invalid": props.error ? true : undefined, "aria-describedby": (props.error || props.hint) ? id + "-msg" : undefined })));
  }

  /* Are-you-sure for things that cannot be undone: says what will happen, can ask for a reason or for the ID to be typed. */
  function ConfirmDialog(props) {
    var React = R();
    var reason = React.useState(""), typed = React.useState(""), tried = React.useState(false);
    React.useEffect(function () { if (props.open) { reason[1](""); typed[1](""); tried[1](false); } }, [props.open]);
    var rs = props.reason, needReason = !!rs && rs.required !== false;
    var reasonOk = !needReason || reason[0].trim().length > 0;
    var typeOk = !props.typeToConfirm || typed[0].trim().toUpperCase() === String(props.typeToConfirm).toUpperCase();
    var why = !typeOk ? "Type " + props.typeToConfirm + " to confirm" : null;
    return h(Dialog, {
      open: props.open, onClose: props.onClose, title: props.title, description: props.description, width: props.width || 480, className: "bb-confirm", inline: props.inline,
      initialFocus: rs || props.typeToConfirm ? undefined : ".bb-modal-cancel",
      cancelLabel: props.cancelLabel || "Cancel",
      primary: { label: props.confirmLabel || "Confirm", tone: props.tone === "primary" ? "primary" : "danger", icon: props.icon, disabled: !!why, disabledReason: why },
      onSubmit: function () {
        tried[1](true);
        if (!reasonOk || !typeOk) return false;
        var r = props.onConfirm ? props.onConfirm(rs ? reason[0].trim() : undefined) : null;
        return Promise.resolve(r).then(function () { if (props.onClose) props.onClose(); });
      }
    },
      props.children ? h("div", { className: "bb-confirm-body" }, props.children) : null,
      rs ? h(Textarea, { label: rs.label || "Reason", hint: rs.hint || "Saved with the change history.", required: needReason, rows: 2, value: reason[0], placeholder: rs.placeholder, onChange: function (e) { reason[1](e.target.value); }, error: tried[0] && !reasonOk ? "Give a reason" : null }) : null,
      props.typeToConfirm ? h(Input, { label: "Type " + props.typeToConfirm + " to confirm", value: typed[0], autoComplete: "off", spellCheck: false, onChange: function (e) { typed[1](e.target.value); } }) : null);
  }
  function useConfirm() {
    var React = R();
    var st = React.useState(null);
    function confirm(opts) { return new Promise(function (resolve) { st[1]({ opts: opts || {}, resolve: resolve }); }); }
    var cur = st[0];
    var element = cur ? h(ConfirmDialog, Object.assign({}, cur.opts, {
      open: true, children: cur.opts.body || cur.opts.children,
      onClose: function () { cur.resolve(false); st[1](null); },
      onConfirm: function (reason) {
        var r = cur.opts.onConfirm ? cur.opts.onConfirm(reason) : null;
        return Promise.resolve(r).then(function () { cur.resolve({ reason: reason }); });
      }
    })) : null;
    return [confirm, element];
  }

  /* Leaving a page inside the app with unsaved changes. guard(go) runs go now, or after "Discard changes". */
  function useUnsavedChanges(dirty, opts) {
    useUnsavedWarning(dirty);
    var React = R(); var pend = React.useState(null);
    function guard(go) { if (!dirty) { if (go) go(); return; } pend[1](function () { return go || function () {}; }); }
    var o = opts || {};
    var element = pend[0] ? h(Dialog, {
      open: true, width: 440, title: o.title || "Leave without saving?", initialFocus: ".bb-modal-cancel",
      onClose: function () { pend[1](null); }, cancelLabel: "Keep editing",
      primary: { label: "Discard changes", tone: "danger", onClick: function () { var go = pend[0]; pend[1](null); go(); } }
    }, h("p", null, o.message || "Your changes have not been saved. If you leave now, they will be lost.")) : null;
    return { guard: guard, element: element, dirty: !!dirty };
  }

  /* A list of what to fix, shown at the top of a long form after a failed save. Each item jumps to its field. */
  function ErrorSummary(props) {
    var React = R(); var ref = React.useRef(null);
    var errs = (props.errors || []).filter(function (e) { return e && e.message; });
    React.useEffect(function () { if (errs.length && ref.current && props.autoFocus !== false) { ref.current.focus({ preventScroll: true }); scrollToElement(ref.current, { focus: false, block: "start" }); } }, [props.attempt, errs.length]);
    if (!errs.length) return null;
    return h("div", { className: cx("bb-errsum", props.className), role: "alert", tabIndex: -1, ref: ref },
      h("p", { className: "bb-errsum-title" }, h(Icon, { name: "alert", size: 18 }), props.title || (errs.length === 1 ? "Fix 1 thing before saving" : "Fix " + errs.length + " things before saving")),
      h("ul", { className: "bb-errsum-list" }, errs.map(function (e, i) {
        var text = (e.label ? e.label + ": " : "") + e.message;
        return h("li", { key: i }, e.id ? h("a", { href: "#" + e.id, onClick: function (ev) { ev.preventDefault(); var el = document.getElementById(e.id); if (el) scrollToElement(el); } }, text) : text);
      })));
  }

  /* View a group of fields, then Edit one section at a time with Cancel and Save. */
  function fieldInput(f, value, set, error, idPrefix) {
    var common = { id: idPrefix + f.key, label: f.label, required: f.required, hint: f.hint, error: error, value: value == null ? "" : value, disabled: f.readOnly };
    if (f.type === "select") return h(Select, Object.assign(common, { options: f.options || [], placeholder: f.placeholder || "Choose", onChange: function (e) { set(e.target.value); } }));
    if (f.type === "textarea") return h(Textarea, Object.assign(common, { rows: f.rows || 3, placeholder: f.placeholder, onChange: function (e) { set(e.target.value); } }));
    return h(Input, Object.assign(common, { type: f.type === "number" ? "number" : f.type === "date" ? "date" : "text", inputMode: f.type === "number" ? "decimal" : undefined, step: f.step, prefix: f.prefix, suffix: f.suffix, placeholder: f.placeholder,
      onChange: function (e) { set(f.type === "number" ? (e.target.value === "" ? null : e.target.value) : e.target.value); } }));
  }
  function showValue(f, v, values) {
    if (v == null || v === "") return h("span", { className: f.required ? "bb-review-missing" : "bb-detail-empty" }, f.required ? "Missing" : "–");
    if (f.format) return f.format(v, values);
    if (f.type === "select") { var o = (f.options || []).map(norm).find(function (x) { return String(x.value) === String(v); }); return o ? o.label : String(v); }
    if (f.type === "date") { var d = new Date(v); return isNaN(d) ? String(v) : new Intl.DateTimeFormat("en-GB").format(d); }
    return h(R().Fragment, null, f.prefix || "", String(v), f.suffix ? " " + f.suffix : "");
  }
  function EditableSection(props) {
    var React = R();
    var idp = useId("bb-es") + "-";
    var editing = React.useState(false), draft = React.useState({}), errs = React.useState({}), saving = React.useState(false), err = React.useState(null), saved = React.useState(0), asking = React.useState(false);
    var rootRef = React.useRef(null);
    var fields = props.fields || [], values = props.values || {};
    var changed = editing[0] ? fields.filter(function (f) { return String(draft[0][f.key] == null ? "" : draft[0][f.key]) !== String(values[f.key] == null ? "" : values[f.key]); }).map(function (f) { return f.key; }) : [];
    var dirty = changed.length > 0;
    useUnsavedWarning(dirty);
    var panel = useCtx("panel");
    React.useEffect(function () { if (!panel) return; panel.report(idp, dirty); return function () { panel.report(idp, false); }; }, [dirty]);
    React.useEffect(function () { if (!saved[0]) return; var t = setTimeout(function () { saved[1](0); }, 2000); return function () { clearTimeout(t); }; }, [saved[0]]);
    React.useEffect(function () {
      if (!editing[0] || !rootRef.current) return;
      var el = rootRef.current.querySelector("input:not([disabled]), select:not([disabled]), textarea:not([disabled])"); if (el) el.focus();
    }, [editing[0]]);
    React.useEffect(function () { if (asking[0] && rootRef.current) { var b = rootRef.current.querySelector(".bb-ask-keep"); if (b) b.focus(); } }, [asking[0]]);
    var locked = props.locked;
    function start() { draft[1](Object.assign({}, values)); errs[1]({}); err[1](null); asking[1](false); editing[1](true); if (props.onEditingChange) props.onEditingChange(true); }
    function stop() { editing[1](false); asking[1](false); errs[1]({}); err[1](null); if (props.onEditingChange) props.onEditingChange(false); setTimeout(function () { var b = rootRef.current && rootRef.current.querySelector(".bb-es-edit"); if (b) b.focus(); }, 0); }
    function cancel() { if (dirty) asking[1](true); else stop(); }
    function save() {
      if (saving[0]) return;
      if (!dirty) { stop(); return; }
      var e = {};
      fields.forEach(function (f) {
        var v = draft[0][f.key];
        if (f.required && (v == null || String(v).trim() === "")) e[f.key] = "Enter " + String(f.label).toLowerCase();
        else if (f.validate) { var m = f.validate(v, draft[0]); if (m) e[f.key] = m; }
      });
      errs[1](e);
      if (Object.keys(e).length) { setTimeout(function () { var bad = rootRef.current && rootRef.current.querySelector("[aria-invalid='true']"); if (bad) bad.focus(); }, 0); return; }
      var out = {}; fields.forEach(function (f) { var v = draft[0][f.key]; out[f.key] = f.type === "number" && v != null && v !== "" ? Number(v) : v; });
      saving[1](true); err[1](null);
      Promise.resolve(props.onSave ? props.onSave(out, changed) : null).then(function () { saving[1](false); saved[1](Date.now()); stop(); },
        function (x) { saving[1](false); err[1]((x && x.message) || "Could not save. Nothing you typed has been lost. Try again."); });
    }
    function onKey(e) {
      if (!editing[0]) return;
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); if (asking[0]) asking[1](false); else cancel(); return; }
      formKeys(save, function () { return !saving[0] && !asking[0]; })(e);
    }
    var cols = props.columns || 2;
    return h("section", { className: cx("bb-es", editing[0] && "bb-es-editing", saved[0] && "bb-flash", props.className), ref: rootRef, onKeyDown: onKey, "aria-busy": saving[0] || undefined },
      h("header", { className: "bb-es-head" },
        h("div", { className: "bb-es-titles" },
          h("h3", { className: "bb-es-title" }, props.title),
          props.description ? h("p", { className: "bb-es-desc" }, props.description) : null),
        saved[0] ? h("span", { className: "bb-savedtag", role: "status" }, h(Icon, { name: "check", size: 12 }), "Saved") : null,
        editing[0] ? null : locked ? h("span", { className: "bb-es-locked", title: typeof locked === "string" ? locked : "Locked" }, h(Icon, { name: "lock", size: 14 }), typeof locked === "string" ? locked : "Locked")
          : props.onSave ? h(Button, { size: "sm", variant: "secondary", icon: "pencil", className: "bb-es-edit", onClick: start, disabled: props.disabled, disabledReason: props.disabledReason, "aria-label": (props.editLabel || "Edit") + " " + (typeof props.title === "string" ? props.title.toLowerCase() : "") }, props.editLabel || "Edit") : null),
      err[0] ? h(Alert, { tone: "danger", className: "bb-es-error" }, err[0]) : null,
      editing[0]
        ? h("div", { className: cx("bb-es-grid", "bb-es-cols-" + cols) }, fields.map(function (f) {
            return h("div", { key: f.key, className: cx("bb-es-cell", (f.wide || f.type === "textarea") && "bb-es-wide") },
              fieldInput(f, draft[0][f.key], function (v) { var n = Object.assign({}, draft[0]); n[f.key] = v; draft[1](n); if (errs[0][f.key]) { var ne = Object.assign({}, errs[0]); delete ne[f.key]; errs[1](ne); } }, errs[0][f.key], idp));
          }))
        : h("dl", { className: cx("bb-es-grid", "bb-es-cols-" + cols) }, fields.map(function (f) {
            return h("div", { key: f.key, className: cx("bb-es-cell", (f.wide || f.type === "textarea") && "bb-es-wide") },
              h("dt", null, f.label), h("dd", null, f.link ? h(RecordLink, { type: f.link.type, id: f.link.id ? f.link.id(values[f.key], values) : values[f.key], showType: f.link.showType }) : showValue(f, values[f.key], values)));
          })),
      editing[0] ? h("footer", { className: "bb-es-foot" },
        asking[0] ? h(AskBar, { text: "Discard the changes to " + (typeof props.title === "string" ? props.title.toLowerCase() : "this section") + "?", onKeep: function () { asking[1](false); }, onDiscard: stop })
          : h(ActionFooter, { primary: { label: props.saveLabel || "Save changes", onClick: save }, busy: saving[0], onCancel: cancel, formId: null,
              secondary: dirty ? h("span", { className: "bb-es-count" }, changed.length === 1 ? "1 change" : changed.length + " changes") : null })) : null);
  }

  /* Messages after an action: created (with Open), done (with Undo), or failed. One place, bottom right. */
  function useToasts() {
    var React = R(); var list = React.useState([]);
    var idRef = React.useRef(0);
    function remove(id) { list[1](function (l) { return l.filter(function (t) { return t.id !== id; }); }); }
    function show(o) {
      idRef.current += 1; var id = idRef.current; var t = Object.assign({ id: id }, o);
      list[1](function (l) { return l.concat([t]).slice(-3); });
      if (!o.undo && o.tone !== "danger") setTimeout(function () { remove(id); }, o.duration || 6000);
      return id;
    }
    var element = list[0].length ? h("div", { className: "bb-toaststack", "aria-live": "polite" }, list[0].map(function (t) {
      if (t.undo) return h(UndoToast, { key: t.id, id: t.id, title: t.title, duration: t.duration, onUndo: function () { remove(t.id); t.undo(); }, onExpire: function () { remove(t.id); if (t.onExpire) t.onExpire(); } }, t.body);
      return h(Toast, { key: t.id, tone: t.tone || "success", title: t.title, onDismiss: function () { remove(t.id); },
        action: t.action ? h(Button, { size: "sm", variant: "secondary", onClick: function () { remove(t.id); t.action.onClick(); } }, t.action.label) : null }, t.body);
    })) : null;
    return { show: show, dismiss: remove, element: element };
  }

  /* ================= Linked records =================
     A linked value (the batch on a carcass, the carcasses in a batch, the customer on an order) is a
     RecordLink. Clicking it opens that record over the current one, with "Back to …" to return.
     Records stack: Back (or Esc) goes one step back, the X closes them all. Opening a record that is
     already open below jumps back to it, so people never loop. Wrap the app once in RecordLinks. */
  var CTX = {};
  function ctxOf(name) { if (!CTX[name]) CTX[name] = R().createContext(null); return CTX[name]; }
  function useCtx(name) { return R().useContext(ctxOf(name)); }
  function sameRec(a, b) { return !!(a && b && a.type && a.type === b.type && String(a.id) === String(b.id)); }
  function RecordLinks(props) {
    var React = R();
    var st = React.useState([]), stack = st[0];
    var types = props.types || {};
    function info(type) { return types[type] || {}; }
    function label(type, id) { var t = info(type); return (t.label ? t.label + " " : "") + (t.title ? t.title(id) : id); }
    var api = {
      types: types, info: info, label: label, depth: stack.length,
      canOpen: function (type) { return !!info(type).render; },
      open: function (type, id, from) {
        st[1](function (s) {
          var at = -1; s.forEach(function (e, i) { if (sameRec(e, { type: type, id: id })) at = i; });
          if (at >= 0) return s.slice(0, at + 1);                 /* already open below: go back to it */
          if (s.length && sameRec(s[0].from, { type: type, id: id })) return [];   /* the record we started from */
          return s.concat([{ type: type, id: id, from: s.length ? null : from, n: Date.now() }]);
        });
        if (props.onOpen) props.onOpen(type, id);
      },
      back: function () { st[1](function (s) { return s.slice(0, -1); }); },
      closeAll: function () { st[1]([]); }
    };
    var origin = stack.length ? stack[0].from : null;
    var layers = stack.map(function (e, i) {
      var t = info(e.type), top = i === stack.length - 1;
      var c = (t.render ? t.render(e.id, api) : null) || {};
      var prevLabel = i > 0 ? label(stack[i - 1].type, stack[i - 1].id) : origin && origin.label;
      var trail = (origin && origin.label ? [origin.label] : []).concat(stack.slice(0, i + 1).map(function (x) { return label(x.type, x.id); }));
      return h(ctxOf("record").Provider, { key: e.type + ":" + e.id + ":" + e.n, value: { type: e.type, id: e.id, label: label(e.type, e.id) } },
        h(SidePanel, {
          open: true, stackDepth: stack.length - 1 - i, className: cx("bb-recstack-layer", c.className),
          eyebrow: c.eyebrow != null ? c.eyebrow : t.label, title: c.title != null ? c.title : (t.title ? t.title(e.id) : e.id), subtitle: c.subtitle, status: c.status, stats: c.stats, tabs: c.tabs, media: c.media, loading: c.loading, footer: c.footer, width: c.width || t.width || 720,
          back: { label: prevLabel ? "Back to " + prevLabel : "Back", onClick: api.back }, trail: trail.length > 1 ? trail : null,
          openFull: c.href ? { href: c.href, label: c.hrefLabel || "Open full record" } : null,
          onClose: api.closeAll, closeLabel: stack.length > 1 ? "Close all (" + stack.length + ")" : "Close (Esc)",
          inert: !top
        }, c.body !== undefined ? c.body : c.children));
    });
    return h(ctxOf("links").Provider, { value: api }, props.children, layers);
  }
  function useRecordLinks() { return useCtx("links"); }
  /* The current record, so a link can say "Back to BEE-0412" and avoid loops. Panels and RecordReview set it for you. */
  function RecordScope(props) { return h(ctxOf("record").Provider, { value: { type: props.type, id: props.id, label: props.label } }, props.children); }
  function RecordLink(props) {
    var links = useCtx("links"), here = useCtx("record");
    var ids = Array.isArray(props.id) ? props.id : [props.id];
    ids = ids.filter(function (x) { return x != null && x !== ""; });
    if (!ids.length) return h("span", { className: "bb-detail-empty" }, props.emptyText || "–");
    var t = links ? links.info(props.type) : {};
    var can = links && links.canOpen(props.type);
    function one(id, i) {
      var text = props.label && ids.length === 1 ? props.label : (props.showType && t.label ? t.label + " " : "") + (t.title ? t.title(id) : id);
      var full = (t.label ? t.label + " " : "") + (t.title ? t.title(id) : id);
      if (!can) return props.href ? h("a", { key: i, href: typeof props.href === "function" ? props.href(id) : props.href, className: "bb-reclink" }, text) : h("span", { key: i }, text);
      return h("button", { key: i, type: "button", className: cx("bb-reclink", props.className), title: "Open " + full,
        onClick: function (e) { e.stopPropagation(); e.preventDefault(); links.open(props.type, id, here); },
        onKeyDown: function (e) { if (e.key === "Enter" || e.key === " ") e.stopPropagation(); } },
        t.icon && props.icon !== false ? h(Icon, { name: t.icon, size: 14, className: "bb-reclink-icon" }) : null,
        h("span", { className: "bb-reclink-text" }, text),
        h(Icon, { name: "arrow-right", size: 12, className: "bb-reclink-go" }));
    }
    if (ids.length === 1) return one(ids[0], 0);
    var max = props.max || 12;
    return h("span", { className: "bb-reclinks" }, ids.slice(0, max).map(one), ids.length > max ? h("span", { className: "bb-reclinks-more" }, "+" + (ids.length - max) + " more") : null);
  }

  /* ================= Stage tracker =================
     Where a record is in its life (killed, hanging, cutting, packed, sold), who did each step and when,
     and what is still needed before it can move on. */
  function StageTracker(props) {
    var stages = props.stages || [];
    var cur = -1; stages.forEach(function (s, i) { if (s.key === props.current) cur = i; });
    if (cur < 0 && props.complete) cur = stages.length;
    var held = props.held, nx = props.next;
    var needs = (nx && nx.needs) || [];
    var missing = needs.filter(function (n) { return !n.done; });
    var nextStage = stages[cur + 1];
    return h("section", { className: cx("bb-stages", props.size === "sm" && "bb-stages-sm", props.className), "aria-label": props.label || "Progress" },
      h("ol", { className: "bb-stages-list" }, stages.map(function (s, i) {
        var state = s.state || (i < cur ? "done" : i === cur ? (held ? "held" : "current") : "todo");
        var meta = state === "done" ? [s.who, s.when ? h(Time, { key: "t", value: s.when, live: false }) : null].filter(Boolean)
          : (state === "current" || state === "held") && s.since ? ["Since ", h(Time, { key: "t", value: s.since, live: false })]
          : state === "todo" && s.hint ? [s.hint] : [];
        return h("li", { key: s.key, className: cx("bb-stage", "bb-stage-" + state), "aria-current": state === "current" || state === "held" ? "step" : undefined },
          h("span", { className: "bb-stage-mark", "aria-hidden": true }, state === "done" ? h(Icon, { name: "check", size: 14 }) : state === "held" ? h(Icon, { name: "pause", size: 14 }) : i + 1),
          h("span", { className: "bb-stage-text" },
            h("span", { className: "bb-stage-label" }, s.label, h("span", { className: "bb-sr-only" }, state === "done" ? ", done" : state === "current" ? ", current stage" : state === "held" ? ", on hold" : ", to do")),
            meta.length ? h("span", { className: "bb-stage-meta" }, meta.length === 2 && state === "done" ? [meta[0], " · ", meta[1]] : meta) : null));
      })),
      held ? h("div", { className: "bb-stages-held", role: "status" }, h(Icon, { name: "pause", size: 16 }), h("span", null, h("strong", null, held.title || "On hold"), held.reason ? " · " + held.reason : null), held.action ? h(Button, { size: "sm", variant: "secondary", onClick: held.action.onClick }, held.action.label) : null)
      : nx && nextStage ? h("div", { className: "bb-stages-next" },
        h("div", { className: "bb-stages-next-text" },
          h("p", { className: "bb-stages-next-title" }, nx.title || "To move to " + nextStage.label.toLowerCase()),
          needs.length ? h("ul", { className: "bb-stages-needs" }, needs.map(function (n, i) {
            return h("li", { key: i, className: n.done ? "bb-need-done" : "bb-need-todo" },
              h("span", { className: "bb-need-mark", "aria-hidden": true }, n.done ? h(Icon, { name: "check", size: 12 }) : null),
              h("span", null, n.label, h("span", { className: "bb-sr-only" }, n.done ? ", done" : ", still needed")),
              n.detail ? h("span", { className: "bb-need-detail" }, n.detail) : null);
          })) : null),
        nx.label ? h(Button, { size: "sm", icon: nx.icon, onClick: nx.onClick, disabled: !!missing.length || nx.disabled, disabledReason: missing.length ? "Still needed: " + missing.map(function (m) { return m.label.charAt(0).toLowerCase() + m.label.slice(1); }).join(", ") : nx.disabledReason }, nx.label) : null) : null);
  }

  /* ================= Trace view =================
     The chain from farm to customer for any record, one column per step. Click an item to see only
     what it is linked to (a carcass shows its batch, packs, orders and customers). The arrow opens the
     record over the page. Recall list: everything downstream as a table to print or download. */
  function TraceView(props) {
    var React = R();
    var levels = props.levels || [];
    var mode = React.useState(props.defaultMode || "chain");
    var pin = React.useState(null), hov = React.useState(null), more = React.useState({});
    var links = useCtx("links"), here = useCtx("record");
    var limit = props.limit || 6;
    var focusLi = -1;
    levels.forEach(function (lv, li) { (lv.items || []).forEach(function (it) { if (props.focus && String(it.id) === String(props.focus.id) && (!props.focus.level || props.focus.level === lv.key)) focusLi = li; }); });
    function K(li, id) { return li + ":" + id; }
    function linkedTo(sel) {
      if (!sel) return null;
      var at = sel.indexOf(":"), li0 = +sel.slice(0, at), id0 = sel.slice(at + 1), set = {};
      set[sel] = true;
      var fr = [id0], li;
      for (li = li0; li > 0 && fr.length; li--) {
        var up = [];
        (levels[li].items || []).forEach(function (it) { if (fr.indexOf(String(it.id)) >= 0) (it.from || []).forEach(function (f) { if (up.indexOf(String(f)) < 0) up.push(String(f)); }); });
        up.forEach(function (f) { set[K(li - 1, f)] = true; }); fr = up;
      }
      fr = [id0];
      for (li = li0 + 1; li < levels.length && fr.length; li++) {
        var down = (levels[li].items || []).filter(function (it) { return (it.from || []).some(function (f) { return fr.indexOf(String(f)) >= 0; }); }).map(function (it) { return String(it.id); });
        down.forEach(function (d) { set[K(li, d)] = true; }); fr = down;
      }
      return set;
    }
    var pinned = pin[0], conn = linkedTo(pinned || hov[0]);
    var pinnedItem = null;
    if (pinned) { var pa = pinned.indexOf(":"), pli = +pinned.slice(0, pa); pinnedItem = { level: levels[pli], item: (levels[pli].items || []).find(function (it) { return String(it.id) === pinned.slice(pa + 1); }) }; }
    function itemLabel(lv, it) { return (lv.noun || lv.label) + " " + (it.title || it.id); }
    function scopeItems(li) { var all = levels[li].items || []; var c = linkedTo(pinned); return c ? all.filter(function (it) { return c[K(li, String(it.id))]; }) : all; }

    var cols = props.layout === "columns";
    var chain = h("div", { className: cols ? "bb-trace-scroll" : "bb-trace-rowswrap" },
      h("div", { className: cols ? "bb-trace-cols" : "bb-trace-rows", style: cols ? { gridTemplateColumns: "repeat(" + levels.length + ", minmax(" + (props.columnWidth || 176) + "px, 1fr))" } : undefined }, levels.map(function (lv, li) {
        var items = lv.items || [];
        var open = more[0][li];
        var shown = items.filter(function (it, i) { return open || i < limit || (conn && conn[K(li, String(it.id))]); });
        var linkedCount = conn ? items.filter(function (it) { return conn[K(li, String(it.id))]; }).length : null;
        return h("section", { key: lv.key || li, className: cx("bb-trace-col", li === focusLi && "bb-trace-col-focus"), "aria-label": lv.label },
          h("header", { className: "bb-trace-colhead" },
            h("span", { className: "bb-trace-coltitle" }, lv.label),
            h("span", { className: "bb-trace-count" }, conn && linkedCount !== items.length ? linkedCount + " of " + items.length : items.length)),
          h("ul", { className: "bb-trace-items" }, shown.map(function (it) {
            var k = K(li, String(it.id)), on = conn ? !!conn[k] : true, isFocus = li === focusLi && props.focus && String(props.focus.id) === String(it.id);
            var type = it.type || lv.type, canOpen = links && type && links.canOpen(type);
            return h("li", { key: k, className: cx("bb-trace-item", !on && "bb-trace-dim", pinned === k && "bb-trace-pinned", isFocus && "bb-trace-focus"),
                onMouseEnter: function () { hov[1](k); }, onMouseLeave: function () { hov[1](null); } },
              h("button", { type: "button", className: "bb-trace-select", "aria-pressed": pinned === k, title: "Show only what " + itemLabel(lv, it) + " is linked to",
                  onClick: function () { pin[1](pinned === k ? null : k); }, onFocus: function () { hov[1](k); }, onBlur: function () { hov[1](null); } },
                h("span", { className: "bb-trace-title" }, it.title || it.id, isFocus ? h("span", { className: "bb-trace-tag" }, "Tracing") : null),
                it.sub ? h("span", { className: "bb-trace-sub" }, it.sub) : null,
                it.status ? h("span", { className: "bb-trace-status" }, h(StatusPill, { tone: it.tone || "neutral" }, it.status)) : null),
              canOpen ? h(IconButton, { icon: "arrow-right", label: "Open " + itemLabel(lv, it), size: "sm", variant: "ghost", className: "bb-trace-open", onClick: function () { links.open(type, it.id, here); } }) : null);
          })),
          items.length > limit ? h("button", { type: "button", className: "bb-linkbtn bb-trace-more", onClick: function () { var n = Object.assign({}, more[0]); n[li] = !open; more[1](n); } }, open ? "Show fewer" : "Show all " + items.length) : null);
      })));

    var rl = props.recall || {};
    var rli = rl.level != null ? (typeof rl.level === "number" ? rl.level : levels.findIndex(function (l) { return l.key === rl.level; })) : levels.length - 1;
    var rlv = levels[rli] || { items: [] };
    var rrows = (rli >= 0 ? scopeItems(rli) : []).map(function (it) { return Object.assign({ id: it.id, title: it.title || it.id, sub: it.sub }, it.meta); });
    var rcols = rl.columns || [{ key: "title", label: rlv.noun || rlv.label }, { key: "sub", label: "Details" }];
    if (rlv.type) rcols = rcols.map(function (c, i) { return i === 0 && !c.link ? Object.assign({}, c, { link: { type: rlv.type, id: function (r) { return r.id; } } }) : c; });
    var downstream = levels.map(function (lv, li) { return { lv: lv, li: li }; }).filter(function (x) { return x.li > (focusLi >= 0 ? focusLi : -1) || (pinned && x.li > +pinned.slice(0, pinned.indexOf(":"))); });
    var scopeName = pinnedItem && pinnedItem.item ? itemLabel(pinnedItem.level, pinnedItem.item) : props.subject || "this record";
    var recall = h("div", { className: "bb-trace-recall" },
      h("dl", { className: "bb-chartstats bb-trace-recallstats" }, downstream.map(function (x) {
        return h("div", { key: x.li, className: "bb-chartstat" }, h("dt", null, x.lv.label), h("dd", null, scopeItems(x.li).length));
      }).concat((pinned ? [] : rl.totals || []).map(function (t, i) { return h("div", { key: "t" + i, className: "bb-chartstat" }, h("dt", null, t.label), h("dd", null, t.value)); }))),
      h(Table, { caption: (rlv.label || "Records") + " to contact", rows: rrows, rowKey: "id", columns: rcols, fullscreen: false, density: "md",
        toolbar: h(R().Fragment, null,
          h(Button, { size: "sm", variant: "secondary", icon: "download", onClick: function () { downloadCSV((props.exportName || "recall") + "-" + String(scopeName).toLowerCase().replace(/[^a-z0-9]+/g, "-"), rrows, rcols); } }, "Download CSV"),
          h(Button, { size: "sm", variant: "secondary", icon: "printer", onClick: function () { window.print(); } }, "Print")) }));

    return h("section", { className: cx("bb-trace", mode[0] === "recall" && "bb-trace-recallmode", props.className), "aria-label": props.title || "Trace" },
      h("header", { className: "bb-trace-head" },
        h("div", { className: "bb-trace-heading" },
          props.title ? h("h2", { className: "bb-card-title" }, props.title) : null,
          h("p", { className: "bb-card-desc" }, mode[0] === "history"
            ? "Everything recorded about " + scopeName + " and about everything it came from and went to."
            : mode[0] === "recall"
            ? (pinnedItem ? "Everything that came from " + scopeName + "." : props.recallDescription || "Everything downstream, and who received it.")
            : pinnedItem ? h(R().Fragment, null, "Showing what ", h("strong", null, scopeName), " is linked to. ", h("button", { type: "button", className: "bb-linkbtn", onClick: function () { pin[1](null); } }, "Show everything"))
            : props.description || "Click anything to see only what it is linked to.")),
        h("div", { className: "bb-card-actions" }, props.actions,
          h(SegmentedControl, { label: "Show", value: mode[0], onChange: mode[1], options: [{ value: "chain", label: "Chain" }].concat(props.history ? [{ value: "history", label: "History" }] : []).concat([{ value: "recall", label: "Recall list" }]) }))),
      mode[0] === "recall" ? recall : mode[0] === "history" && props.history ? historyView() : chain);
    function historyView() {
      var key = pinned || (focusLi >= 0 && props.focus ? K(focusLi, String(props.focus.id)) : null);
      if (!key) return h(EmptyState, { compact: true, icon: "history", title: "Click something in the chain first" });
      var set = linkedTo(key), linked = Object.keys(set).map(function (k) { var a = k.indexOf(":"), li = +k.slice(0, a); return { level: levels[li].key, type: levels[li].type, id: k.slice(a + 1) }; });
      var a = key.indexOf(":"), li0 = +key.slice(0, a), lv0 = levels[li0], it0 = (lv0.items || []).find(function (x) { return String(x.id) === key.slice(a + 1); }) || { id: key.slice(a + 1) };
      return h(ChainTimeline, Object.assign({ stages: props.historyStages, exportName: "history-" + String(it0.id).toLowerCase() }, props.historyOptions, { events: props.history({ level: lv0.key, type: lv0.type, id: it0.id }, linked) || [] }));
    }
  }

  /* ================= Chain timeline =================
     Everything that happened to a pack (or carcass, batch, order) and to everything it came from:
     farm, abattoir, intake, storage, butchery, packing, dispatch. Who did it, where, the readings,
     and which record each event belongs to. Grouped by stage, with the time between stages. */
  var TL_DATE = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });
  var TL_TIME = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
  var TL_FULL = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  function gapText(ms) {
    var hrs = ms / 3600000;
    if (hrs < 20) return null;
    var d = Math.round(hrs / 24);
    return d === 1 ? "1 day later" : d + " days later";
  }
  function ChainTimeline(props) {
    var React = R();
    var stages = props.stages || [];
    var all = (props.events || []).slice().sort(function (a, b) { return toDate(a.when) - toDate(b.when); });
    var onlyDate = function (e) { return e.dateOnly || isDateOnly(e.when); };
    var stageF = React.useState([]), problems = React.useState(false), order = React.useState(props.order || "oldest");
    var stageOf = {}; stages.forEach(function (s, i) { stageOf[s.key] = Object.assign({ i: i }, s); });
    var isProblem = function (e) { return e.tone === "warning" || e.tone === "danger" || (e.check && e.check.ok === false); };
    var shown = all.filter(function (e) { return (!stageF[0].length || stageF[0].indexOf(e.stage) >= 0) && (!problems[0] || isProblem(e)); });
    /* summary: who handled it, at which stages; checks; time from first to last */
    var people = [], byWho = {};
    all.forEach(function (e) { if (!e.who) return; if (!byWho[e.who]) { byWho[e.who] = []; people.push(e.who); } var st = (stageOf[e.stage] || {}).label || e.stage; if (byWho[e.who].indexOf(st) < 0) byWho[e.who].push(st); });
    var checks = all.filter(function (e) { return e.check; }), failed = checks.filter(function (e) { return e.check.ok === false; });
    var places = []; all.forEach(function (e) { if (e.where && places.indexOf(e.where) < 0) places.push(e.where); });
    var spanDays = all.length > 1 ? dayDiff(toDate(all[0].when), toDate(all[all.length - 1].when)) : 0;
    /* worked-out durations between stages, in days: "Slaughter to butchery 15 days" */
    var firstOf = {}; all.forEach(function (e) { if (!firstOf[e.stage]) firstOf[e.stage] = toDate(e.when); });
    var durations = (props.durations || []).map(function (x) {
      var a = firstOf[x.from], b = firstOf[x.to]; if (!a || !b) return null;
      var n = dayDiff(a, b); return { label: x.label, value: n + (n === 1 ? " day" : " days"), sub: x.sub || (TL_DATE.format(a) + " – " + TL_DATE.format(b)), warn: x.max != null && n > x.max };
    }).filter(Boolean);
    /* group consecutive events by stage, in time order */
    var groups = [];
    shown.forEach(function (e) { var g = groups[groups.length - 1]; if (!g || g.stage !== e.stage) groups.push(g = { stage: e.stage, events: [] }); g.events.push(e); });
    if (order[0] === "newest") { groups.reverse(); groups.forEach(function (g) { g.events = g.events.slice().reverse(); }); }
    var csvCols = [{ key: "when", label: "When" }, { key: "stage", label: "Stage" }, { key: "title", label: "What happened" }, { key: "who", label: "Who" }, { key: "where", label: "Where" }, { key: "record", label: "Record" }, { key: "details", label: "Details" }];
    function csvRows() { return shown.map(function (e) { return { when: onlyDate(e) ? DFMT_Y.format(toDate(e.when)) : TL_FULL.format(toDate(e.when)), stage: (stageOf[e.stage] || {}).label || e.stage, title: e.title, who: e.who || "", where: e.where || "", record: e.record ? (e.record.label || e.record.id) : "", details: (e.details || []).map(function (d) { return d.label + ": " + d.value; }).join("; ") + (e.note ? (e.details && e.details.length ? "; " : "") + e.note : "") }; }); }
    function toggleStage(k) { var v = stageF[0].slice(), at = v.indexOf(k); if (at >= 0) v.splice(at, 1); else v.push(k); stageF[1](v); }
    var counts = {}; all.forEach(function (e) { counts[e.stage] = (counts[e.stage] || 0) + 1; });
    var lastDay = null;
    return h("section", { className: cx("bb-ctl", props.className), "aria-label": props.label || "History" },
      props.summary !== false ? h("dl", { className: "bb-chartstats bb-ctl-summary" },
        h("div", { className: "bb-chartstat" }, h("dt", null, "Handled by"), h("dd", null, people.length + (people.length === 1 ? " person" : " people")), h("p", { className: "bb-chartstat-sub" }, people.slice(0, 4).join(", ") + (people.length > 4 ? " and " + (people.length - 4) + " more" : ""))),
        durations.length || props.places === false ? null : h("div", { className: "bb-chartstat" }, h("dt", null, "Places"), h("dd", null, places.length), h("p", { className: "bb-chartstat-sub" }, places.slice(0, 3).join(", ") + (places.length > 3 ? "…" : ""))),
        checks.length ? h("div", { className: cx("bb-chartstat", failed.length && "bb-ctl-stat-warn") }, h("dt", null, props.checkLabel || "Checks"), h("dd", null, checks.length), h("p", { className: "bb-chartstat-sub" }, failed.length ? failed.length + " out of range" : "All in range")) : null,
        durations.map(function (x) { return h("div", { key: x.label, className: cx("bb-chartstat", x.warn && "bb-ctl-stat-warn") }, h("dt", null, x.label), h("dd", null, x.value), h("p", { className: "bb-chartstat-sub" }, x.sub)); }),
        all.length > 1 && (!durations.length || props.spanLabel) ? h("div", { className: "bb-chartstat" }, h("dt", null, props.spanLabel || "First to last"), h("dd", null, spanDays + (spanDays === 1 ? " day" : " days")), h("p", { className: "bb-chartstat-sub" }, TL_DATE.format(toDate(all[0].when)) + " – " + TL_DATE.format(toDate(all[all.length - 1].when)))) : null) : null,
      people.length && props.people !== false ? h("div", { className: "bb-ctl-people" },
        h("p", { className: "bb-ctl-people-title" }, "Who handled it"),
        h("ul", null, people.map(function (p) { return h("li", { key: p }, h("span", { className: "bb-avatar bb-avatar-sm", "aria-hidden": true }, p.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase()), h("span", null, h("strong", null, p), " · " + byWho[p].join(", ").toLowerCase())); }))) : null,
      h("div", { className: "bb-ctl-tools" },
        h("div", { className: "bb-ctl-stagefilter", role: "group", "aria-label": "Show stages" },
          h("button", { type: "button", className: cx("bb-chip", !stageF[0].length && "bb-chip-on"), "aria-pressed": !stageF[0].length, onClick: function () { stageF[1]([]); } }, "All stages"),
          stages.filter(function (s) { return counts[s.key]; }).map(function (s) {
            var on = stageF[0].indexOf(s.key) >= 0;
            return h("button", { key: s.key, type: "button", className: cx("bb-chip", on && "bb-chip-on"), "aria-pressed": on, onClick: function () { toggleStage(s.key); } }, s.label, h("span", { className: "bb-chip-count" }, counts[s.key]));
          })),
        h("div", { className: "bb-ctl-right" },
          h(Switch, { label: "Problems only", checked: problems[0], onChange: function (e) { problems[1](e.target.checked); } }),
          h(SegmentedControl, { label: "Order", value: order[0], onChange: order[1], options: [{ value: "oldest", label: "Oldest first" }, { value: "newest", label: "Newest first" }] }),
          h(IconButton, { icon: "download", label: "Download CSV", size: "sm", variant: "outline", onClick: function () { downloadCSV(props.exportName || "history", csvRows(), csvCols); } }),
          h(IconButton, { icon: "printer", label: "Print", size: "sm", variant: "outline", onClick: function () { window.print(); } }))),
      !groups.length ? h(EmptyState, { compact: true, icon: "history", title: problems[0] ? "No problems recorded" : "Nothing to show" }, problems[0] ? "Every check on this chain was in range." : "Change the stages shown.")
      : h("ol", { className: "bb-ctl-groups" }, groups.map(function (g, gi) {
        var st = stageOf[g.stage] || { label: g.stage };
        var first = toDate(g.events[0].when), last = toDate(g.events[g.events.length - 1].when);
        var prev = gi > 0 ? groups[gi - 1] : null;
        var gap = prev ? gapText(Math.abs(first - toDate(prev.events[prev.events.length - 1].when))) : null;
        lastDay = null; /* each stage shows the date on its first event */
        return h("li", { key: gi, className: "bb-ctl-group" },
          gap ? h("p", { className: "bb-ctl-gap" }, gap) : null,
          h("header", { className: "bb-ctl-stage" },
            h("span", { className: "bb-ctl-stageicon", "aria-hidden": true }, h(Icon, { name: st.icon || "clock", size: 16 })),
            h("h4", { className: "bb-ctl-stagename" }, st.label),
            h("span", { className: "bb-ctl-stagespan" }, g.events.length + (g.events.length === 1 ? " event" : " events") + " · " + TL_DATE.format(first) + (TL_DATE.format(first) !== TL_DATE.format(last) ? " – " + TL_DATE.format(last) : ""))),
          h("ol", { className: "bb-ctl-events" }, g.events.map(function (e) {
            var d = toDate(e.when), day = TL_DATE.format(d), showDay = day !== lastDay, only = onlyDate(e); lastDay = day;
            var bad = isProblem(e);
            return h("li", { key: e.id, className: cx("bb-ctl-event", bad && "bb-ctl-problem", e.tone && "bb-ctl-tone-" + e.tone) },
              h("time", { className: "bb-ctl-when", dateTime: only ? isoDay(d) : d.toISOString(), title: only ? DFMT_Y.format(d) + " (date only)" : TL_FULL.format(d) }, showDay || only ? h("span", { className: "bb-ctl-day" }, day) : null, only ? null : h("span", { className: "bb-ctl-time" }, TL_TIME.format(d))),
              h("span", { className: "bb-ctl-dot", "aria-hidden": true }, bad ? h(Icon, { name: "alert", size: 12 }) : null),
              h("div", { className: "bb-ctl-body" },
                h("div", { className: "bb-ctl-head" },
                  h("p", { className: "bb-ctl-title" }, e.title, bad ? h("span", { className: "bb-sr-only" }, " (problem)") : null),
                  e.record ? h("div", { className: "bb-ctl-record" }, h(RecordLink, { type: e.record.type, id: e.record.id, label: e.record.label, showType: true })) : null),
                e.who || e.where ? h("p", { className: "bb-ctl-meta" }, [e.who, e.where].filter(Boolean).join(" · ")) : null,
                e.details && e.details.length ? h("dl", { className: "bb-ctl-details" }, e.details.map(function (x, i) {
                  return h("div", { key: i, className: cx("bb-ctl-detail", x.tone && "bb-flag-" + x.tone) }, h("dt", null, x.label), h("dd", null, x.value));
                })) : null,
                e.note ? h("p", { className: "bb-ctl-note" }, e.note) : null));
          })));
      })));
  }

  /* ================= Saved views =================
     Named sets of filters, conditions, sort and columns, shown as tabs. Favourites are the tabs;
     every view is in "All views". Views that find problems (missing details, delayed) flag their
     count, and show a tick when there are none. Team views come from the app; people save their own. */
  function viewState(v) {
    v = v || {};
    return { filters: v.filters || [], rules: v.rules || [], match: v.match === "any" ? "any" : "all", sort: v.sort || null, columns: v.columns || null, layout: v.layout || null };
  }
  function stateKey(st) {
    var f = (st.filters || []).filter(function (x) { return x.values && x.values.length; }).map(function (x) { return [x.key, x.values.slice().sort()]; }).sort();
    var r = (st.rules || []).filter(function (x) { return x.field; }).map(function (x) { return [x.field, x.op, x.value == null ? "" : x.value]; });
    return JSON.stringify([f, r, r.length > 1 ? st.match : "all", st.sort || null, st.columns || null, st.layout || null]);
  }
  function matchViewRows(rows, st, opts) {
    opts = opts || {};
    var fm = fieldMap(opts.fields || []);
    var rules = (st.rules || []).filter(function (r) { return r.field; });
    var out = matchFilters(rows || [], st.filters || [], opts.filters || []);
    if (rules.length) out = out.filter(function (row) {
      var test = function (r) { return testRule(row, r, fm[r.field]); };
      return st.match === "any" ? rules.some(test) : rules.every(test);
    });
    if (st.sort && st.sort.key) {
      var k = st.sort.key, dir = st.sort.dir === "desc" ? -1 : 1;
      out = out.slice().sort(function (a, b) {
        var x = a[k], y = b[k];
        if (x == null || x === "") return 1; if (y == null || y === "") return -1;
        return dir * ((typeof x === "number" && typeof y === "number") ? x - y : String(x).localeCompare(String(y), "en-GB", { numeric: true }));
      });
    }
    return out;
  }
  function useSavedViews(o) {
    var React = R();
    var key = o.storageKey ? "bb-views:" + o.storageKey : null;
    var team = (o.views || []).map(function (v) { return Object.assign({ shared: true, builtIn: true, owner: o.teamLabel || "Team" }, v); });
    var store = React.useState(function () { return readStore(key, null) || { mine: [], fav: null }; });
    var mine = store[0].mine || [];
    var all = team.concat(mine);
    var fav = store[0].fav || team.filter(function (v) { return v.favourite !== false; }).map(function (v) { return v.id; }).concat(mine.map(function (v) { return v.id; }));
    fav = fav.filter(function (id) { return all.some(function (v) { return v.id === id; }); });
    var act = usePageState(o.pageKey || "view", o.defaultView || (fav[0] || (all[0] && all[0].id)));
    var active = all.find(function (v) { return v.id === act[0]; }) || all[0] || null;
    var draftSt = React.useState(null);
    var base = viewState(active);
    if (!base.layout && o.defaultLayout) base.layout = o.defaultLayout;
    var draft = draftSt[0] || base;
    var dirty = !!draftSt[0] && stateKey(draftSt[0]) !== stateKey(base);
    function persist(next) { store[1](next); writeStore(key, next); if (o.onChange) o.onChange(next.mine, next.fav); }
    function select(id) { act[1](id); draftSt[1](null); }
    function setDraft(patch) { draftSt[1](Object.assign({}, draft, patch)); } /* kept even when it matches the view, so an empty "Add filter" chip stays while values are picked */
    function changes() {
      if (!dirty) return [];
      var c = [], d = draftSt[0];
      if (stateKey(Object.assign({}, base, { filters: d.filters })) !== stateKey(base)) c.push("filters");
      if (stateKey(Object.assign({}, base, { rules: d.rules, match: d.match })) !== stateKey(base)) c.push("conditions");
      if (JSON.stringify(d.sort || null) !== JSON.stringify(base.sort || null)) c.push("sort");
      if (JSON.stringify(d.columns || null) !== JSON.stringify(base.columns || null)) c.push("columns");
      if ((d.layout || null) !== (base.layout || null)) c.push("layout");
      return c;
    }
    function nameTaken(name, exceptId) { var n = String(name || "").trim().toLowerCase(); return all.some(function (v) { return v.id !== exceptId && String(v.name).trim().toLowerCase() === n; }); }
    var api = {
      views: all, active: active, draft: draft, dirty: dirty, changes: changes(),
      favourites: fav.map(function (id) { return all.find(function (v) { return v.id === id; }); }).filter(Boolean),
      isFavourite: function (id) { return fav.indexOf(id) >= 0; },
      canEdit: function (v) { return !!v && !v.builtIn && (!v.owner || !o.user || v.owner === o.user); },
      nameTaken: nameTaken,
      select: select, setDraft: setDraft,
      reset: function () { draftSt[1](null); },
      apply: function (rows, v) { return matchViewRows(rows, v ? viewState(v) : draft, o); },
      saveAs: function (opts) {
        var v = Object.assign({ id: "v" + Date.now().toString(36), owner: o.user || "Me" }, viewState(draft), { name: opts.name, description: opts.description || "", shared: !!opts.shared, alert: !!opts.alert });
        persist({ mine: mine.concat([v]), fav: opts.favourite === false ? fav : fav.concat([v.id]) });
        act[1](v.id); draftSt[1](null); return v;
      },
      save: function () {
        if (!api.canEdit(active)) return;
        persist({ mine: mine.map(function (v) { return v.id === active.id ? Object.assign({}, v, viewState(draft)) : v; }), fav: fav });
        draftSt[1](null);
      },
      update: function (id, patch) { persist({ mine: mine.map(function (v) { return v.id === id ? Object.assign({}, v, patch) : v; }), fav: fav }); },
      duplicate: function (v) {
        var n = 2, name = v.name + " (copy)"; while (nameTaken(name)) { name = v.name + " (copy " + n + ")"; n++; }
        var c = Object.assign({}, viewState(v.id === (active && active.id) ? draft : v), { id: "v" + Date.now().toString(36), name: name, description: v.description || "", alert: !!v.alert, shared: false, owner: o.user || "Me" });
        persist({ mine: mine.concat([c]), fav: fav.concat([c.id]) }); act[1](c.id); draftSt[1](null); return c;
      },
      remove: function (id) {
        persist({ mine: mine.filter(function (v) { return v.id !== id; }), fav: fav.filter(function (x) { return x !== id; }) });
        if (active && active.id === id) { var next = fav.filter(function (x) { return x !== id; })[0] || (team[0] && team[0].id); act[1](next); draftSt[1](null); }
      },
      toggleFavourite: function (id) {
        var on = fav.indexOf(id) >= 0;
        if (on && fav.length === 1) return false; /* keep at least one tab */
        persist({ mine: mine, fav: on ? fav.filter(function (x) { return x !== id; }) : fav.concat([id]) });
        return true;
      },
      move: function (id, dir) {
        var i = fav.indexOf(id), j = i + dir; if (i < 0 || j < 0 || j >= fav.length) return;
        var n = fav.slice(); n[i] = n[j]; n[j] = id; persist({ mine: mine, fav: n });
      }
    };
    return api;
  }

  /* ================= Layouts: Table, Board, Calendar =================
     One set of records, drawn three ways. Filters, search, tabs and the count stay the same;
     only the drawing changes. The choice is kept in the page address and saved with a view. */
  var LAYOUTS = {
    table: { label: "Table", icon: "table" },
    board: { label: "Board", icon: "board" },
    calendar: { label: "Calendar", icon: "calendar" }
  };
  function useLayout(o) {
    o = o || {};
    var avail = (o.layouts || ["table"]).filter(function (k) { return LAYOUTS[k]; });
    var def = o.defaultLayout && avail.indexOf(o.defaultLayout) >= 0 ? o.defaultLayout : avail[0];
    var ps = usePageState(o.pageKey || "layout", def);
    var sv = o.views;
    var cur = sv ? (sv.draft.layout || def) : ps[0];
    if (avail.indexOf(cur) < 0) cur = def;
    function set(k) { if (avail.indexOf(k) < 0) return; if (sv) sv.setDraft({ layout: k }); ps[1](k); }
    var first = R().useRef(true);
    R().useEffect(function () {
      /* A link that names a layout opens it, even if the view saves another one (the view then shows as changed). */
      if (first.current) { first.current = false; if (sv && ps[0] && ps[0] !== cur && avail.indexOf(ps[0]) >= 0 && readUrlParam(o.pageKey || "layout") != null) { sv.setDraft({ layout: ps[0] }); return; } }
      if (sv && ps[0] !== cur) ps[1](cur);
    }, [cur]);
    return { layout: cur, setLayout: set, layouts: avail, defaultLayout: def };
  }
  function LayoutSwitcher(props) {
    var avail = (props.layouts || []).filter(function (k) { return LAYOUTS[k]; });
    if (avail.length < 2) return null;
    return h(SegmentedControl, { className: cx("bb-layoutswitch", props.className), label: props.label || "Show as",
      value: props.value, onChange: props.onChange,
      options: avail.map(function (k) { return { value: k, label: (props.labels && props.labels[k]) || LAYOUTS[k].label, icon: LAYOUTS[k].icon, showLabel: true }; }) });
  }
  function ViewCount(props) {
    var n = props.count;
    if (n == null) return null;
    if (props.alert) return n > 0
      ? h("span", { className: "bb-views-count bb-views-count-warn", title: n + (n === 1 ? " needs" : " need") + " attention" }, h(Icon, { name: "alert", size: 12 }), n)
      : h("span", { className: "bb-views-count bb-views-count-ok", title: "None. All clear" }, h(Icon, { name: "check", size: 12 }), h("span", { className: "bb-sr-only" }, "none"));
    return h("span", { className: "bb-views-count" }, n);
  }
  function SavedViews(props) {
    var React = R();
    var sv = props.views;
    var menu = React.useState(false), menuRef = usePopover(menu);
    var q = React.useState("");
    var dlg = React.useState(null);
    var cf = useConfirm(), confirm = cf[0];
    var toasts = useToasts();
    var tabs = sv.favourites.slice();
    var temp = sv.active && tabs.indexOf(sv.active) < 0 ? sv.active : null;
    if (temp) tabs.push(temp);
    var noun = props.noun || "view";
    function count(v) { return props.counts ? props.counts[v.id] : props.rows ? sv.apply(props.rows, v).length : null; }
    function menuFor(v) {
      var items = [];
      if (sv.canEdit(v)) items.push({ label: "Rename or describe", icon: "pencil", onClick: function () { dlg[1]({ mode: "edit", view: v }); } });
      items.push({ label: "Duplicate", icon: "copy", onClick: function () { var c = sv.duplicate(v); toasts.show({ title: "“" + c.name + "” saved as your view" }); } });
      if (sv.canEdit(v)) items.push({ label: v.shared ? "Make private" : "Share with the team", icon: "users", onClick: function () { sv.update(v.id, { shared: !v.shared }); toasts.show({ title: v.shared ? "Only you can see “" + v.name + "”" : "“" + v.name + "” is shared with the team" }); } });
      if (sv.isFavourite(v.id) && sv.favourites.length > 1) {
        var at = sv.favourites.indexOf(v);
        if (at > 0) items.push({ label: "Move left", icon: "arrow-left", onClick: function () { sv.move(v.id, -1); } });
        if (at < sv.favourites.length - 1) items.push({ label: "Move right", icon: "arrow-right", onClick: function () { sv.move(v.id, 1); } });
        items.push({ label: "Remove from tabs", icon: "star", onClick: function () { sv.toggleFavourite(v.id); toasts.show({ title: "“" + v.name + "” removed from tabs", body: "It is still in All views.", undo: function () { sv.toggleFavourite(v.id); } }); } });
      }
      if (sv.canEdit(v)) items.push({ label: "Delete view", icon: "trash", tone: "danger", onClick: function () {
        confirm({ title: "Delete the view “" + v.name + "”?", confirmLabel: "Delete view", body: h("p", null, v.shared ? "It is shared, so it will go for everyone in the team. The " + noun + "s themselves are not changed." : "The " + noun + "s themselves are not changed."),
          onConfirm: function () { sv.remove(v.id); toasts.show({ title: "View deleted" }); } });
      } });
      return items;
    }
    function tab(v) {
      var on = sv.active && sv.active.id === v.id, isTemp = v === temp;
      return h("div", { key: v.id, className: cx("bb-views-tabwrap", on && "bb-views-on", isTemp && "bb-views-temp") },
        h("button", { type: "button", role: "tab", "aria-selected": on, tabIndex: on ? 0 : -1, className: "bb-views-tab", title: v.description || undefined,
            onClick: function () { sv.select(v.id); if (props.onSelect) props.onSelect(v); },
            onKeyDown: function (e) {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault(); var i = tabs.indexOf(v), n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
              sv.select(n.id); setTimeout(function () { var el = document.querySelector(".bb-views-on .bb-views-tab"); if (el) el.focus(); }, 0);
            } },
          v.shared && !v.builtIn ? h(Icon, { name: "users", size: 14, className: "bb-views-shared" }) : null,
          h("span", { className: "bb-views-name" }, v.name),
          h(ViewCount, { count: count(v), alert: v.alert })),
        isTemp ? h(IconButton, { icon: "star", label: "Add “" + v.name + "” to tabs", size: "sm", variant: "ghost", className: "bb-views-addfav", onClick: function () { sv.toggleFavourite(v.id); } }) : null,
        on ? h(MenuButton, { items: menuFor(v), label: "Options for the view “" + v.name + "”" }) : null);
    }
    var term = q[0].trim().toLowerCase();
    var listed = sv.views.filter(function (v) { return !term || String(v.name).toLowerCase().indexOf(term) >= 0 || String(v.description || "").toLowerCase().indexOf(term) >= 0; });
    var sections = [
      { title: "Team views", items: listed.filter(function (v) { return v.builtIn || (v.shared && !sv.canEdit(v)); }) },
      { title: "Shared by you", items: listed.filter(function (v) { return !v.builtIn && v.shared && sv.canEdit(v); }) },
      { title: "Only you", items: listed.filter(function (v) { return !v.builtIn && !v.shared; }) }
    ].filter(function (s) { return s.items.length; });
    var activeView = sv.active;
    var ch = sv.changes;
    return h("div", { className: cx("bb-views", props.className) },
      h("div", { className: "bb-views-bar" },
        h("div", { className: "bb-views-tabs", role: "tablist", "aria-label": props.label || "Saved views" }, tabs.map(tab)),
        h("div", { className: "bb-views-tools" },
          h("div", { className: "bb-chipwrap", ref: menuRef },
            h(Button, { size: "sm", variant: "ghost", iconRight: "chevron-down", "aria-haspopup": "dialog", "aria-expanded": menu[0], onClick: function () { menu[1](!menu[0]); q[1](""); } }, "All views (" + sv.views.length + ")"),
            menu[0] ? h("div", { className: "bb-menu bb-menu-right bb-views-menu", role: "dialog", "aria-label": "All views" },
              h("div", { className: "bb-views-menu-search" }, h(Input, { size: "sm", icon: "search", placeholder: "Find a view", "aria-label": "Find a view", value: q[0], autoFocus: true, onChange: function (e) { q[1](e.target.value); } })),
              sections.length ? sections.map(function (s) {
                return h("div", { key: s.title, className: "bb-views-menu-section" },
                  h("p", { className: "bb-views-menu-title" }, s.title),
                  h("ul", null, s.items.map(function (v) {
                    var fv = sv.isFavourite(v.id);
                    return h("li", { key: v.id, className: cx("bb-views-menu-row", sv.active && sv.active.id === v.id && "bb-views-menu-on") },
                      h("button", { type: "button", className: cx("bb-views-star", fv && "bb-views-star-on"), "aria-pressed": fv, title: fv ? "Remove from tabs" : "Add to tabs", "aria-label": (fv ? "Remove “" : "Add “") + v.name + (fv ? "” from tabs" : "” to tabs"),
                        onClick: function () { if (!sv.toggleFavourite(v.id)) toasts.show({ tone: "info", title: "Keep at least one tab" }); } }, h(Icon, { name: "star", size: 16 })),
                      h("button", { type: "button", className: "bb-views-menu-pick", onClick: function () { sv.select(v.id); menu[1](false); if (props.onSelect) props.onSelect(v); } },
                        h("span", { className: "bb-views-menu-name" }, v.name, h(ViewCount, { count: count(v), alert: v.alert })),
                        v.description ? h("span", { className: "bb-views-menu-desc" }, v.description) : null));
                  })));
              }) : h("p", { className: "bb-views-menu-empty" }, "No views match “" + q[0] + "”"))
            : null),
          h(Button, { size: "sm", variant: "secondary", icon: "plus", onClick: function () { dlg[1]({ mode: "new" }); } }, "Save view"))),
      activeView && (activeView.description || sv.dirty) ? h("div", { className: cx("bb-views-info", sv.dirty && "bb-views-info-dirty") },
        sv.dirty ? h(R().Fragment, null,
          h("p", { className: "bb-views-info-text", role: "status" }, h("strong", null, "Changed: "), ch.join(", ") + ". ", h("span", null, "These changes are not saved to “" + activeView.name + "”.")),
          h("div", { className: "bb-actions" },
            h(Button, { size: "sm", variant: "ghost", onClick: sv.reset }, "Discard"),
            sv.canEdit(activeView) ? h(Button, { size: "sm", variant: "secondary", onClick: function () { dlg[1]({ mode: "new" }); } }, "Save as new view") : null,
            sv.canEdit(activeView) ? h(Button, { size: "sm", onClick: function () { sv.save(); toasts.show({ title: "“" + activeView.name + "” updated" }); } }, "Save to this view")
              : h(Button, { size: "sm", onClick: function () { dlg[1]({ mode: "new" }); } }, "Save as new view")))
        : h("p", { className: "bb-views-info-text" }, activeView.description)) : null,
      dlg[0] ? h(SaveViewDialog, { mode: dlg[0].mode, view: dlg[0].view, sv: sv, noun: noun, onClose: function () { dlg[1](null); },
        onSaved: function (v, mode) { dlg[1](null); toasts.show({ title: mode === "edit" ? "View updated" : "“" + v.name + "” saved", body: mode === "edit" ? null : (v.shared ? "Shared with the team." : "Only you can see it.") + " It is " + (sv.isFavourite(v.id) || mode === "new" ? "in your tabs." : "in All views.") }); } }) : null,
      cf[1], toasts.element);
  }
  function SaveViewDialog(props) {
    var React = R();
    var v = props.view || {}, edit = props.mode === "edit";
    var name = React.useState(edit ? v.name : ""), desc = React.useState(edit ? v.description || "" : ""), shared = React.useState(edit ? !!v.shared : false);
    var fav = React.useState(true), alert = React.useState(edit ? !!v.alert : false), err = React.useState(null);
    var dirty = edit ? (name[0] !== v.name || desc[0] !== (v.description || "") || shared[0] !== !!v.shared || alert[0] !== !!v.alert) : !!(name[0] || desc[0]);
    return h(Dialog, { open: true, onClose: props.onClose, dirty: dirty, width: 520, title: edit ? "Rename or describe the view" : "Save view",
      description: edit ? null : "Saves the filters, conditions, sort and columns you have now. The " + props.noun + "s themselves are not changed.",
      primary: { label: edit ? "Save changes" : "Save view" },
      onSubmit: function () {
        var n = name[0].trim();
        if (!n) { err[1]("Enter a name"); return false; }
        if (props.sv.nameTaken(n, edit ? v.id : null)) { err[1]("There is already a view called “" + n + "”. Choose another name."); return false; }
        if (edit) { props.sv.update(v.id, { name: n, description: desc[0].trim(), shared: shared[0], alert: alert[0] }); props.onSaved(Object.assign({}, v, { name: n, shared: shared[0] }), "edit"); }
        else { var nv = props.sv.saveAs({ name: n, description: desc[0].trim(), shared: shared[0], favourite: fav[0], alert: alert[0] }); props.onSaved(nv, "new"); }
      } },
      h(Input, { label: "Name", required: true, value: name[0], placeholder: "For example: Farms missing details", error: err[0], onChange: function (e) { name[1](e.target.value); err[1](null); } }),
      h(Textarea, { label: "What it is for", rows: 2, value: desc[0], hint: "Shown under the tabs, so everyone uses the view the same way.", placeholder: "For example: Farms we cannot pay or trace until these are filled in", onChange: function (e) { desc[1](e.target.value); } }),
      h(RadioGroup, { label: "Who can see it", name: "bb-view-share", value: shared[0] ? "team" : "me", onChange: function (val) { shared[1](val === "team"); }, options: [{ value: "me", label: "Only me" }, { value: "team", label: "Everyone in the team" }] }),
      edit ? null : h(Checkbox, { label: "Show it as a tab", hint: "Otherwise it is under All views.", checked: fav[0], onChange: function (e) { fav[1](e.target.checked); } }),
      h(Checkbox, { label: "This view finds problems", hint: "The tab count shows as a warning when there are any, and a tick when there are none.", checked: alert[0], onChange: function (e) { alert[1](e.target.checked); } }));
  }
  /* The Conditions button: rules such as "is empty", "is in the past", "more than 90 days ago", with All or Any. */
  function ViewConditions(props) {
    var React = R();
    var sv = props.views, open = React.useState(false);
    var rules = React.useState([]), match = React.useState("all");
    var n = (sv.draft.rules || []).filter(function (r) { return r.field; }).length;
    function start() { rules[1]((sv.draft.rules || []).slice()); match[1](sv.draft.match || "all"); open[1](true); }
    var dirty = open[0] && (stateKey({ rules: rules[0], match: match[0] }) !== stateKey({ rules: sv.draft.rules, match: sv.draft.match }));
    return h(R().Fragment, null,
      h(Button, { size: "sm", variant: n ? "secondary" : "ghost", icon: "filter", className: cx("bb-views-condbtn", n && "bb-views-condbtn-on"), onClick: start, "aria-haspopup": "dialog" }, n ? "Conditions (" + n + ")" : "Conditions"),
      open[0] ? h(Dialog, { open: true, width: 760, title: "Conditions", description: props.description || "Find rows by what is filled in, empty or overdue. For example: any of the contact details is empty.", dirty: dirty,
          onClose: function () { open[1](false); }, primary: { label: "Apply" },
          destructive: n ? { label: "Clear all", onClick: function () { sv.setDraft({ rules: [], match: "all" }); open[1](false); } } : undefined,
          onSubmit: function () { sv.setDraft({ rules: rules[0].filter(function (r) { return r.field; }), match: match[0] }); open[1](false); } },
        h(FilterRules, { fields: props.fields, value: rules[0], onChange: rules[1], match: match[0], onMatchChange: match[1], addLabel: "Add condition", emptyText: "No conditions yet." })) : null);
  }

  /* ================= BinGrid, BandKey, binScales (2.1) =================
     One run of racking seen from the front, drawn to scale. Bays left to right, levels bottom to top.
     Colour comes from a named scale (data); BandKey draws the key from the same scale. */
  var binScales = {
    fullness: { id: "fullness", label: "Fullness", bands: [
      { key: "empty", label: "Empty", tone: "good2" },
      { key: "lt50", label: "Under 50%", tone: "good1" },
      { key: "50to89", label: "50 to 89%", tone: "warn1" },
      { key: "90to99", label: "90 to 99%", tone: "warn2" },
      { key: "full", label: "Full", tone: "bad1" },
      { key: "over", label: "Over-full", tone: "bad2" },
      { key: "off", label: "Not in use", tone: "off" }] },
    oldest: { id: "oldest", label: "Oldest date", bands: [
      { key: "empty", label: "Empty", tone: "none" },
      { key: "6m", label: "6 months or more left", tone: "good2" },
      { key: "3to6m", label: "3 to 6 months", tone: "warn1" },
      { key: "1to3m", label: "1 to 3 months", tone: "warn2" },
      { key: "lt30", label: "Under 30 days", tone: "bad2" }] },
    pickOrder: { id: "pickOrder", label: "Pick order", bands: [
      { key: "a", label: "Picks 1 to 10, 21 to 30 …", tone: "ink1" },
      { key: "b", label: "Picks 11 to 20, 31 to 40 …", tone: "ink2" },
      { key: "none", label: "Not picked", tone: "none" }] },
    binType: { id: "binType", label: "Bin type", bands: [
      { key: "shelf", label: "Shelf", tone: "ink1" },
      { key: "pick", label: "Pick bin", tone: "series1" },
      { key: "pallet", label: "Pallet storage", tone: "series2" },
      { key: "off", label: "Not in use", tone: "off" },
      { key: "missing", label: "No bin here", tone: "missing" },
      { key: "new", label: "New bin", tone: "new" }] }
  };
  /* Pick order band from a pick number: alternating bands of 10. */
  binScales.pickBand = function (n) { return n == null ? "none" : (Math.floor((n - 1) / 10) % 2 ? "b" : "a"); };
  /* Fullness band from a count and a capacity. */
  binScales.fullnessBand = function (count, max, inUse) {
    if (inUse === false) return "off"; if (!count) return "empty"; if (!max) return "lt50";
    var p = count / max; return p > 1 ? "over" : p >= 1 ? "full" : p >= 0.9 ? "90to99" : p >= 0.5 ? "50to89" : "lt50";
  };
  /* Oldest-date band from days left. */
  binScales.oldestBand = function (days) {
    if (days == null) return "empty"; return days < 30 ? "lt30" : days < 91 ? "1to3m" : days < 182 ? "3to6m" : "6m";
  };

  function bandOf(scale, key) {
    var bs = (scale && scale.bands) || [];
    for (var i = 0; i < bs.length; i++) if (bs[i].key === key) return bs[i];
    return null;
  }

  function BandKey(props) {
    var scale = props.scale || { bands: [] }, counts = props.counts || null;
    var bands = scale.bands.filter(function (b) { return !(props.hide || []).includes(b.key); });
    return h("div", { className: cx("bb-bandkey", props.className), role: "list", "aria-label": props.title || ((scale.label || "Key") + " key") },
      props.title !== false ? h("span", { className: "bb-bandkey-title" }, props.title || scale.label) : null,
      bands.map(function (b) {
        return h("span", { key: b.key, className: "bb-bandkey-item", role: "listitem" },
          h("span", { className: "bb-bandkey-sw bb-bin-tone", "data-tone": b.tone, "aria-hidden": true }),
          h("span", null, b.label, counts && counts[b.key] != null ? h("span", { className: "bb-bandkey-n" }, " " + counts[b.key]) : null));
      }));
  }

  function BinGrid(props) {
    var React = R();
    var L = Object.assign({ bay: "Bay", level: "Level", missing: "no bin here", held: "held stock", selected: "selected", isNew: "new",
      empty: "No bins in this run", emptyBody: null, selectBay: "Tick every bin in bay", selectLevel: "Tick every bin on level", grid: "Bins" }, props.labels || {});
    var bays = props.bays || [], levels = props.levels || [], cells = props.cells || [];
    var scale = props.scale || binScales.fullness;
    var mode = props.mode || "view";
    var ppm = props.pxPerMetre || 56;
    var touch = React.useState(false), isTouch = touch[0], setTouch = touch[1];
    var rootRef = React.useRef(null);
    React.useEffect(function () { var el = rootRef.current; if (el && el.closest && el.closest(".bb-touch")) setTouch(true); }, []);
    var minC = props.minCell || (isTouch ? 48 : 44);

    var selArr = props.selected || [];
    var sel = {}; selArr.forEach(function (c) { sel[c] = true; });

    // Position map: bay index x level index -> cell
    var bi = {}, li = {}; bays.forEach(function (b, i) { bi[b.key] = i; }); levels.forEach(function (l, i) { li[l.key] = i; });
    var pos = {}, list = [];
    cells.forEach(function (c) {
      var x = bi[c.bay], y = li[c.level]; if (x == null || y == null) return;
      var sx = Math.max(1, c.spanBays || 1), sy = Math.max(1, c.spanLevels || 1);
      var it = { c: c, x: x, y: y, sx: sx, sy: sy };
      list.push(it);
      for (var a = 0; a < sx; a++) for (var b = 0; b < sy; b++) pos[(x + a) + ":" + (y + b)] = it;
    });
    var usable = list.filter(function (it) { return !it.c.missing; });

    var foc = React.useState(null), focus = foc[0], setFocus = foc[1];
    var focusCode = focus || (usable[0] && usable[0].c.code);
    var btnRefs = React.useRef({});

    function spoken(c) {
      if (c.spoken) return c.spoken;
      var b = bandOf(scale, c.band);
      var parts = [c.code];
      if (c.type) parts.push(c.type);
      if (b) parts.push(b.label.toLowerCase());
      if (c.label != null && c.label !== "" && !(b && String(c.label) === b.label)) parts.push(String(c.label));
      if (c.marker) parts.push(L.held);
      if (c.state === "new") parts.push(L.isNew);
      return parts.join(", ");
    }
    function move(it, dx, dy) {
      var x = it.x, y = it.y;
      for (var guard = 0; guard < 200; guard++) {
        x += dx; y += dy;
        if (x < 0 || y < 0 || x >= bays.length || y >= levels.length) return null;
        var n = pos[x + ":" + y];
        if (n && n !== it && !n.c.missing) return n;
      }
      return null;
    }
    function go(n) { if (!n) return; setFocus(n.c.code); var el = btnRefs.current[n.c.code]; if (el) el.focus(); }
    function toggle(codes) {
      if (!props.onSelectionChange) return;
      var all = codes.every(function (c) { return sel[c]; });
      var next = selArr.filter(function (c) { return !(all && codes.includes(c)); });
      if (!all) codes.forEach(function (c) { if (!sel[c]) next.push(c); });
      props.onSelectionChange(next);
    }
    function activate(it, how) {
      if (mode === "select" && how !== "open") toggle([it.c.code]);
      else if (props.onSelect) props.onSelect(it.c.code, it.c);
    }
    function onKey(e, it) {
      var k = e.key;
      if (k === "ArrowRight") { e.preventDefault(); go(move(it, 1, 0)); }
      else if (k === "ArrowLeft") { e.preventDefault(); go(move(it, -1, 0)); }
      else if (k === "ArrowUp") { e.preventDefault(); go(move(it, 0, 1)); }
      else if (k === "ArrowDown") { e.preventDefault(); go(move(it, 0, -1)); }
      else if (k === "Home") { e.preventDefault(); go(usable[0]); }
      else if (k === "End") { e.preventDefault(); go(usable[usable.length - 1]); }
      else if (k === "Enter") { e.preventDefault(); if (props.onSelect) props.onSelect(it.c.code, it.c); }
      else if (k === " ") { e.preventDefault(); if (props.onSelectionChange) toggle([it.c.code]); else if (props.onSelect) props.onSelect(it.c.code, it.c); }
    }

    // Keep proportions: raise the scale so the smallest bin still fits its text (up to maxPxPerMetre), then clamp.
    if (!props.pxPerMetre) {
      var dims = bays.map(function (b) { return b.width || 1; }).concat(levels.map(function (l) { return l.height || 0.5; }));
      var smallest = dims.length ? Math.min.apply(null, dims) : 1;
      ppm = Math.min(props.maxPxPerMetre || 110, Math.max(ppm, minC / smallest));
    }
    var colW = bays.map(function (b) { return Math.max(minC, Math.round((b.width || 1) * ppm)); });
    var rowH = levels.map(function (l) { return Math.max(minC, Math.round((l.height || 0.5) * ppm)); });
    var nL = levels.length;
    var gridStyle = {
      gridTemplateColumns: "auto " + colW.map(function (w) { return w + "px"; }).join(" "),
      gridTemplateRows: rowH.slice().reverse().map(function (r) { return r + "px"; }).join(" ") + " auto"
    };

    var head = (props.title || props.facts || props.actions) ? h("div", { className: "bb-bingrid-head" },
      h("div", { className: "bb-bingrid-headtext" },
        props.title ? h("h3", { className: "bb-bingrid-title" }, props.title) : null,
        props.facts ? h("p", { className: "bb-bingrid-facts" }, props.facts) : null),
      props.actions ? h("div", { className: "bb-bingrid-actions" }, props.actions) : null) : null;

    var body;
    if (props.loading) {
      body = h("div", { className: "bb-bingrid-loading", "aria-busy": true }, h(Skeleton, { height: Math.min(220, nL * minC || 140), radius: 8 }));
    } else if (props.error) {
      body = h(Alert, { tone: "danger", title: typeof props.error === "string" ? props.error : (props.errorTitle || "Bins could not be loaded"), action: props.onRetry ? h(Button, { size: "sm", onClick: props.onRetry }, props.retryLabel || "Try again") : null }, typeof props.error === "string" ? null : props.error);
    } else if (!bays.length || !levels.length || !list.length) {
      body = h(EmptyState, { compact: true, icon: "box", title: L.empty }, L.emptyBody);
    } else {
      var kids = [];
      // level labels (column 1)
      levels.forEach(function (l, i) {
        var r = nL - i;
        var codes = usable.filter(function (it) { return it.y <= i && i < it.y + it.sy; }).map(function (it) { return it.c.code; });
        var lab = l.label || ("L" + (i + 1));
        kids.push(mode === "select" && codes.length ? h("button", { key: "l" + i, type: "button", className: "bb-bingrid-axis bb-bingrid-lv", style: { gridColumn: 1, gridRow: r },
          "aria-label": L.selectLevel + " " + lab, onClick: function () { toggle(codes); } }, lab)
          : h("span", { key: "l" + i, className: "bb-bingrid-axis bb-bingrid-lv", style: { gridColumn: 1, gridRow: r }, "aria-hidden": true }, lab));
      });
      // bay labels (last row)
      bays.forEach(function (b, i) {
        var codes = usable.filter(function (it) { return it.x <= i && i < it.x + it.sx; }).map(function (it) { return it.c.code; });
        var lab = b.label || String(i + 1);
        kids.push(mode === "select" && codes.length ? h("button", { key: "b" + i, type: "button", className: "bb-bingrid-axis bb-bingrid-bay", style: { gridColumn: i + 2, gridRow: nL + 1 },
          "aria-label": L.selectBay + " " + lab, onClick: function () { toggle(codes); } }, lab)
          : h("span", { key: "b" + i, className: "bb-bingrid-axis bb-bingrid-bay", style: { gridColumn: i + 2, gridRow: nL + 1 }, "aria-hidden": true }, lab));
      });
      // cells
      list.forEach(function (it) {
        var c = it.c, gc = (it.x + 2) + " / span " + it.sx, gr = (nL - it.y - it.sy + 1) + " / span " + it.sy;
        if (c.missing) {
          kids.push(h("span", { key: c.code || ("m" + it.x + "-" + it.y), className: "bb-bin bb-bin-missing", style: { gridColumn: gc, gridRow: gr }, role: "img", "aria-label": (c.code ? c.code + ", " : "") + L.missing }));
          return;
        }
        var b = bandOf(scale, c.band);
        var tone = c.state === "off" ? "off" : (b ? b.tone : "none");
        var isSel = !!sel[c.code];
        kids.push(h("button", {
          key: c.code, type: "button", ref: function (el) { btnRefs.current[c.code] = el; },
          className: cx("bb-bin", "bb-bin-tone", isSel && "bb-bin-selected", c.state === "new" && "bb-bin-new", c.state === "empty" && "bb-bin-empty"),
          "data-tone": tone, style: { gridColumn: gc, gridRow: gr },
          tabIndex: c.code === focusCode ? 0 : -1,
          "aria-label": spoken(c) + (isSel ? ", " + L.selected : ""),
          "aria-pressed": mode === "select" ? isSel : undefined,
          onFocus: function () { setFocus(c.code); },
          onClick: function () { activate(it); },
          onKeyDown: function (e) { onKey(e, it); }
        },
          c.label != null && c.label !== "" ? h("span", { className: "bb-bin-label" }, c.label) : null,
          c.marker ? h("span", { className: "bb-bin-dot", "aria-hidden": true }) : null,
          isSel ? h("span", { className: "bb-bin-tick", "aria-hidden": true }, h(Icon, { name: "check", size: 14 })) : null));
      });
      body = h("div", { className: "bb-bingrid-scroll" },
        h("div", { className: cx("bb-bingrid-grid", mode === "select" && "bb-bingrid-selecting"), role: "group", "aria-roledescription": "bin grid",
          "aria-label": (typeof props.title === "string" ? props.title + ". " : "") + L.grid + ". Arrow keys move, Enter opens" + (props.onSelectionChange ? ", Space ticks." : "."),
          style: gridStyle }, kids));
    }

    return h("section", { ref: rootRef, className: cx("bb-bingrid", props.className) },
      head, body,
      props.showKey !== false && !props.loading && !props.error && list.length ? h(BandKey, { scale: scale, counts: props.keyCounts, hide: props.keyHide, title: props.keyTitle }) : null);
  }

  /* ================= FloorPlan (2.1): a room drawn to scale from above =================
     View mode. Items (runs, rails, pallet bays, zones) and doors placed in metres.
     Colours come from the same scales as BinGrid. Overlaps and items outside the room are found here. */
  function fpProblems(items, room) {
    var out = {};
    function add(k, msg) { (out[k] = out[k] || []).push(msg); }
    var E = 1e-6;
    items.forEach(function (a) {
      if (a.kind === "zone") return;
      if (a.x < -E || a.y < -E || a.x + a.w > room.w + E || a.y + a.h > room.h + E) add(a.key, "outside the room");
    });
    for (var i = 0; i < items.length; i++) for (var j = i + 1; j < items.length; j++) {
      var a = items[i], b = items[j];
      if (a.kind === "zone" || b.kind === "zone") continue;
      if (a.x < b.x + b.w - E && b.x < a.x + a.w - E && a.y < b.y + b.h - E && b.y < a.y + a.h - E) {
        add(a.key, "overlaps " + (b.label || b.key)); add(b.key, "overlaps " + (a.label || a.key));
      }
    }
    return out;
  }
  /* Door swing: the area a door leaf sweeps into the room. Racking (not zones) inside it blocks the door. */
  function fpDoorBlocks(doors, items, room) {
    var E = 1e-6;
    return (doors || []).map(function (d) {
      var w = d.w || 1, r = d.double ? w / 2 : w, a = d.at, z;
      if (d.wall === "N") z = { x: a, y: 0, w: w, h: r };
      else if (d.wall === "S") z = { x: a, y: room.h - r, w: w, h: r };
      else if (d.wall === "W") z = { x: 0, y: a, w: r, h: w };
      else z = { x: room.w - r, y: a, w: r, h: w };
      return (items || []).filter(function (it) {
        return it.kind !== "zone" && it.x < z.x + z.w - E && z.x < it.x + it.w - E && it.y < z.y + z.h - E && z.y < it.y + it.h - E;
      }).map(function (it) { return it.label || it.key; });
    });
  }
  /* Everything a layout draft needs for the draft bar: blockers (overlaps, outside the room) and warnings (door swing blocked). */
  function floorPlanChecks(room, items, doors, labels) {
    var L = Object.assign({ overlaps: "overlaps", outside: "sits outside the room", swing: "swing blocked by", door: "Door",
      wallN: "north wall", wallE: "east wall", wallS: "south wall", wallW: "west wall", on: "on" }, labels || {});
    var blockers = [], warnings = [], E = 1e-6; items = items || []; doors = doors || [];
    if (!room) return { blockers: blockers, warnings: warnings };
    for (var i = 0; i < items.length; i++) for (var j = i + 1; j < items.length; j++) {
      var a = items[i], b = items[j];
      if (a.kind === "zone" || b.kind === "zone") continue;
      if (a.x < b.x + b.w - E && b.x < a.x + a.w - E && a.y < b.y + b.h - E && b.y < a.y + a.h - E)
        blockers.push({ key: a.key, other: b.key, text: (a.label || a.key) + " " + L.overlaps + " " + (b.label || b.key) });
    }
    items.forEach(function (a) {
      if (a.kind === "zone") return;
      if (a.x < -E || a.y < -E || a.x + a.w > room.w + E || a.y + a.h > room.h + E) blockers.push({ key: a.key, text: (a.label || a.key) + " " + L.outside });
    });
    var wn = { N: L.wallN, E: L.wallE, S: L.wallS, W: L.wallW };
    fpDoorBlocks(doors, items, room).forEach(function (names, k) {
      if (!names.length) return;
      var d = doors[k];
      warnings.push({ door: k, text: (d.label || (L.door + " " + L.on + " " + wn[d.wall])) + ": " + L.swing + " " + names.join(", ") });
    });
    return { blockers: blockers, warnings: warnings };
  }
  function fpM(n) { return (Math.round(n * 100) / 100).toLocaleString("en-GB", { maximumFractionDigits: 2 }); }

  /* Snap one axis: try the item's two edges against the targets, else round to the grid step. */
  function fpSnapAxis(start, size, targets, step, tol) {
    var best = null;
    targets.forEach(function (t) {
      var d1 = Math.abs(start - t), d2 = Math.abs(start + size - t);
      if (d1 <= tol && (!best || d1 < best.d)) best = { d: d1, v: t, g: t };
      if (d2 <= tol && (!best || d2 < best.d)) best = { d: d2, v: t - size, g: t };
    });
    if (best) return { v: fpR(best.v), guide: best.g };
    return { v: fpR(Math.round(start / step) * step), guide: null };
  }
  function fpR(v) { return Math.round(v * 10000) / 10000; }
  function fpWallLen(room, wall) { return wall === "N" || wall === "S" ? room.w : room.h; }
  function fpNearestWall(room, mx, my) {
    var c = [["N", my], ["S", room.h - my], ["W", mx], ["E", room.w - mx]];
    c.sort(function (a, b) { return Math.abs(a[1]) - Math.abs(b[1]); });
    var wall = c[0][0];
    return { wall: wall, along: wall === "N" || wall === "S" ? mx : my, dist: Math.abs(c[0][1]) };
  }

  function FloorPlan(props) {
    var React = R();
    var L = Object.assign({ run: "run of racking", rail: "rail", pallet: "pallet bays", zone: "zone", by: "by", m: "m",
      door: "door", doubleDoor: "double door", problem: "Problem", empty: "No layout for this store yet", emptyBody: null,
      noItems: "Nothing placed in this room yet", plan: "Floor plan", scaleBar: "1 m",
      hint: "Tab moves through items in walking order, Enter selects, Escape clears.",
      editHint: "Drag to move. Arrow keys nudge, Shift for 10 steps. R rotates. Escape clears.",
      rotate: "Rotate", addDoors: "Add doors", deleteDoor: "Delete door", addDoorsHint: "Click near a wall to add a door.",
      wallN: "north wall", wallE: "east wall", wallS: "south wall", wallW: "west wall", along: "along", wide: "wide",
      doorKeys: "Arrow keys slide it along the wall, Delete removes it.", check: "Check", swing: "swing blocked by" }, props.labels || {});
    var room = props.room, doorsIn = props.doors || [];
    var itemsIn = props.items || [];
    var scale = props.scale || binScales.fullness;
    var editing = !!props.editing;
    var step = props.snapStep || 0.05;
    var wm = useWidth(), wrapRef = wm[0], W = wm[1];
    var svgRef = React.useRef(null), justDragged = React.useRef(false);
    var hv = React.useState(null), hover = hv[0], setHover = hv[1];
    var dg = React.useState(null), drag = dg[0], setDragState = dg[1], dragRef = React.useRef(null);
    function setDrag(v) { dragRef.current = v; setDragState(v); }
    var ds = React.useState(null), doorSel = ds[0], setDoorSel = ds[1];
    var ad = React.useState(false), adding = ad[0], setAdding = ad[1];
    var selected = props.selected != null ? props.selected : null;
    var ruler = props.showRuler !== false;
    React.useEffect(function () { if (!editing) { setAdding(false); setDoorSel(null); setDrag(null); } }, [editing]);

    // the drag preview replaces one item or door while it moves
    var items = itemsIn, doors = doorsIn;
    if (drag && drag.kind === "item" && drag.cur) items = itemsIn.map(function (it) { return it.key === drag.key ? Object.assign({}, it, drag.cur) : it; });
    if (drag && drag.kind === "door" && drag.cur) doors = doorsIn.map(function (d, i) { return i === drag.index ? Object.assign({}, d, drag.cur) : d; });

    function select(k) { if (props.onSelect) props.onSelect(editing ? k : (k === selected ? null : k)); }
    function emit(nextItems, nextDoors, change) { if (props.onChange) props.onChange({ items: nextItems, doors: nextDoors }, change); }
    function moveItem(key, pos, type) {
      emit(itemsIn.map(function (it) { return it.key === key ? Object.assign({}, it, pos) : it; }), doorsIn, { type: type || "move", key: key });
    }
    function rotate(key) {
      var it = itemsIn.filter(function (x) { return x.key === key; })[0]; if (!it || !room) return;
      var cxm = it.x + it.w / 2, cym = it.y + it.h / 2, nw = it.h, nh = it.w;
      var nx = fpR(Math.round((cxm - nw / 2) / step) * step), ny = fpR(Math.round((cym - nh / 2) / step) * step);
      if (nw <= room.w) nx = Math.min(Math.max(nx, 0), fpR(room.w - nw));
      if (nh <= room.h) ny = Math.min(Math.max(ny, 0), fpR(room.h - nh));
      moveItem(key, { x: nx, y: ny, w: nw, h: nh }, "rotate");
    }
    function doorPos(wall, along, w) {
      var len = fpWallLen(room, wall);
      var at = fpR(Math.round((along - w / 2) / step) * step);
      return { wall: wall, at: Math.min(Math.max(0, at), fpR(Math.max(0, len - w))) };
    }
    function setDoor(i, patch, type) {
      emit(itemsIn, doorsIn.map(function (d, j) { return j === i ? Object.assign({}, d, patch) : d; }), { type: type || "moveDoor", door: i });
    }
    function deleteDoor(i) {
      emit(itemsIn, doorsIn.filter(function (d, j) { return j !== i; }), { type: "deleteDoor", door: i });
      setDoorSel(null);
    }

    var head = (props.title || props.facts || props.actions) ? h("div", { className: "bb-bingrid-head" },
      h("div", { className: "bb-bingrid-headtext" },
        props.title ? h("h3", { className: "bb-bingrid-title" }, props.title) : null,
        props.facts ? h("p", { className: "bb-bingrid-facts" }, props.facts) : null),
      props.actions ? h("div", { className: "bb-bingrid-actions" }, props.actions) : null) : null;

    var body, toolbar = null;
    if (props.loading) {
      body = h("div", { ref: wrapRef }, h(Skeleton, { height: room ? Math.min(props.maxHeight || 420, Math.max(160, (W || 600) * room.h / room.w)) : 280, radius: 12 }));
    } else if (props.error) {
      body = h(Alert, { tone: "danger", title: typeof props.error === "string" ? props.error : (props.errorTitle || "The floor plan could not be loaded"), action: props.onRetry ? h(Button, { size: "sm", onClick: props.onRetry }, props.retryLabel || "Try again") : null }, typeof props.error === "string" ? null : props.error);
    } else if (!room || !(room.w > 0) || !(room.h > 0)) {
      body = h(EmptyState, { compact: true, icon: "map", title: L.empty }, L.emptyBody);
    } else {
      var padL = ruler ? 30 : 6, padT = ruler ? 24 : 6, padR = 12, padB = 34;
      var avail = Math.max(120, (W || 0) - padL - padR);
      var s = avail / room.w;
      if (props.maxHeight) s = Math.min(s, Math.max(40, props.maxHeight - padT - padB) / room.h);
      var pw = room.w * s, ph = room.h * s, SW = padL + pw + padR, SH = padT + ph + padB;
      var X = function (m) { return padL + m * s; }, Y = function (m) { return padT + m * s; };
      var toM = function (e) {
        var r = svgRef.current.getBoundingClientRect();
        return { x: (e.clientX - r.left - padL) / s, y: (e.clientY - r.top - padT) / s };
      };
      var probs = fpProblems(items, room);
      Object.keys(props.problems || {}).forEach(function (k) { probs[k] = (probs[k] || []).concat(props.problems[k]); });
      items.forEach(function (it) { if (it.problem) probs[it.key] = (probs[it.key] || []).concat([it.problem]); });
      var ordered = items.slice().sort(function (a, b) {
        var ao = a.order == null ? 1e9 : a.order, bo = b.order == null ? 1e9 : b.order; return ao - bo;
      });
      var zones = ordered.filter(function (it) { return it.kind === "zone"; });
      var solids = ordered.filter(function (it) { return it.kind !== "zone"; });

      var stepM = [1, 2, 5, 10, 20, 50].filter(function (st) { return st * s >= 30; })[0] || 100;
      var tickM = s >= 8 ? 1 : stepM;
      var rul = [];
      if (ruler) {
        for (var mx = 0; mx <= room.w + 1e-9; mx += tickM) {
          var lab = Math.abs(mx / stepM - Math.round(mx / stepM)) < 1e-9;
          rul.push(h("line", { key: "tx" + mx, x1: X(mx), x2: X(mx), y1: padT - (lab ? 7 : 4), y2: padT - 1, className: "bb-fp-tick" }));
          if (lab) rul.push(h("text", { key: "lx" + mx, x: X(mx), y: padT - 10, textAnchor: "middle", className: "bb-fp-rule" }, mx));
        }
        for (var my = 0; my <= room.h + 1e-9; my += tickM) {
          var lb = Math.abs(my / stepM - Math.round(my / stepM)) < 1e-9;
          rul.push(h("line", { key: "ty" + my, y1: Y(my), y2: Y(my), x1: padL - (lb ? 7 : 4), x2: padL - 1, className: "bb-fp-tick" }));
          if (lb) rul.push(h("text", { key: "ly" + my, y: Y(my), x: padL - 10, dy: "0.32em", textAnchor: "end", className: "bb-fp-rule" }, my));
        }
      }
      var grid = [];
      if (s >= 10) {
        for (var gx = 1; gx < room.w; gx++) grid.push(h("line", { key: "gx" + gx, x1: X(gx), x2: X(gx), y1: Y(0), y2: Y(room.h), className: "bb-fp-grid" }));
        for (var gy = 1; gy < room.h; gy++) grid.push(h("line", { key: "gy" + gy, y1: Y(gy), y2: Y(gy), x1: X(0), x2: X(room.w), className: "bb-fp-grid" }));
      }

      /* ---- dragging (pointer events: mouse, pen and finger) ---- */
      function startItemDrag(e, it) {
        if (!editing || e.button > 0) return;
        e.preventDefault(); e.stopPropagation();
        var p = toM(e);
        try { svgRef.current.setPointerCapture(e.pointerId); } catch (er) {}
        setDoorSel(null); if (props.onSelect && selected !== it.key) props.onSelect(it.key);
        setDrag({ kind: "item", key: it.key, off: { x: p.x - it.x, y: p.y - it.y }, start: p, cur: null, moved: false });
      }
      function startDoorDrag(e, i) {
        if (!editing || e.button > 0) return;
        e.preventDefault(); e.stopPropagation();
        try { svgRef.current.setPointerCapture(e.pointerId); } catch (er) {}
        setDoorSel(i); if (props.onSelect && selected != null) props.onSelect(null);
        setDrag({ kind: "door", index: i, start: toM(e), cur: null, moved: false });
      }
      function onMove(e) {
        var drag = dragRef.current;
        if (!drag) return;
        var p = toM(e);
        var moved = drag.moved || Math.abs(p.x - drag.start.x) * s > 3 || Math.abs(p.y - drag.start.y) * s > 3;
        if (!moved) return;
        if (drag.kind === "item") {
          var it = itemsIn.filter(function (x) { return x.key === drag.key; })[0]; if (!it) return;
          var tol = Math.max(0.12, 8 / s);
          var others = itemsIn.filter(function (x) { return x.key !== it.key && x.kind !== "zone"; });
          var tx = [0, room.w], ty = [0, room.h];
          if (it.kind !== "zone") others.forEach(function (o) { tx.push(o.x, o.x + o.w); ty.push(o.y, o.y + o.h); });
          var sx = fpSnapAxis(p.x - drag.off.x, it.w, tx, step, tol), sy = fpSnapAxis(p.y - drag.off.y, it.h, ty, step, tol);
          setDrag(Object.assign({}, drag, { moved: true, cur: { x: sx.v, y: sy.v }, gx: sx.guide, gy: sy.guide }));
        } else {
          var d = doorsIn[drag.index], nw = fpNearestWall(room, p.x, p.y);
          setDrag(Object.assign({}, drag, { moved: true, cur: doorPos(nw.wall, nw.along, d.w || 1) }));
        }
      }
      function onUp(e) {
        var drag = dragRef.current;
        if (!drag) return;
        try { svgRef.current.releasePointerCapture(e.pointerId); } catch (er) {}
        // a press on an item or door ends here; the click that follows must not clear the selection
        justDragged.current = true; setTimeout(function () { justDragged.current = false; }, 0);
        if (drag.moved && drag.cur) {
          if (drag.kind === "item") moveItem(drag.key, drag.cur, "move");
          else setDoor(drag.index, drag.cur, "moveDoor");
        }
        setDrag(null);
      }
      function onSvgClick(e) {
        if (justDragged.current) { justDragged.current = false; return; }
        if (editing && adding) {
          var p = toM(e), nw = fpNearestWall(room, p.x, p.y), w = props.doorWidth || 1;
          var next = doorsIn.concat([Object.assign({ w: w }, doorPos(nw.wall, nw.along, w))]);
          emit(itemsIn, next, { type: "addDoor", door: next.length - 1 });
          setDoorSel(next.length - 1);
          if (props.onSelect && selected != null) props.onSelect(null);
          return;
        }
        setDoorSel(null);
        if (props.onSelect && selected != null) props.onSelect(null);
      }

      var wallName = { N: L.wallN, E: L.wallE, S: L.wallS, W: L.wallW };
      var swingBlocks = fpDoorBlocks(doors, items, room);
      var doorEls = doors.map(function (d, i) {
        var a = d.at, w = d.w || 1, wall = d.wall || "N", dbl = !!d.double;
        var p1, p2, inward;
        if (wall === "N") { p1 = [X(a), Y(0)]; p2 = [X(a + w), Y(0)]; inward = [0, 1]; }
        else if (wall === "S") { p1 = [X(a), Y(room.h)]; p2 = [X(a + w), Y(room.h)]; inward = [0, -1]; }
        else if (wall === "W") { p1 = [X(0), Y(a)]; p2 = [X(0), Y(a + w)]; inward = [1, 0]; }
        else { p1 = [X(room.w), Y(a)]; p2 = [X(room.w), Y(a + w)]; inward = [-1, 0]; }
        var len = w * s, arcs = [];
        function arc(hinge, other, r, k) {
          var open = [hinge[0] + inward[0] * r, hinge[1] + inward[1] * r];
          var sweep = ((other[0] - hinge[0]) * inward[1] - (other[1] - hinge[1]) * inward[0]) > 0 ? 0 : 1;
          return [h("line", { key: k + "l", x1: hinge[0], y1: hinge[1], x2: open[0], y2: open[1], className: "bb-fp-doorleaf" }),
            h("path", { key: k + "a", d: "M" + open[0] + " " + open[1] + " A" + r + " " + r + " 0 0 " + sweep + " " + other[0] + " " + other[1], className: "bb-fp-doorarc" })];
        }
        if (dbl) {
          var mid = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
          arcs = arc(p1, mid, len / 2, "1").concat(arc(p2, mid, len / 2, "2"));
        } else arcs = arc(p1, p2, len, "1");
        var name = (d.label || (dbl ? L.doubleDoor : L.door)) + ", " + wallName[wall] + ", " + fpM(a) + " " + L.m + " " + L.along + ", " + fpM(w) + " " + L.m + " " + L.wide;
        var isSel = editing && doorSel === i, blocked = swingBlocks[i] && swingBlocks[i].length;
        if (blocked) name += ". " + L.check + ": " + L.swing + " " + swingBlocks[i].join(", ");
        return h("g", { key: "d" + i, className: cx("bb-fp-door", editing && "bb-fp-door-edit", isSel && "bb-fp-door-selected", blocked && "bb-fp-door-blocked"),
          role: editing ? "button" : "img", tabIndex: editing ? 0 : undefined, "aria-pressed": editing ? isSel : undefined,
          "aria-label": name + (editing ? ". " + L.doorKeys : ""),
          onPointerDown: editing ? function (e) { startDoorDrag(e, i); } : undefined,
          onClick: editing ? function (e) { e.stopPropagation(); } : undefined,
          onFocus: editing ? function () { setDoorSel(i); } : undefined,
          onKeyDown: editing ? function (e) {
            var dir = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : 0;
            if (dir) { e.preventDefault(); var n = (e.shiftKey ? 10 : 1) * step; var len2 = fpWallLen(room, wall);
              setDoor(i, { at: fpR(Math.min(Math.max(0, a + dir * n), Math.max(0, len2 - w))) }, "moveDoor"); }
            else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); deleteDoor(i); }
            else if (e.key === "Escape") { setDoorSel(null); e.currentTarget.blur(); }
          } : undefined },
          h("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], className: "bb-fp-doorgap" }),
          h("g", { key: "arcs" }, arcs),
          editing ? h("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], className: "bb-fp-doorhit" }) : null,
          isSel ? h("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], className: "bb-fp-doorsel" }) : null);
      });

      function spoken(it) {
        var b = bandOf(scale, it.band), parts = [];
        if (it.order != null) parts.push(String(it.order));
        parts.push(it.label || it.key);
        parts.push(L[it.kind || "run"] || it.kind);
        if (b) parts.push(b.label.toLowerCase());
        if (it.sub != null && it.sub !== "" && !(b && String(it.sub) === b.label)) parts.push(String(it.sub));
        parts.push(fpM(it.w) + " " + L.by + " " + fpM(it.h) + " " + L.m);
        if (probs[it.key]) parts.push(L.problem + ": " + probs[it.key].join(", "));
        return it.spoken || parts.join(", ");
      }
      function itemEl(it) {
        var x = X(it.x), y = Y(it.y), w = it.w * s, hh = it.h * s;
        var b = bandOf(scale, it.band), tone = it.kind === "zone" ? "zone" : (b ? b.tone : "none");
        var isSel = selected === it.key, bad = !!probs[it.key];
        var dragging = drag && drag.kind === "item" && drag.key === it.key && drag.moved;
        var vertical = hh > w * 1.2;
        var lab = it.label || "", sub = it.sub != null ? String(it.sub) : "";
        var long = vertical ? hh : w, short = vertical ? w : hh;
        var fits = long - 26 >= textW(lab, 12) && short >= 15;
        var subFits = fits && sub && long - 26 >= textW(lab + "  " + sub, 12);
        var cxm = x + w / 2, cym = y + hh / 2;
        var txt = it.kind === "zone" ? (w - 16 >= textW(lab, 12) && hh >= 22 ? h("text", { className: "bb-fp-text", x: x + 8, y: y + 15, textAnchor: "start" }, lab) : null)
          : fits ? h("text", { className: "bb-fp-text", x: cxm, y: cym, dy: "0.34em", textAnchor: "middle",
          transform: vertical ? "rotate(-90 " + cxm + " " + cym + ")" : undefined },
          lab, subFits ? h("tspan", { className: "bb-fp-sub", dx: 6 }, sub) : null) : null;
        var badge = it.order != null && Math.min(w, hh) >= 12 ? h("g", { className: "bb-fp-badge", "aria-hidden": true },
          h("circle", { cx: x + 10, cy: y + Math.min(10, hh / 2), r: 8.5 }),
          h("text", { x: x + 10, y: y + Math.min(10, hh / 2), dy: "0.34em", textAnchor: "middle" }, it.order)) : null;
        var warn = bad ? h("g", { className: "bb-fp-warn", "aria-hidden": true },
          h("circle", { cx: x + w - 9, cy: y + Math.min(9, hh / 2), r: 8 }),
          h("text", { x: x + w - 9, y: y + Math.min(9, hh / 2), dy: "0.34em", textAnchor: "middle" }, "!")) : null;
        var focusable = props.onSelect || editing;
        return h("g", {
          key: it.key, className: cx("bb-fp-item", "bb-fp-" + (it.kind || "run"), isSel && "bb-fp-selected", bad && "bb-fp-problem", editing && "bb-fp-movable", dragging && "bb-fp-dragging"),
          "data-tone": tone, tabIndex: focusable ? 0 : undefined, role: focusable ? "button" : "img",
          "aria-pressed": focusable ? isSel : undefined, "aria-label": spoken(it),
          onPointerDown: editing ? function (e) { startItemDrag(e, it); } : undefined,
          onClick: function (e) { e.stopPropagation(); if (!editing) select(it.key); },
          onFocus: editing ? function () { if (props.onSelect && selected !== it.key) props.onSelect(it.key); setDoorSel(null); } : undefined,
          onKeyDown: function (e) {
            if (editing) {
              var n = (e.shiftKey ? 10 : 1) * step, dx = 0, dy = 0;
              if (e.key === "ArrowLeft") dx = -n; else if (e.key === "ArrowRight") dx = n; else if (e.key === "ArrowUp") dy = -n; else if (e.key === "ArrowDown") dy = n;
              if (dx || dy) { e.preventDefault(); moveItem(it.key, { x: fpR(Math.round((it.x + dx) / step) * step), y: fpR(Math.round((it.y + dy) / step) * step) }, "move"); return; }
              if (e.key === "r" || e.key === "R") { e.preventDefault(); rotate(it.key); return; }
            }
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(it.key); }
            else if (e.key === "Escape" && props.onSelect) { props.onSelect(null); }
          },
          onPointerEnter: function () { if (!drag) setHover(it.key); }, onPointerLeave: function () { setHover(null); }
        },
          h("rect", { className: "bb-fp-shape", x: x, y: y, width: Math.max(1, w), height: Math.max(1, hh), rx: it.kind === "zone" ? 6 : 3 }),
          txt, badge, warn);
      }
      var selIt = items.filter(function (it) { return it.key === selected; })[0];
      var hovIt = !drag && hover && items.filter(function (it) { return it.key === hover; })[0];
      var hb = hovIt && bandOf(scale, hovIt.band);

      if (editing) {
        var dSel = doorSel != null ? doors[doorSel] : null;
        var readout = drag && drag.moved && drag.kind === "item" && drag.cur ? "x " + drag.cur.x.toFixed(2) + " · y " + drag.cur.y.toFixed(2) + " " + L.m
          : selIt ? (selIt.label || selIt.key) + ": x " + selIt.x.toFixed(2) + " · y " + selIt.y.toFixed(2) + " · " + fpM(selIt.w) + " × " + fpM(selIt.h) + " " + L.m
          : dSel ? (dSel.label || L.door) + ": " + wallName[dSel.wall] + ", " + Number(dSel.at).toFixed(2) + " " + L.m + " " + L.along
          : adding ? L.addDoorsHint : L.editHint;
        toolbar = h("div", { className: "bb-fp-toolbar" },
          h(Button, { size: "sm", variant: "secondary", icon: "refresh", disabled: !selIt, onClick: function () { if (selIt) rotate(selIt.key); }, title: "R" }, L.rotate),
          h(Button, { size: "sm", variant: "secondary", icon: "plus", "aria-pressed": adding, className: adding ? "bb-fp-on" : undefined, onClick: function () { setAdding(!adding); } }, L.addDoors),
          dSel ? h(Button, { size: "sm", icon: "trash", variant: "dangertext", onClick: function () { deleteDoor(doorSel); } }, L.deleteDoor) : null,
          h("span", { className: "bb-fp-readout", "aria-live": "polite" }, readout));
      }

      body = h("div", { className: cx("bb-fp-wrap", editing && "bb-fp-editing", adding && "bb-fp-adding"), ref: wrapRef },
        W ? h("svg", { ref: svgRef, width: SW, height: SH, className: "bb-fp-svg", role: "group", "aria-roledescription": "floor plan",
          "aria-label": (typeof props.title === "string" ? props.title + ". " : "") + L.plan + ", " + fpM(room.w) + " " + L.by + " " + fpM(room.h) + " " + L.m + ". " + (editing ? L.editHint : L.hint),
          onClick: onSvgClick, onPointerMove: editing ? onMove : undefined, onPointerUp: editing ? onUp : undefined, onPointerCancel: editing ? onUp : undefined,
          onKeyDown: editing ? function (e) { if (e.key === "Escape") { setAdding(false); setDoorSel(null); if (props.onSelect) props.onSelect(null); } } : undefined },
          h("rect", { className: "bb-fp-floor", x: X(0), y: Y(0), width: pw, height: ph }),
          grid, rul,
          zones.map(itemEl),
          h("rect", { className: "bb-fp-wall", x: X(0), y: Y(0), width: pw, height: ph }),
          solids.filter(function (it) { return !(drag && drag.moved && drag.key === it.key); }).map(itemEl),
          solids.filter(function (it) { return drag && drag.moved && drag.key === it.key; }).map(itemEl),
          doorEls,
          drag && drag.gx != null ? h("line", { className: "bb-fp-guide", x1: X(drag.gx), x2: X(drag.gx), y1: Y(0) - 6, y2: Y(room.h) + 6 }) : null,
          drag && drag.gy != null ? h("line", { className: "bb-fp-guide", y1: Y(drag.gy), y2: Y(drag.gy), x1: X(0) - 6, x2: X(room.w) + 6 }) : null,
          selIt ? h("rect", { className: "bb-fp-selring", x: X(selIt.x) - 3, y: Y(selIt.y) - 3, width: selIt.w * s + 6, height: selIt.h * s + 6, rx: 6, "aria-hidden": true }) : null,
          h("g", { className: "bb-fp-scalebar", "aria-hidden": true },
            h("line", { x1: X(0), x2: X(0) + s, y1: Y(room.h) + 20, y2: Y(room.h) + 20 }),
            h("line", { x1: X(0), x2: X(0), y1: Y(room.h) + 15, y2: Y(room.h) + 25 }),
            h("line", { x1: X(0) + s, x2: X(0) + s, y1: Y(room.h) + 15, y2: Y(room.h) + 25 }),
            h("text", { x: X(0) + s + 6, y: Y(room.h) + 20, dy: "0.34em", className: "bb-fp-rule" }, L.scaleBar)),
          items.length ? null : h("text", { x: X(room.w / 2), y: Y(room.h / 2), textAnchor: "middle", className: "bb-fp-rule" }, L.noItems)
        ) : null,
        hovIt && W ? h(Tip, { show: true, x: X(hovIt.x + hovIt.w / 2), y: Y(hovIt.y + hovIt.h) + 6, width: SW,
          title: (hovIt.order != null ? hovIt.order + ". " : "") + (hovIt.label || hovIt.key),
          rows: [hb ? { kind: "box", color: "transparent", value: hovIt.sub != null ? hovIt.sub : "", label: hb.label } : null,
            { kind: "box", color: "transparent", value: fpM(hovIt.w) + " × " + fpM(hovIt.h) + " " + L.m, label: L[hovIt.kind || "run"] || "" }]
            .concat((probs[hovIt.key] || []).map(function (p) { return { kind: "box", color: "var(--danger)", value: L.problem, label: p }; })).filter(Boolean) }) : null);
    }

    return h("section", { className: cx("bb-floorplan", props.className) },
      head, toolbar, body,
      props.showKey !== false && !props.loading && !props.error && room && (props.items || []).some(function (it) { return it.band != null; })
        ? h(BandKey, { scale: scale, counts: props.keyCounts, hide: props.keyHide, title: props.keyTitle }) : null);
  }

  /* 2.1: StoreView3D lives in its own file (store3d.js) so other pages stay light. This loads it on first use.
     src: where store3d.js is served; by default next to the bundle's own script tag. Returns the component once loaded, or null. */
  var s3Loading = null;
  function useStoreView3D(enabled, src) {
    var React = R();
    var st = React.useState(function () { return (window.BBInternal && window.BBInternal.StoreView3D) || null; });
    React.useEffect(function () {
      if (!enabled || st[0]) return;
      if (window.BBInternal && window.BBInternal.StoreView3D) { st[1](function () { return window.BBInternal.StoreView3D; }); return; }
      if (!s3Loading) s3Loading = new Promise(function (resolve, reject) {
        // try, in order: the address given, next to the bundle's script tag, then next to this page and one folder up
        var tries = [];
        if (src) tries.push(src);
        var tags = document.querySelectorAll("script[src]");
        for (var i = 0; i < tags.length; i++) { var m = tags[i].src.match(/^(.*\/)(bundle|bb-internal)\.js(\?.*)?$/); if (m) tries.push(m[1] + "store3d.js"); }
        try { tries.push(new URL("store3d.js", document.baseURI).href, new URL("../store3d.js", document.baseURI).href); } catch (e) {}
        (function next(k) {
          if (window.BBInternal && window.BBInternal.StoreView3D) { resolve(); return; }
          if (k >= tries.length) { s3Loading = null; reject(new Error("store3d.js could not be loaded")); return; }
          var el = document.createElement("script"); el.src = tries[k];
          el.onload = function () { resolve(); }; el.onerror = function () { el.remove(); next(k + 1); };
          document.head.appendChild(el);
        })(0);
      });
      var live = true;
      s3Loading.then(function () { if (live) st[1](function () { return window.BBInternal.StoreView3D; }); }, function () {});
      return function () { live = false; };
    }, [enabled, src]);
    return st[0];
  }

  var api = {
    AppShell: AppShell, PageHeader: PageHeader, Button: Button, IconButton: IconButton, Input: Input, Select: Select,
    Checkbox: Checkbox, RadioGroup: RadioGroup, Radio: Radio, Switch: Switch, Table: Table, StatTile: StatTile,
    StatusPill: StatusPill, Badge: Badge, Tag: Tag, Card: Card, Tabs: Tabs, EmptyState: EmptyState, Skeleton: Skeleton,
    Dialog: Dialog, Toast: Toast, Tooltip: Tooltip, Icon: Icon,
    ChartCard: ChartCard, LineChart: LineChart, BarChart: BarChart, SplitBar: SplitBar, DonutChart: DonutChart, Sparkline: Sparkline, Meter: Meter, Heatmap: Heatmap,
    FilterBar: FilterBar, DateRange: DateRange, SegmentedControl: SegmentedControl, ChartLegend: ChartLegend,
    resolveRange: resolveRange, toCSV: toCSV, downloadCSV: downloadCSV, formatNumber: fmtNum,
    ScanField: ScanField, WeightCapture: WeightCapture, QuantityStepper: QuantityStepper, TaskFlow: TaskFlow,
    RecordHeader: RecordHeader, DetailList: DetailList, ActivityLog: ActivityLog, StatusBoard: StatusBoard, CheckList: CheckList,
    Combobox: Combobox, BulkActionBar: BulkActionBar, LabelPreview: LabelPreview, Alert: Alert, DateField: DateField,
    ConnectionStatus: ConnectionStatus, FileUpload: FileUpload, scrollToElement: scrollToElement, scrollToFirstError: scrollToFirstError, scrollToTop: scrollToTop, useScrolled: useScrolled, feedback: feedback, setSound: setSound, soundEnabled: soundEnabled,
    BadgeSignIn: BadgeSignIn, UserChip: UserChip, PieceTree: PieceTree, PrinterStatus: PrinterStatus, PrintQueue: PrintQueue,
    PickLine: PickLine, FormSection: FormSection, SaveBar: SaveBar, useUnsavedWarning: useUnsavedWarning, PrintPage: PrintPage,
    UndoToast: UndoToast, ErrorPage: ErrorPage,
    runReport: runReport, RecordReview: RecordReview, AnimatedValue: AnimatedValue, FlashOnChange: FlashOnChange, useSaveState: useSaveState, Collapse: Collapse, Collapsible: Collapsible, LoadingBar: LoadingBar, LiveDot: LiveDot, Calendar: Calendar, CommentThread: CommentThread, ChangeHistory: ChangeHistory, LockedNotice: LockedNotice, BulkEditDialog: BulkEditDialog, runView: runView, ViewCard: ViewCard, ViewBuilder: ViewBuilder, ViewBoard: ViewBoard, BinGrid: BinGrid, BandKey: BandKey, binScales: binScales, FloorPlan: FloorPlan, floorPlanChecks: floorPlanChecks, useStoreView3D: useStoreView3D, RecordLayout: RecordLayout, HoverPreview: HoverPreview, PreviewCard: PreviewCard, Timeline: Timeline, JobProgress: JobProgress, PageHelp: PageHelp, useLayoutEdit: useLayoutEdit, SendToDashboard: SendToDashboard, DashboardCharts: DashboardCharts, TargetDialog: TargetDialog, TargetGauge: TargetGauge, TargetTag: TargetTag, TargetReminder: TargetReminder, targetFor: targetFor, targetsEnding: targetsEnding, nextTarget: nextTarget, targetReminderText: targetReminderText, FilterChip: FilterChip, FilterSet: FilterSet, matchFilters: matchFilters, InfoTip: InfoTip, Time: Time, BackLink: BackLink, Breadcrumbs: Breadcrumbs, DisplaySettings: DisplaySettings, useDisplaySettings: useDisplaySettings, applyDisplay: applyDisplay, formatWhen: formatWhen, usePageState: usePageState, useRememberScroll: useRememberScroll, useLastSeen: useLastSeen, SinceLastVisit: SinceLastVisit, CommandSearch: CommandSearch, SidePanel: SidePanel, MetricCard: MetricCard, MetricGrid: MetricGrid, MenuButton: MenuButton, FieldPicker: FieldPicker, FilterRules: FilterRules, ReportSettings: ReportSettings, ReportView: ReportView, ReportBuilder: ReportBuilder, SavedReports: SavedReports,
    Textarea: Textarea, ConfirmDialog: ConfirmDialog, useConfirm: useConfirm, useUnsavedChanges: useUnsavedChanges, ErrorSummary: ErrorSummary, EditableSection: EditableSection, useToasts: useToasts,
    RecordLinks: RecordLinks, RecordLink: RecordLink, RecordScope: RecordScope, useRecordLinks: useRecordLinks,
    StageTracker: StageTracker, TraceView: TraceView, ChainTimeline: ChainTimeline,
    useSavedViews: useSavedViews, SavedViews: SavedViews, MoreActions: MoreActions, LayoutSwitcher: LayoutSwitcher, useLayout: useLayout, ViewDetail: ViewDetail, Explore: Explore, metricsOf: metricsOf, ViewConditions: ViewConditions, matchViewRows: matchViewRows
  };
  window.BBInternal = Object.assign(window.BBInternal || {}, api);
})();
