// Builds the test recipe sheet: one A5 page per recipe, so two recipes make one double-sided sheet.
// Usage: node build.js  ->  writes recipe-sheet-test.pdf beside this file.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dir = __dirname;
const recipes = JSON.parse(fs.readFileSync(path.join(dir, 'recipes.json'), 'utf8'));
const b64 = (f) => fs.readFileSync(path.join(dir, f)).toString('base64');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const font = (family, file, weight, style = 'normal') =>
  `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};` +
  `src:url(data:font/woff2;base64,${b64('fonts/' + file)}) format("woff2");}`;

const css = `
${font('EB Garamond', 'eb-garamond-latin-400-normal.woff2', 400)}
${font('EB Garamond', 'eb-garamond-latin-500-normal.woff2', 500)}
${font('EB Garamond', 'eb-garamond-latin-600-normal.woff2', 600)}
${font('EB Garamond', 'eb-garamond-latin-400-italic.woff2', 400, 'italic')}
${font('Montserrat', 'montserrat-latin-400-normal.woff2', 400)}
${font('Montserrat', 'montserrat-latin-500-normal.woff2', 500)}
${font('Montserrat', 'montserrat-latin-600-normal.woff2', 600)}
${font('Montserrat', 'montserrat-latin-700-normal.woff2', 700)}
@page{size:148mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff;color:#1A1714;font-family:"Montserrat",sans-serif}
.page{width:148mm;height:210mm;padding:10mm 11mm 8mm;display:flex;flex-direction:column;page-break-after:always;overflow:hidden}
.page:last-child{page-break-after:auto}
header{display:flex;justify-content:space-between;align-items:center;padding-bottom:3mm;border-bottom:0.35mm solid #1A1714}
header img{height:6.5mm}
.cut{font-size:6.6pt;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
h1{font-family:"EB Garamond",serif;font-weight:500;font-size:23pt;line-height:1.04;margin-top:5mm;letter-spacing:-.005em}
.intro{font-family:"EB Garamond",serif;font-style:italic;font-size:10.6pt;line-height:1.3;margin-top:2.2mm;color:#453d35}
.facts{display:flex;gap:7mm;margin-top:3.6mm;padding:2.2mm 0;border-top:0.2mm solid #CBC3B8;border-bottom:0.2mm solid #CBC3B8}
.facts div{font-size:7.2pt;line-height:1.3}
.facts b{display:block;font-size:5.8pt;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#6b6258}
.cols{display:grid;grid-template-columns:43mm 1fr;gap:6mm;margin-top:4mm;flex:1;min-height:0}
h2{font-size:6.2pt;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-bottom:2mm}
ul{list-style:none}
ul li{font-size:7.6pt;line-height:1.32;padding:1.05mm 0;border-bottom:0.15mm solid #e4ded4}
ul li:last-child{border-bottom:0}
ol{list-style:none;counter-reset:s}
ol li{counter-increment:s;position:relative;padding-left:6.2mm;font-size:7.9pt;line-height:1.4;margin-bottom:2mm}
ol li::before{content:counter(s);position:absolute;left:0;top:-.5mm;font-family:"EB Garamond",serif;font-size:12.5pt;font-weight:600;line-height:1}
.tip{margin-top:2.5mm;padding:2.4mm 3mm;background:#F6F3EE;font-size:7.5pt;line-height:1.38}
.tip b{font-weight:700}
footer{margin-top:3mm;padding-top:2.2mm;border-top:0.2mm solid #CBC3B8;font-size:6.2pt;line-height:1.4;color:#453d35}
footer .row{display:flex;justify-content:space-between;gap:6mm;margin-top:1mm}
footer b{font-weight:700;color:#1A1714}
`;

const page = (r) => `
<section class="page">
  <header><img src="data:image/png;base64,${b64('logo.png')}" alt="Butcher Ben"><span class="cut">${esc(r.cut)}</span></header>
  <h1>${esc(r.title)}</h1>
  <p class="intro">${esc(r.intro)}</p>
  <div class="facts">
    <div><b>Serves</b>${esc(r.serves)}</div>
    <div><b>Preparation</b>${esc(r.prep)}</div>
    <div><b>Cooking</b>${esc(r.cook)}</div>
  </div>
  <div class="cols">
    <div><h2>Ingredients</h2><ul>${r.ingredients.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
    <div><h2>Method</h2><ol>${r.method.map((m) => `<li>${esc(m)}</li>`).join('')}</ol>
      <p class="tip"><b>Butcher's tip.</b> ${esc(r.tip)}</p></div>
  </div>
  <footer>
    <div><b>Allergens.</b> ${esc(r.allergens)}</div>
    <div class="row"><span>butcherben.co.uk</span><span>Test sheet, not for customer boxes</span></div>
  </footer>
</section>`;

(async () => {
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>${css}</style></head><body>${recipes.map(page).join('')}</body></html>`;
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 559, height: 794 }, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  // Stop if any side's content is taller than the A5 page, so a cut-off sheet is never printed.
  const over = await p.evaluate(() =>
    [...document.querySelectorAll('.page')].map((el, i) => {
      const cols = el.querySelector('.cols');
      return { side: i + 1, overflowPx: Math.max(el.scrollHeight - el.clientHeight, cols.scrollHeight - cols.clientHeight) };
    }));
  await p.pdf({ path: path.join(dir, 'recipe-sheet-test.pdf'), width: '148mm', height: '210mm', printBackground: true });
  const sides = await p.$$('.page');
  for (let i = 0; i < sides.length; i++) {
    await sides[i].screenshot({ path: path.join(dir, `preview-side-${i + 1}.png`) });
  }
  await browser.close();
  console.log(JSON.stringify(over));
  if (over.some((o) => o.overflowPx > 1)) {
    console.error('Content does not fit on A5');
    process.exit(1);
  }
})();
