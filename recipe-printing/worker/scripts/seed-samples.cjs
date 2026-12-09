// One-off: puts the six sample cards into the recipe store as Approved, with each card drawn once
// as a one-page PDF. Writes the PDFs and a SQL file to the folder given, for wrangler to upload.
//   node scripts/seed-samples.cjs <out-folder>
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const here = path.join(__dirname, '..');
const samples = path.join(here, '..', 'test-print');
const out = process.argv[2];
if (!out) { console.error('Give an output folder.'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });

// The cut each card belongs to (the Shopify product without "- Pack"), read from Shopify on 9 Dec 2026.
const CUTS = {
  'Cottage Pie': ['seed-cottage-pie', 'gid://shopify/Product/15529510928516', 'Beef Mince'],
  'Sticky Glazed Pork Belly Slices': ['seed-sticky-pork-belly', 'gid://shopify/Product/15544350244996', 'Pork Belly Slices'],
  'Beef and Ale Stew': ['seed-beef-and-ale-stew', 'gid://shopify/Product/15529566666884', 'Diced Beef'],
  'Chicken Tray Bake': ['seed-chicken-tray-bake', 'gid://shopify/Product/15529510994052', 'Chicken Thighs'],
  'Chimichurri Ribeye': ['seed-chimichurri-ribeye', 'gid://shopify/Product/15529566830724', 'Beef Ribeye Steaks'],
  'Peppercorn Sirloin': ['seed-peppercorn-sirloin', 'gid://shopify/Product/15529735356548', 'Beef Sirloin Steaks'],
};
const files = ['recipes.json', 'sample-diced-beef.json', 'sample-chicken-thighs.json', 'sample-ribeye.json', 'sample-sirloin.json'];
const b64 = (f) => fs.readFileSync(path.join(here, 'src', 'design', f)).toString('base64');
const q = (v) => (v === null ? 'NULL' : `'${String(v).replace(/'/g, "''")}'`);

(async () => {
  const { sheetHtml, checkSheet, fitProblems } = await import('../src/template.js');
  const assets = { handwriting: b64('ButcherBenScrappy14-Regular.otf'), headings: b64('montserrat-latin-700-normal.woff2'), logo: b64('logo-butcher-ben.png') };
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 559, height: 794 } });
  const sql = [];
  const at = new Date().toISOString();
  for (const f of files) {
    for (const card of JSON.parse(fs.readFileSync(path.join(samples, f), 'utf8'))) {
      const [id, productId, productTitle] = CUTS[card.title];
      const rules = checkSheet([card]);
      if (rules.length) throw new Error(rules.join(' '));
      await page.setContent(sheetHtml([card], assets));
      await page.waitForFunction('window.__sheet', null, { timeout: 15000 });
      const fit = fitProblems(await page.evaluate('window.__sheet'));
      if (fit.length) throw new Error(fit.join(' '));
      const key = `cards/${id}.pdf`;
      await page.pdf({ path: path.join(out, `${id}.pdf`), width: '559px', height: '794px', printBackground: true });
      sql.push(`INSERT INTO recipes (id, product_id, product_title, title, card, status, written_by, sources, cost_usd, created_at, approved_by, approved_at, card_pdf_key)
VALUES (${q(id)}, ${q(productId)}, ${q(productTitle)}, ${q(card.title)}, ${q(JSON.stringify(card))}, 'Approved', 'Claude, in the design chat (Dec 2026)', '[]', 0, ${q(at)}, 'Ben (agreed as slice 1, 9 Dec 2026)', ${q(at)}, ${q(key)});`);
      console.log(`${card.title} -> ${productTitle}, ${key}`);
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(out, 'seed.sql'), sql.join('\n') + '\n');
})().catch((e) => { console.error(e.message); process.exit(1); });
