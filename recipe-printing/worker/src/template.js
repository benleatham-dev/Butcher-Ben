// The Butcher Ben recipe card template.
//
// This is the one place the card's look and rules live. The worker uses it to turn a recipe
// into a printable sheet, and test-print/build.js uses the same file to make previews.
// Nothing here talks to the network, so it can run in the worker, in tests and in a browser.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------------------------------------------------------------------------------------------
// Rules a recipe must meet before it can be drawn. Each problem is a plain sentence.
// ---------------------------------------------------------------------------------------------
export const REQUIRED_BOXES = ['Prep time', 'Cook time', 'Serves'];
export const MAX_STEPS = 5;
export const MAX_INGREDIENTS = 15;

const text = (v) => typeof v === 'string' && v.trim().length > 0;

export function checkRecipe(r) {
  const problems = [];
  if (!r || typeof r !== 'object') return ['The recipe is missing.'];
  const name = text(r.title) ? `"${r.title}"` : 'This recipe';
  if (!text(r.title)) problems.push('The recipe needs a title.');
  if (!text(r.hand)) problems.push(`${name} needs a one-line description under the title.`);
  if (!Array.isArray(r.stats) || r.stats.length !== 4 || !r.stats.every((s) => s && text(s.label) && text(s.value))) {
    problems.push(`${name} needs exactly four boxes, each with a label and a value.`);
  } else {
    for (const need of REQUIRED_BOXES) if (!r.stats.some((s) => s.label === need)) problems.push(`${name} is missing the "${need}" box.`);
    if (r.stats.some((s) => s.label === 'Done when')) problems.push(`${name} must not have a "Done when" box. Put the doneness check in the last step.`);
  }
  if (!Array.isArray(r.ingredients) || !r.ingredients.length || !r.ingredients.every(text)) {
    problems.push(`${name} needs its ingredients as a list, one short item each.`);
  } else {
    if (r.ingredients.length > MAX_INGREDIENTS) problems.push(`${name} has ${r.ingredients.length} ingredients. The card holds ${MAX_INGREDIENTS} at most.`);
    if (!text(r.product)) problems.push(`${name} needs "product": the Butcher Ben product, worded as it is in the ingredients.`);
    else {
      const hits = r.ingredients.filter((x) => x.toLowerCase().includes(r.product.toLowerCase())).length;
      if (hits === 0) problems.push(`${name}: the product "${r.product}" is not in the ingredients, so it cannot be underlined.`);
      if (hits > 1) problems.push(`${name}: the product "${r.product}" appears in more than one ingredient. Only one line should be underlined.`);
    }
  }
  if (!Array.isArray(r.steps) || !r.steps.length || !r.steps.every(text)) problems.push(`${name} needs its method as a list of steps.`);
  else if (r.steps.length > MAX_STEPS) problems.push(`${name} has ${r.steps.length} steps. The card holds ${MAX_STEPS} at most.`);
  if (!text(r.serveWith)) problems.push(`${name} needs a "Serve with" note naming a carb or side.`);
  if (!text(r.tip)) problems.push(`${name} needs a Ben's tip.`);
  return problems;
}

// A sheet is one or two recipes: one per side of the A5 page.
export function checkSheet(recipes) {
  if (!Array.isArray(recipes) || recipes.length < 1 || recipes.length > 2) return ['A sheet holds one or two recipes: one for each side.'];
  return recipes.flatMap(checkRecipe);
}

// ---------------------------------------------------------------------------------------------
// The look. Sizes are in CSS pixels; the card is 559 x 794, which is A5.
// The handwriting, boxes and border are hand drawn. The logo and small headings are printed.
// ---------------------------------------------------------------------------------------------
const INK = '#1A1714';

const underlineSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 8' preserveAspectRatio='none'><g fill='none' stroke='%231A1714' stroke-width='1.3' stroke-linecap='round'><path vector-effect='non-scaling-stroke' d='M1 3.2 C 14 0.8, 30 3.6, 52 1.6 S 84 3.2, 99 1.2'/><path vector-effect='non-scaling-stroke' d='M6 6.8 C 22 4.8, 44 7.4, 66 5.4 S 86 6.6, 94 5'/></g></svg>`;

const css = (a) => `
@font-face{font-family:'Butcher Ben Scrappy 14';src:url(data:font/otf;base64,${a.handwriting}) format('opentype');font-weight:400;font-style:normal}
@font-face{font-family:'Montserrat';src:url(data:font/woff2;base64,${a.headings}) format('woff2');font-weight:700;font-style:normal}
@page{size:559px 794px;margin:0}
body{margin:0;background:#FFFFFF}
.card{width:559px;height:794px;box-sizing:border-box;padding:38px 40px 30px;background:#FFFFFF;color:${INK};display:flex;flex-direction:column;gap:11px;position:relative;overflow:hidden;font-family:'Butcher Ben Scrappy 14',cursive;page-break-after:always;break-after:page}
.card:last-child{page-break-after:auto;break-after:auto}
.frame{position:absolute;top:14px;left:14px;right:14px;bottom:14px;pointer-events:none}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.logo{height:28px;width:auto;flex-shrink:0;margin-top:4px}
.title{margin:0;font-family:'Butcher Ben Scrappy 14',cursive;font-size:38px;line-height:1.04;font-weight:400}
.hand{margin:-4px 0 0;font-size:22px;line-height:1.2}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.stat{position:relative;padding:7px 9px 6px;display:flex;flex-direction:column;gap:2px}
.stat b{font-family:'Montserrat',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.stat span{font-size:16px;font-weight:400;line-height:1.15}
.label{margin-top:3px;margin-bottom:-3px;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.ings{margin:0;padding:0;list-style:none;column-count:3;column-gap:16px;font-size:16px;line-height:1.3}
.ings li{break-inside:avoid;padding-left:13px;position:relative}
.ings li::before{content:'';position:absolute;left:1px;top:.5em;width:5px;height:5px;border-radius:50%;background:${INK}}
.ings li:nth-child(5n+1)::before{width:5.5px;height:4.5px;border-radius:55% 45% 50% 60%;top:.48em;transform:rotate(-18deg)}
.ings li:nth-child(5n+2)::before{width:4.2px;height:5.2px;border-radius:60% 50% 45% 55%;top:.56em;left:2px}
.ings li:nth-child(5n+3)::before{width:6px;height:4.6px;border-radius:45% 60% 55% 40%;top:.46em;left:0;transform:rotate(22deg)}
.ings li:nth-child(5n+4)::before{width:4.6px;height:4.2px;border-radius:50% 40% 60% 50%;top:.55em;left:1.5px}
.ings li:nth-child(5n)::before{width:5.2px;height:5.8px;border-radius:40% 55% 50% 60%;top:.46em;left:.5px;transform:rotate(-30deg)}
.ings li.ours-line{padding-bottom:7px}
.ours{background:url("data:image/svg+xml;utf8,${underlineSvg}") no-repeat left bottom/100% 7px;padding-bottom:4px}
.steps{display:flex;flex-direction:column;gap:6px;flex-grow:1;justify-content:space-evenly}
.step{display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:1.35}
.step em{font-style:normal;font-size:22px;line-height:1;font-weight:400;width:16px;flex-shrink:0}
.serve{margin:0;font-size:16px;line-height:1.3}
.serve b{font-family:'Montserrat',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-right:6px}
.tip{margin-top:6px;padding:10px 14px;font-size:17px;line-height:1.3}
.rough{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.tip .rough{z-index:-1}
`;

const card = (r, a) => `
<div class="card">
<div class="frame"></div>
<div class="top">
<h1 class="title">${esc(r.title)}</h1>
<img class="logo" src="data:image/png;base64,${a.logo}" alt="Butcher Ben, exceptional meat made easy">
</div>
<p class="hand">${esc(r.hand)}</p>
<div class="stats">
${r.stats.map((s) => `<div class="stat"><b>${esc(s.label)}</b><span>${esc(s.value)}</span></div>`).join('\n')}
</div>
<div class="label">You’ll need</div>
<ul class="ings">${r.ingredients.map((x) => (x.toLowerCase().includes(r.product.toLowerCase())
    ? `<li class="ours-line"><span class="ours">${esc(x)}</span></li>`
    : `<li>${esc(x)}</li>`)).join('')}</ul>
<div class="label">My recipe</div>
<div class="steps">
${r.steps.map((s, i) => `<div class="step"><em>${i + 1}</em><div>${esc(s)}</div></div>`).join('\n')}
</div>
<p class="serve"><b>Serve with</b>${esc(r.serveWith)}</p>
<div class="tip"><strong>Ben’s tip:</strong> ${esc(r.tip)}</div>
</div>`;

// Runs inside the page once the fonts are in. It draws the pen lines, tilts the handwriting a
// touch, then measures whether everything fits. The result is left on window.__sheet.
// The variation is seeded from each card's title: a card always draws the same, but no two match.
function draw() {
  document.querySelectorAll('.card').forEach((cardEl) => {
    let seed = [...cardEl.querySelector('.title').textContent].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % 2147483647, 7) || 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
    const f = (v) => v.toFixed(1);
    // One side of a box, drawn as a pen would: a few slightly off points joined by a smooth curve.
    const side = (x1, y1, x2, y2, w) => {
      const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 45));
      let d = '';
      let px = x1, py = y1;
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        const x = x1 + (x2 - x1) * t + (i < n ? rnd() * w * 2 : 0);
        const y = y1 + (y2 - y1) * t + (i < n ? rnd() * w * 2 : 0);
        d += ` Q${f((px + x) / 2 + rnd() * w * 1.6)} ${f((py + y) / 2 + rnd() * w * 1.6)} ${f(x)} ${f(y)}`;
        px = x; py = y;
      }
      return d;
    };
    // A box in one go round, starting just short of a corner and running a little past it at the end.
    const pen = (el, stroke, wobble, over) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const c = () => rnd() * wobble * 1.6;
      const pts = [[c(), c()], [w + c(), c()], [w + c(), h + c()], [c(), h + c()]];
      const start = Math.floor((rnd() + 0.5) * 4) % 4;
      const o = pts.slice(start).concat(pts.slice(0, start));
      const dx = o[1][0] - o[0][0], dy = o[1][1] - o[0][1], L = Math.hypot(dx, dy);
      const tail = over * (0.6 + (rnd() + 0.5));
      let d = `M${f(o[0][0] - dx / L * over * (rnd() + 0.5))} ${f(o[0][1] - dy / L * over * (rnd() + 0.5))}`;
      for (let i = 0; i < 4; i++) { const from = o[i], to = o[(i + 1) % 4]; d += side(from[0], from[1], to[0], to[1], wobble); }
      d += ` L${f(o[0][0] + dx / L * tail)} ${f(o[0][1] + dy / L * tail + rnd() * 1.5)}`;
      el.insertAdjacentHTML('afterbegin', `<svg class="rough" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#1A1714" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
    };
    // The tip panel: a piece of paper with slightly uneven edges.
    const paper = (el) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const pts = [];
      const n = 6;
      for (let i = 0; i <= n; i++) pts.push([w * i / n, rnd() * 4]);
      pts.push([w + rnd() * 3, h / 2]);
      for (let i = n; i >= 0; i--) pts.push([w * i / n, h + rnd() * 4]);
      pts.push([rnd() * 3, h / 2]);
      el.insertAdjacentHTML('afterbegin', `<svg class="rough" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><polygon points="${pts.map((q) => q.map(f).join(',')).join(' ')}" fill="#F1EBDC"/></svg>`);
    };
    const nudge = (el, deg, shift) => {
      el.style.transformOrigin = 'left center';
      el.style.transform = `translate(${f(rnd() * shift * 2)}px, ${f(rnd() * shift)}px) rotate(${(rnd() * deg * 2).toFixed(2)}deg)`;
    };

    // Neat but not perfect: lines are nearly straight with a slight waver.
    cardEl.querySelectorAll('.frame').forEach((el) => pen(el, 1, 1.0, 3));
    cardEl.querySelectorAll('.stat').forEach((el) => pen(el, 1.2, 1.7, 3));
    cardEl.querySelectorAll('.tip').forEach((el) => { paper(el); el.style.transform = `rotate(${(-0.7 + rnd() * 0.8).toFixed(2)}deg)`; });
    nudge(cardEl.querySelector('.title'), 0.4, 0);
    nudge(cardEl.querySelector('.hand'), 0.3, 0);
    cardEl.querySelectorAll('.stat span').forEach((el) => { el.style.display = 'inline-block'; nudge(el, 0.7, 0.5); });
    cardEl.querySelectorAll('.ings li').forEach((el) => nudge(el, 0.5, 0.6));
    cardEl.querySelectorAll('.step > div').forEach((el) => nudge(el, 0.2, 0.6));
    cardEl.querySelectorAll('.step em').forEach((el) => { el.style.display = 'inline-block'; el.style.fontSize = `${(22 + rnd() * 2).toFixed(1)}px`; nudge(el, 3, 0.6); });
  });

  // Did both fonts load, and does every side fit inside its border?
  const fonts = ['400 16px "Butcher Ben Scrappy 14"', '700 16px "Montserrat"'].map((name) => ({ name, loaded: document.fonts.check(name) }));
  const sides = [...document.querySelectorAll('.card')].map((el, i) => {
    const top = el.getBoundingClientRect().top;
    const frameBottom = Math.round(el.querySelector('.frame').getBoundingClientRect().bottom - top);
    const contentBottom = Math.round(el.querySelector('.tip').getBoundingClientRect().bottom - top);
    const over = Math.max(el.scrollHeight - el.clientHeight, contentBottom - frameBottom, 0);
    const lines = (node, lineHeight) => Math.round(node.getBoundingClientRect().height / lineHeight);
    return {
      side: i + 1,
      title: el.querySelector('.title').textContent,
      overBy: over,
      titleLines: lines(el.querySelector('.title'), 38 * 1.04),
      stepLines: [...el.querySelectorAll('.step > div')].map((d) => lines(d, 16 * 1.35)),
      wrappedIngredients: [...el.querySelectorAll('.ings li')].filter((li) => lines(li, 16 * 1.3) > 1 && !li.classList.contains('ours-line')).map((li) => li.textContent),
    };
  });
  window.__sheet = { fonts, sides };
}

// The drawing function above is copied into the page as text. Cloudflare's build tool wraps
// inner functions in a helper called __name, which the page does not have, so the page gets a
// harmless stand-in. Without it the card never draws inside the worker.
const NAME_SHIM = 'var __name=function(f){return f};';

// The whole sheet as one web page. `assets` holds the two fonts and the logo as base64 text.
export function sheetHtml(recipes, assets) {
  const problems = checkSheet(recipes);
  if (problems.length) throw new Error(problems.join(' '));
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Butcher Ben recipe sheet</title><style>${css(assets)}</style></head><body>${recipes.map((r) => card(r, assets)).join('')}<script>${NAME_SHIM}document.fonts.ready.then(${draw.toString()});</script></body></html>`;
}

// Turns the page's own measurements into plain sentences. An empty list means the sheet is fine.
export function fitProblems(sheet) {
  if (!sheet) return ['The sheet could not be measured.'];
  const problems = [];
  for (const font of sheet.fonts) if (!font.loaded) problems.push(`A font did not load (${font.name}), so the sheet would print in the wrong lettering.`);
  for (const s of sheet.sides) if (s.overBy > 0) problems.push(`"${s.title}" is too long for the card: it runs ${s.overBy}px past the bottom border. Shorten the steps or cut an ingredient.`);
  return problems;
}
