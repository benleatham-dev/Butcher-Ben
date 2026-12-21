// The weighing and printing rules of the labeller, with no screen code in them.
// Used by app.js in the browser and by tools/test-rules.js in Node.
// Every rule here comes from labeller/BRIEF.md, section 5 "Our rules" and section 6 "A labelling run".
(function (root) {
  'use strict';

  var SCALE_STEP_G = 5; // [Assumed] 12 kg x 5 g platform, until the rating plate is seen
  var SCALE_MIN_G = 100; // [Assumed] legal minimum load of a 5 g scale (20 steps)

  function g(n) { return Math.round(n) + ' g'; }

  // Decide what happens to one pack.
  //   pack:  { target, min, max } in grams of meat, and life: its shelf life in days
  //   gross: grams on the scale, packaging included
  //   packaging: grams taken off for the packaging
  //   stats: { n, grams } for this product in this run so far (meat weight)
  // Returns { result, net, ... } where result is one of:
  //   'print'      print the label
  //   'printLight' print the label; the pack is under its stated weight but the run average holds
  //   'over'       over the maximum: warn, and print only after a tap
  //   'refuse'     no label; reason says why
  function decide(pack, gross, packaging, stats) {
    var net = gross - packaging;
    var out = { result: 'print', net: net, gross: gross, packaging: packaging };
    if (pack.target == null || pack.min == null || pack.max == null) {
      out.result = 'refuse'; out.reason = 'noWeights';
      out.title = 'No label. This product has no weights set in the hub.';
      out.body = 'Its stated weight, minimum and maximum must be filled in on the hub before it can be labelled.';
      return out;
    }
    if (pack.max < pack.target || pack.min > pack.target) {
      out.result = 'refuse'; out.reason = 'badWeights';
      out.title = 'No label. This product\'s weights do not add up.';
      out.body = 'The hub has a stated weight of ' + g(pack.target) + ', a minimum of ' + g(pack.min) + ' and a maximum of ' + g(pack.max) + '. They need correcting on the hub before it can be labelled.';
      return out;
    }
    // A label must carry its date, and the date is worked out from the shelf life. [Rule: BRIEF.md, "The law"]
    if (pack.life == null) {
      out.result = 'refuse'; out.reason = 'noShelfLife';
      out.title = 'No label. This product has no shelf life set in the hub.';
      out.body = 'Its ' + (isFresh(pack) ? 'use-by' : 'best before') + ' date cannot be worked out. The shelf life in days must be filled in on the hub before it can be labelled.';
      return out;
    }
    if (gross < SCALE_MIN_G) {
      out.result = 'refuse'; out.reason = 'belowScaleMin';
      out.title = 'No label. Too light for the scale.';
      out.body = 'The scale cannot legally weigh anything under ' + g(SCALE_MIN_G) + '.';
      return out;
    }
    if (net < pack.min) {
      out.result = 'refuse'; out.reason = 'underMin';
      out.title = 'No label. Under the minimum.';
      out.body = 'This pack is ' + g(pack.min - net) + ' under the minimum of ' + g(pack.min) + '. Add meat and weigh it again, or put it aside.';
      return out;
    }
    if (net < pack.target) {
      var avgAfter = (stats.grams + net) / (stats.n + 1);
      if (avgAfter < pack.target) {
        out.result = 'refuse'; out.reason = 'averageLow';
        out.title = 'No label. Under weight, and the run average is too low.';
        out.body = 'This pack is ' + g(pack.target - net) + ' under ' + g(pack.target) + ', and the average would fall below ' + g(pack.target) + '. Add meat and weigh it again, or put it aside.';
        return out;
      }
      out.result = 'printLight';
      out.short = pack.target - net;
      return out;
    }
    if (net > pack.max) {
      out.result = 'over';
      out.overBy = net - pack.max;
      return out;
    }
    return out;
  }

  // Where a new label goes. printer = { mouth, waiting }, each a label or null.
  // Returns 'mouth', 'waiting' or 'blocked' (a label is in the mouth and one is already waiting).
  function printerSlot(printer) {
    if (!printer.mouth) return 'mouth';
    if (!printer.waiting) return 'waiting';
    return 'blocked';
  }

  // Taking the label out of the printer's mouth lets the waiting one print.
  function takeLabel(printer) {
    return { mouth: printer.waiting || null, waiting: null };
  }

  // The pretend scale's quick buttons: a meat weight for each kind of pack, on the scale's steps.
  function up(n) { return Math.ceil(n / SCALE_STEP_G) * SCALE_STEP_G; }
  function down(n) { return Math.floor(n / SCALE_STEP_G) * SCALE_STEP_G; }
  function sampleNet(pack, kind, rand) {
    var r = rand == null ? Math.random() : rand;
    if (kind === 'good') return Math.max(up(pack.target), Math.min(up(pack.target) + SCALE_STEP_G * Math.floor(r * 4), down(pack.max)));
    if (kind === 'light') {
      var w = down(pack.target - 1);
      return w >= pack.min ? w : null; // null: no weight sits between the minimum and the stated weight
    }
    if (kind === 'under') return down(pack.min - 1);
    if (kind === 'over') return up(pack.max + 1);
    return null;
  }

  // Which products a batch offers on the scale.
  //   A hand-made batch linked to products offers only those. [Ben, 21 Dec 2026]
  //   Any other batch offers the products of its class.
  // Returns { packs, linked }: linked is false for a hand-made batch with no product link yet.
  function offered(allPacks, sub) {
    var ids = sub.products;
    if (ids && ids.length) return { packs: allPacks.filter(function (p) { return ids.indexOf(p.id) >= 0; }), linked: true };
    return { packs: allPacks.filter(function (p) { return p.cls === sub.cls; }), linked: !ids };
  }

  // ---- Fresh or frozen [Ben, 21 Dec 2026]
  // "Fresh" means sold chilled. A product that can be sold fresh has its own chilled pack in the hub, with its own
  // SKU and shelf life. pack.st is 'FR' (frozen) or 'CH' (chilled).
  function isFresh(pack) { return pack.st === 'CH'; }
  function storageWord(st) { return st === 'CH' ? 'Fresh' : 'Frozen'; }

  // What a batch offers when the run is on Frozen or on Fresh.
  //   Frozen: its frozen packs.
  //   Fresh: its chilled packs, and the frozen packs of products that have no chilled pack. Those are listed
  //   in "off": they are shown greyed out and cannot be labelled.
  // Returns { packs, off, linked, fresh } where fresh is how many chilled packs the batch has.
  function offeredFor(allPacks, sub, storage) {
    var base = offered(allPacks, sub);
    var chilled = base.packs.filter(isFresh);
    var frozen = base.packs.filter(function (p) { return !isFresh(p); });
    var out = { packs: frozen, off: {}, linked: base.linked, fresh: chilled.length };
    if (storage !== 'CH') return out;
    var hasChilled = {};
    chilled.forEach(function (p) { hasChilled[p.product] = true; });
    var rest = frozen.filter(function (p) { return !hasChilled[p.product]; });
    rest.forEach(function (p) { out.off[p.id] = true; });
    out.packs = chilled.concat(rest);
    return out;
  }

  // The date a label carries. Chilled: "Use by" = packing date + shelf life. Frozen: "Best before" = packing
  // date + shelf life (the label also carries "Frozen on" = packing date). [BRIEF.md, "The law"]
  // Returns { word, iso }; iso is null when the hub holds no shelf life for the pack.
  function labelDate(pack, atMs) {
    var word = isFresh(pack) ? 'Use by' : 'Best before';
    if (pack.life == null) return { word: word, iso: null };
    var d = new Date(atMs);
    var e = new Date(d.getFullYear(), d.getMonth(), d.getDate() + pack.life);
    var z = function (n) { return (n < 10 ? '0' : '') + n; };
    return { word: word, iso: e.getFullYear() + '-' + z(e.getMonth() + 1) + '-' + z(e.getDate()) };
  }

  // ---- The roll in the printer [Ben, 21 Dec 2026]
  // The printer says which size of roll is loaded. Each product has a label format (its design) in the hub, and
  // each format is printed on one size of label. If the product's size is not the size loaded, nothing prints
  // and the station says which roll to load.
  // Formats 8, 9 and 10 are three designs, all on the same size of label. [Ben, 21 Dec 2026] So they share one
  // roll, here called 'main'. Its size in mm is not known yet. 'other' stands in for any roll of another size:
  // no product uses it yet, and it is there so the wrong-roll stop can be tried.
  var DEFAULT_FORMAT = 8; // [Assumed] a pack with no label format in the hub is treated as format 8 in the prototype
  var FORMAT_SIZE = { 8: 'main', 9: 'main', 10: 'main' };
  var ROLLS = ['main', 'other'];
  var DEFAULT_ROLL = 'main';
  function formatOf(pack) { return pack.fmt == null ? DEFAULT_FORMAT : pack.fmt; }
  function sizeOf(pack) { return FORMAT_SIZE[formatOf(pack)] || 'main'; }
  function rollOk(pack, roll) { return sizeOf(pack) === roll; }

  // ---- "No batch" [Ben, 21 Dec 2026]
  // The station makes the batch code from the class and the day's date: POR-211226. Not offered for beef, which
  // must carry the batch that links it to its animals. pack.beef marks packs in other classes that contain beef
  // (Beef Burgers, Cottage Pie and so on); they need a batch too. [Agreed in the intent note, 21 Dec 2026]
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function dayIso(ms) { var d = new Date(ms); return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function noBatchCode(cls, ms) { var d = new Date(ms); return cls + '-' + two(d.getDate()) + two(d.getMonth() + 1) + two(d.getFullYear() % 100); }
  function noBatchClass(cls) { return cls !== 'BEE'; }
  function needsBatch(pack, sub) { return !!(sub && sub.made && (pack.beef || pack.cls === 'BEE')); }

  function kg(grams) { return (grams / 1000).toFixed(3); }

  var api = { decide: decide, printerSlot: printerSlot, takeLabel: takeLabel, sampleNet: sampleNet, offered: offered, kg: kg, g: g,
    isFresh: isFresh, storageWord: storageWord, offeredFor: offeredFor, labelDate: labelDate,
    formatOf: formatOf, sizeOf: sizeOf, rollOk: rollOk, DEFAULT_FORMAT: DEFAULT_FORMAT, ROLLS: ROLLS, DEFAULT_ROLL: DEFAULT_ROLL,
    dayIso: dayIso, noBatchCode: noBatchCode, noBatchClass: noBatchClass, needsBatch: needsBatch,
    SCALE_STEP_G: SCALE_STEP_G, SCALE_MIN_G: SCALE_MIN_G };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LabellerRules = api;
})(typeof window !== 'undefined' ? window : this);
