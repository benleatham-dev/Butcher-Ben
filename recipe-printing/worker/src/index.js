import puppeteer from '@cloudflare/puppeteer';
import pdf from './recipe-sheet.pdf';
import handwriting from './design/ButcherBenScrappy14-Regular.otf';
import headings from './design/montserrat-latin-700-normal.woff2';
import logo from './design/logo-butcher-ben.png';
import prompt from './prompt.md';
import { createHandler } from './core.js';

const toBase64 = (buffer) => {
  const bytes = new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(out);
};

// The fonts and logo, turned into text once and reused.
let assets;
const cardAssets = () => (assets ||= { handwriting: toBase64(handwriting), headings: toBase64(headings), logo: toBase64(logo) });

// Opens the finished page in Cloudflare's browser, waits for the card to draw itself, and saves
// it as an A5 PDF. Also returns the page's own measurements so the caller can check it fits.
async function toPdf(env, html) {
  const browser = await puppeteer.launch(env.BROWSER);
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 559, height: 794 });
    await page.setContent(html, { waitUntil: 'load' });
    await page.waitForFunction('window.__sheet', { timeout: 15000 });
    const sheet = await page.evaluate('window.__sheet');
    const out = await page.pdf({ width: '559px', height: '794px', printBackground: true });
    return { pdf: out, sheet };
  } finally {
    await browser.close();
  }
}

export default { fetch: createHandler(pdf, { assets: cardAssets, toPdf, prompt }) };
