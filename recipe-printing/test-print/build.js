// Makes a preview of a recipe sheet on this computer: a PDF and one picture per side.
// The card itself lives in ../worker/src/template.js, the same file the worker prints from,
// so what you see here is what prints.
//
//   node build.js                       -> recipes.json  -> recipe-sheet.pdf, preview-side-N.png
//   node build.js sample.json sample    -> sample.json   -> sample.pdf, sample-side-N.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dir = __dirname;
const design = path.join(dir, '..', 'worker', 'src', 'design');
const input = process.argv[2] || 'recipes.json';
const outName = process.argv[3] || 'recipe-sheet';
const b64 = (f) => fs.readFileSync(path.join(design, f)).toString('base64');

(async () => {
  const { sheetHtml, checkSheet, fitProblems } = await import('../worker/src/template.js');
  const recipes = JSON.parse(fs.readFileSync(path.join(dir, input), 'utf8'));
  const rules = checkSheet(recipes);
  if (rules.length) { console.error(rules.join('\n')); process.exit(1); }

  const html = sheetHtml(recipes, {
    handwriting: b64('ButcherBenScrappy14-Regular.otf'),
    headings: b64('montserrat-latin-700-normal.woff2'),
    logo: b64('logo-butcher-ben.png'),
  });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 559, height: 794 }, deviceScaleFactor: 2 });
  await page.setContent(html);
  await page.waitForFunction('window.__sheet', null, { timeout: 15000 });
  const sheet = await page.evaluate('window.__sheet');
  for (const s of sheet.sides) console.log(JSON.stringify(s));

  await page.pdf({ path: path.join(dir, `${outName}.pdf`), width: '559px', height: '794px', printBackground: true });
  const sides = await page.$$('.card');
  for (let i = 0; i < sides.length; i++) {
    await sides[i].screenshot({ path: path.join(dir, outName === 'recipe-sheet' ? `preview-side-${i + 1}.png` : `${outName}-side-${i + 1}.png`) });
  }
  await browser.close();

  const problems = fitProblems(sheet);
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`OK: ${outName}.pdf, ${sides.length} side(s), everything fits.`);
})();
