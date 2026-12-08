// Builds a recipe sheet from recipes.json using the "general Butcher Ben recipe" template
// from the Butcher Ben cooking cards design (claude.ai artifact TjW3Apt9Usc1As7UwgT7YP).
// One A5 page per recipe, so two recipes make one double-sided sheet.
// Usage: node build.js  ->  writes recipe-sheet.pdf and preview images beside this file.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dir = __dirname;
// Optional arguments: the recipes file and the name for the output files.
// node build.js                       -> recipes.json  -> recipe-sheet.pdf
// node build.js sample.json sample    -> sample.json   -> sample.pdf
const input = process.argv[2] || 'recipes.json';
const outName = process.argv[3] || 'recipe-sheet';
const recipes = JSON.parse(fs.readFileSync(path.join(dir, input), 'utf8'));
const b64 = (f) => fs.readFileSync(path.join(dir, 'design', f)).toString('base64');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const fonts = `
@font-face{font-family:'IM Fell English';src:url(data:font/ttf;base64,${b64('IMFellEnglish-Regular.ttf')}) format('truetype');font-weight:400;font-style:normal}
@font-face{font-family:'Butcher Ben Scrappy 14';src:url(data:font/otf;base64,${b64('ButcherBenScrappy14-Regular.otf')}) format('opentype');font-weight:400;font-style:normal}
@font-face{font-family:'Montserrat';src:url(data:font/woff2;base64,${b64('montserrat-latin-600-normal.woff2')}) format('woff2');font-weight:600;font-style:normal}
@font-face{font-family:'Montserrat';src:url(data:font/woff2;base64,${b64('montserrat-latin-700-normal.woff2')}) format('woff2');font-weight:700;font-style:normal}
`;

// The card styles below are copied unchanged from the design's Template-General card.
const cardCss = `
body{margin:0;background:#FFFFFF}
.card{width:559px;height:794px;box-sizing:border-box;padding:38px 40px 30px;background:#FFFFFF;color:#1A1714;display:flex;flex-direction:column;gap:11px;position:relative;overflow:hidden;font-family:'Butcher Ben Scrappy 14',cursive}
.frame{position:absolute;top:14px;left:14px;right:14px;bottom:14px;border:1px solid rgba(26,23,20,.35);pointer-events:none}
.top{display:flex;justify-content:space-between;align-items:center}
.eyebrow{font-family:'Montserrat',sans-serif;font-size:11px;font-weight:600;letter-spacing:.16em;color:#1A1714;text-transform:uppercase}
.head{display:flex;flex-direction:column;gap:4px}
.title{margin:0;font-family:'IM Fell English',Georgia,serif;font-size:40px;line-height:1;font-weight:400}
.hand{margin:0;font-family:'Butcher Ben Scrappy 14',cursive;font-size:22px;line-height:1.2;color:#1A1714}
.works{margin:0;font-size:15px;line-height:1.3}
.works b{font-family:'Montserrat',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-right:6px}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.stat{border:1.5px solid #1A1714;padding:7px 9px 6px;display:flex;flex-direction:column;gap:2px}
.stat b{font-family:'Montserrat',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;color:#1A1714;text-transform:uppercase}
.stat span{font-size:16px;font-weight:400;line-height:1.15}
.label{margin-top:3px;margin-bottom:-3px;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;display:flex;gap:8px;align-items:baseline}
.ingp{margin:0;font-size:16px;line-height:1.4}
.steps{display:flex;flex-direction:column;gap:6px}
.step{display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:1.35}
.step em{font-family:'Butcher Ben Scrappy 14',cursive;font-style:normal;font-size:22px;line-height:1;color:#1A1714;font-weight:400;width:16px;flex-shrink:0}
.tip{margin-top:auto;background:#F1EBDC;padding:10px 14px;transform:rotate(-0.8deg);font-family:'Butcher Ben Scrappy 14',cursive;font-size:17px;line-height:1.3}
.tip strong{color:#1A1714}
.foot{display:flex;justify-content:flex-end;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:600;letter-spacing:.12em;color:#1A1714;text-transform:uppercase}
.safe{margin:0;font-family:'Montserrat',sans-serif;font-size:10.5px;font-weight:600;line-height:1.45;color:#1A1714}
.safe b{font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-right:4px}
.steps{flex-grow:1;justify-content:space-evenly}
.tip{margin-top:6px}
`;

// Added to the design at Ben's request: ingredients always print as bullet points in columns.
const listCss = `
.ings{margin:0;padding:0;list-style:none;column-gap:16px;font-size:16px;line-height:1.3}
.ings li{break-inside:avoid;padding-left:13px;position:relative}
.ings li::before{content:'';position:absolute;left:1px;top:.5em;width:5px;height:5px;border-radius:50%;background:#1A1714}
/* Uneven bullets, so they look dotted in by hand rather than typed. */
.ings li:nth-child(5n+1)::before{width:5.5px;height:4.5px;border-radius:55% 45% 50% 60%;top:.48em;transform:rotate(-18deg)}
.ings li:nth-child(5n+2)::before{width:4.2px;height:5.2px;border-radius:60% 50% 45% 55%;top:.56em;left:2px}
.ings li:nth-child(5n+3)::before{width:6px;height:4.6px;border-radius:45% 60% 55% 40%;top:.46em;left:0;transform:rotate(22deg)}
.ings li:nth-child(5n+4)::before{width:4.6px;height:4.2px;border-radius:50% 40% 60% 50%;top:.55em;left:1.5px}
.ings li:nth-child(5n)::before{width:5.2px;height:5.8px;border-radius:40% 55% 50% 60%;top:.46em;left:.5px;transform:rotate(-30deg)}
/* Extra room under the line that carries the double underline. */
.ings li.has-ours{padding-bottom:7px}
`;

// Added at Ben's request: a rough, hand-drawn double underline under the product Butcher Ben sells.
const underlineSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 8' preserveAspectRatio='none'><g fill='none' stroke='%231A1714' stroke-width='1.3' stroke-linecap='round' vector-effect='non-scaling-stroke'><path vector-effect='non-scaling-stroke' d='M1 3.2 C 14 0.8, 30 3.6, 52 1.6 S 84 3.2, 99 1.2'/><path vector-effect='non-scaling-stroke' d='M6 6.8 C 22 4.8, 44 7.4, 66 5.4 S 86 6.6, 94 5'/></g></svg>`;
const underlineCss = `
.ours{background:url("data:image/svg+xml;utf8,${underlineSvg}") no-repeat left bottom/100% 7px;padding-bottom:4px}
`;

// Added at Ben's request: everything except the logo and the small headings looks hand drawn.
// The title uses the handwriting font; the border, boxes and tip panel get rough, drawn-by-hand outlines.
const handCss = `
.title{font-family:'Butcher Ben Scrappy 14',cursive;font-size:38px;line-height:1.04}
.frame{border:0}
.stat{border:0;position:relative}
.tip{background:none}
.tip .rough{z-index:-1}
.rough{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}
`;

// Added for printing only: one card per A5 page.
const printCss = `
@page{size:559px 794px;margin:0}
.card{page-break-after:always;break-after:page}
.card:last-child{page-break-after:auto;break-after:auto}
`;

const logo = `data:image/png;base64,${b64('logo-butcher-ben.png')}`;

// Underlines the whole ingredient line that names the product we sell, quantity included.
const markProduct = (text, product) =>
  text.toLowerCase().includes(product.toLowerCase()) ? `<span class="ours">${esc(text)}</span>` : esc(text);

const card = (r) => {
  if (!r.product || !r.ingredients.some((x) => x.toLowerCase().includes(r.product.toLowerCase()))) throw new Error(`"${r.title}": set "product" to the Butcher Ben product exactly as it is worded in the ingredients, so it can be underlined`);
  if (r.steps.length > 5) throw new Error(`"${r.title}" has ${r.steps.length} steps; the design allows 5 at most`);
  if (!Array.isArray(r.ingredients)) throw new Error(`"${r.title}": ingredients must be a list, one short item each, so they print as bullet points`);
  if (!r.serveWith) throw new Error(`"${r.title}": add a "serveWith" note (a carb or side) so the card is a full meal`);
  for (const need of ['Prep time', 'Cook time']) if (!r.stats.some((x) => x.label === need)) throw new Error(`"${r.title}": the boxes must include "${need}"`);
  const titleStyle = r.titleSize ? ` style="font-size:${Number(r.titleSize)}px"` : '';
  return `
<div class="card">
<div class="frame"></div>
<div class="top" style="align-items:flex-start;gap:16px">
<h1 class="title"${titleStyle}>${esc(r.title)}</h1>
<img src="${logo}" alt="Butcher Ben, exceptional meat made easy" style="height:28px;width:auto;flex-shrink:0;margin-top:4px">
</div>
<p class="hand" style="margin-top:-4px">${esc(r.hand)}</p>
<div class="stats" style="grid-template-columns:repeat(${r.stats.length},minmax(0,1fr))">
${r.stats.map((s) => `<div class="stat"><b>${esc(s.label)}</b><span>${esc(s.value)}</span></div>`).join('\n')}
</div>
<div class="label">You’ll need</div>
<ul class="ings" style="column-count:${Number(r.ingredientColumns) || 3}">${r.ingredients.map((x) => `<li${x.toLowerCase().includes(r.product.toLowerCase()) ? ' class="has-ours"' : ''}>${markProduct(x, r.product)}</li>`).join('')}</ul>
<div class="label">My recipe</div>
<div class="steps">
${r.steps.map((s, i) => `<div class="step"><em>${i + 1}</em><div>${esc(s)}</div></div>`).join('\n')}
</div>
<p class="works" style="font-size:16px"><b>Serve with</b>${esc(r.serveWith)}</p>
<div class="tip"><strong>Ben’s tip:</strong> ${esc(r.tip)}</div>
</div>`;
};

(async () => {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${fonts}${cardCss}${listCss}${underlineCss}${handCss}${printCss}</style></head><body>${recipes.map(card).join('')}</body></html>`;
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 559, height: 794 }, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  // Draw the pen lines and nudge the handwriting so nothing sits perfectly straight.
  // The variation is seeded from each card's title: a card always builds the same, but no two cards match.
  await p.evaluate(() => {
    document.querySelectorAll('.card').forEach((cardEl) => {
      let seed = [...cardEl.querySelector('.title').textContent].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % 2147483647, 7) || 7;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
      const f = (v) => v.toFixed(1);
      // One side of a box, drawn as a pen would: a few slightly off points joined by a smooth curve.
      const side = (x1, y1, x2, y2, w) => {
        const len = Math.hypot(x2 - x1, y2 - y1);
        const n = Math.max(2, Math.round(len / 70));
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
      const pen = (el, { stroke, wobble, over }) => {
        const w = el.offsetWidth, h = el.offsetHeight;
        const c = () => rnd() * wobble * 1.6;
        const pts = [[c(), c()], [w + c(), c()], [w + c(), h + c()], [c(), h + c()]];
        const start = Math.floor((rnd() + 0.5) * 4) % 4;
        const o = pts.slice(start).concat(pts.slice(0, start));
        const dx = o[1][0] - o[0][0], dy = o[1][1] - o[0][1], L = Math.hypot(dx, dy);
        const tail = over * (0.6 + (rnd() + 0.5));
        let d = `M${f(o[0][0] - dx / L * over * (rnd() + 0.5))} ${f(o[0][1] - dy / L * over * (rnd() + 0.5))}`;
        for (let i = 0; i < 4; i++) { const a = i === 0 ? null : o[i], b2 = o[(i + 1) % 4]; const from = o[i]; d += side(from[0], from[1], b2[0], b2[1], wobble); }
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
      const nudge = (el, deg, shift) => { el.style.transform = `translate(${f(rnd() * shift * 2)}px, ${f(rnd() * shift)}px) rotate(${(rnd() * deg * 2).toFixed(2)}deg)`; };

      cardEl.querySelectorAll('.frame').forEach((el) => pen(el, { stroke: 1, wobble: 0.7, over: 3 }));
      cardEl.querySelectorAll('.stat').forEach((el) => pen(el, { stroke: 1.2, wobble: 0.45, over: 2.5 }));
      cardEl.querySelectorAll('.tip').forEach((el) => { paper(el); el.style.transform = `rotate(${(-0.7 + rnd() * 0.8).toFixed(2)}deg)`; });

      // Handwriting never sits dead level: tilt and shift each piece a touch.
      const title = cardEl.querySelector('.title'); title.style.transformOrigin = 'left center'; nudge(title, 0.4, 0);
      const hand = cardEl.querySelector('.hand'); hand.style.transformOrigin = 'left center'; nudge(hand, 0.3, 0);
      cardEl.querySelectorAll('.stat span').forEach((el) => { el.style.display = 'inline-block'; el.style.transformOrigin = 'left center'; nudge(el, 0.7, 0.5); });
      cardEl.querySelectorAll('.ings li').forEach((el) => { el.style.transformOrigin = 'left center'; nudge(el, 0.5, 0.6); });
      cardEl.querySelectorAll('.step > div').forEach((el) => { el.style.transformOrigin = 'left center'; nudge(el, 0.2, 0.6); });
      cardEl.querySelectorAll('.step em').forEach((el) => { el.style.display = 'inline-block'; el.style.fontSize = `${(22 + rnd() * 2).toFixed(1)}px`; nudge(el, 3, 0.6); });
    });
  });
  // Check every font the design uses actually loaded, so a fallback font is never printed by mistake.
  const fontsOk = await p.evaluate(() =>
    ['400 16px "Butcher Ben Scrappy 14"', '700 16px "Montserrat"'].map((f) => [f, document.fonts.check(f)]));
  // The design's rule: nothing may run past the bottom border. Measure the tip panel (the last thing on the card) against the frame.
  const fit = await p.evaluate(() =>
    [...document.querySelectorAll('.card')].map((el, i) => {
      const frame = el.querySelector('.frame').getBoundingClientRect();
      const foot = el.querySelector('.tip').getBoundingClientRect();
      // Lines per step, for information: the template notes ask for two lines at most.
      const stepLines = [...el.querySelectorAll('.step > div')].map((d) => Math.round(d.getBoundingClientRect().height / (16 * 1.35)));
      return { side: i + 1, stepLines, footBottom: Math.round(foot.bottom - el.getBoundingClientRect().top), frameBottom: Math.round(frame.bottom - el.getBoundingClientRect().top), overflowPx: el.scrollHeight - el.clientHeight };
    }));
  await p.pdf({ path: path.join(dir, `${outName}.pdf`), width: '559px', height: '794px', printBackground: true });
  const sides = await p.$$('.card');
  for (let i = 0; i < sides.length; i++) {
    await sides[i].screenshot({ path: path.join(dir, outName === 'recipe-sheet' ? `preview-side-${i + 1}.png` : `${outName}-side-${i + 1}.png`) });
  }
  await browser.close();
  console.log(JSON.stringify({ fontsOk, fit }));
  if (fontsOk.some((f) => !f[1])) { console.error('A design font did not load'); process.exit(1); }
  if (fit.some((f) => f.overflowPx > 0 || f.footBottom > f.frameBottom)) { console.error('Content runs past the bottom border'); process.exit(1); }
})();
