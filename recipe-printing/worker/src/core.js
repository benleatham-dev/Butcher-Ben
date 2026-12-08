// Recipe sheet test printing.
//
// Three things live here:
//   1. A private test page with a "Print test sheet" button.
//   2. The address iPacky's "Order First Scan" webhook can call.
//   3. The PrintNode calls both of them use.
//
// The test button prints a fixed sheet. A recipe pasted into the page is drawn with the card
// template (template.js) and printed the same way. Choosing recipes per order comes later.

import { checkSheet, sheetHtml, fitProblems } from './template.js';

const PRINTNODE = 'https://api.printnode.com';

// Plain-English meaning of each PrintNode job state.
const STATE_WORDS = {
  new: 'Waiting for the computer to come online',
  sent_to_client: 'Sent to the computer',
  queued: 'Queued on the computer',
  in_progress: 'Printing',
  done: 'Printed',
  error: 'Failed',
  expired: 'Expired before the computer came online',
  deleted: 'Cancelled',
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const toBase64 = (buffer) => {
  const bytes = new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(out);
};

// Compare two strings without leaking where they differ.
const safeEqual = (a, b) => {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

async function printnode(env, path, init = {}) {
  // The secret was saved in Cloudflare under the name "printnode", so both names are accepted.
  const apiKey = (env.PRINTNODE_API_KEY || env.printnode || '').trim();
  if (!apiKey) throw new UserError('The PrintNode key has not been added to this worker yet.', 503);
  const res = await fetch(PRINTNODE + path, {
    ...init,
    headers: { authorization: 'Basic ' + btoa(apiKey + ':'), 'content-type': 'application/json', ...(init.headers || {}) },
  });
  const text = await res.text();
  let body;
  try { body = JSON.parse(text); } catch { body = text; }
  if (!res.ok) {
    const why = body && body.message ? body.message : `status ${res.status}`;
    throw new UserError(`PrintNode refused the request: ${why}`, 502);
  }
  return body;
}

class UserError extends Error {
  constructor(message, status = 400, problems) { super(message); this.status = status; this.problems = problems; }
}

// Printers that can print the sheet: double-sided and A5.
export async function listPrinters(env) {
  const printers = await printnode(env, '/printers');
  return printers
    .filter((p) => p.capabilities && p.capabilities.duplex && Object.keys(p.capabilities.papers || {}).includes('A5'))
    .map((p) => ({
      id: p.id,
      name: p.name,
      printerOnline: p.state === 'online',
      computer: p.computer.name,
      computerConnected: p.computer.state === 'connected',
    }));
}

export async function sendSheet(env, pdf, printerId, title) {
  const id = Number(printerId);
  if (!Number.isInteger(id) || id <= 0) throw new UserError('Choose a printer first.');
  const allowed = await listPrinters(env);
  if (!allowed.some((p) => p.id === id)) throw new UserError('That printer cannot print a double-sided A5 sheet.');
  const jobId = await printnode(env, '/printjobs', {
    method: 'POST',
    body: JSON.stringify({
      printerId: id,
      title,
      contentType: 'pdf_base64',
      content: toBase64(pdf),
      source: 'Butcher Ben recipe printing',
      expireAfter: 3600, // if the computer is off, give up after an hour rather than print unexpectedly later
      options: { paper: 'A5', duplex: 'long-edge', fit_to_page: false, copies: 1 },
    }),
  });
  return jobId;
}

export async function jobStatus(env, jobId) {
  const id = Number(jobId);
  if (!Number.isInteger(id) || id <= 0) throw new UserError('Unknown print job.');
  const [jobs, states] = await Promise.all([printnode(env, `/printjobs/${id}`), printnode(env, `/printjobs/${id}/states`)]);
  if (!jobs.length) throw new UserError('Unknown print job.', 404);
  const job = jobs[0];
  const history = (states[0] || []).map((s) => ({ at: s.createTimestamp, state: s.state, message: (s.message || '').split('\n')[0] }));
  const last = history[history.length - 1];
  return {
    id: job.id,
    state: job.state,
    words: STATE_WORDS[job.state] || job.state,
    detail: job.state === 'error' && last ? last.message : '',
    finished: ['done', 'error', 'expired', 'deleted'].includes(job.state),
    printer: job.printer.name,
    computerConnected: job.printer.computer.state === 'connected',
  };
}

// iPacky signs each webhook: base64 HMAC-SHA256 of the raw body, using the webhook secret.
export async function verifyIpacky(secret, rawBody, signature) {
  if (!secret || !signature) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(rawBody));
  return safeEqual(toBase64(mac), signature.trim());
}

const page = (token) => `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Recipe sheet test print</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#FBF7EF;color:#1A1714;font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:620px;margin:0 auto;padding:32px 20px 60px}
h1{font:400 32px/1.1 Georgia,serif;margin:0 0 6px}
.sub{margin:0 0 24px;color:#5c554c}
h2{font-size:12px;letter-spacing:.14em;text-transform:uppercase;margin:28px 0 10px}
.printer{display:flex;gap:12px;align-items:flex-start;padding:14px;border:1.5px solid #1A1714;background:#fff;margin-bottom:10px;cursor:pointer}
.printer input{margin-top:4px;width:18px;height:18px;accent-color:#4A7C2A}
.printer b{display:block}
.printer small{color:#5c554c}
.ok{color:#3D6622}.warn{color:#8C3A2B}
button{font:600 17px system-ui,sans-serif;background:#4A7C2A;color:#fff;border:0;padding:14px 22px;cursor:pointer;margin-top:8px}
button:hover{background:#3D6622}
button:disabled{background:#8A8276;cursor:not-allowed}
#result{margin-top:22px;padding:14px;background:#F1EBDC;display:none}
#result b{display:block;font-size:18px}
.note{margin-top:28px;font-size:14px;color:#5c554c}
.err{background:#f6dcd6!important}
textarea{width:100%;min-height:220px;padding:12px;border:1.5px solid #1A1714;background:#fff;font:14px/1.4 ui-monospace,Menlo,Consolas,monospace}
.quiet{background:#fff;color:#1A1714;border:1.5px solid #1A1714;margin-right:8px}
.quiet:hover{background:#F1EBDC}
#cardresult{margin-top:22px;padding:14px;background:#F1EBDC;display:none}
#cardresult b{display:block;font-size:18px}
#cardresult ul{margin:6px 0 0;padding-left:20px}
a{color:#3D6622}
</style>
</head>
<body>
<main>
<h1>Recipe sheet test print</h1>
<p class="sub">Prints one double-sided A5 sheet: Beef and Ale Stew on the front, Chicken Tray Bake on the back.</p>
<h2>Choose a printer</h2>
<div id="printers">Loading printers…</div>
<button id="go" disabled>Print test sheet</button>
<div id="result" role="status" aria-live="polite"></div>
<h2>Print a new recipe card</h2>
<p>Paste a recipe written with <a href="/t/${token}/prompt" target="_blank" rel="noopener">the recipe prompt</a>. One recipe prints on one side. Two recipes in a list print front and back.</p>
<textarea id="recipe" spellcheck="false" aria-label="Recipe" placeholder='{ "title": "...", ... }'></textarea>
<button id="preview" class="quiet">Check and preview</button>
<button id="printcard">Print this card</button>
<div id="cardresult" role="status" aria-live="polite"></div>
<p class="note">Only printers that can print both sides on A5 are listed. Load A5 paper before printing. If the computer is not connected, the sheet waits up to one hour and then gives up.</p>
</main>
<script>
const base = ${JSON.stringify('/t/' + token)};
const box = document.getElementById('printers'), go = document.getElementById('go'), result = document.getElementById('result');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const show = (title, detail, bad) => { result.style.display = 'block'; result.className = bad ? 'err' : ''; result.innerHTML = '<b>' + esc(title) + '</b>' + (detail ? esc(detail) : ''); };
async function call(path, init) {
  const res = await fetch(base + path, init);
  const body = await res.json().catch(() => ({ error: 'Unexpected reply from the server.' }));
  if (!res.ok) throw new Error(body.error || 'Something went wrong.');
  return body;
}
async function load() {
  try {
    const { printers } = await call('/printers');
    if (!printers.length) { box.textContent = 'No printer on this PrintNode account can print both sides on A5.'; return; }
    box.innerHTML = printers.map((p, i) =>
      '<label class="printer"><input type="radio" name="p" value="' + p.id + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + esc(p.name) + '</b><small>Computer ' + esc(p.computer) + ': ' +
      (p.computerConnected ? '<span class="ok">connected</span>' : '<span class="warn">not connected, the sheet will wait</span>') +
      (p.printerOnline ? '' : ' · <span class="warn">printer offline</span>') + '</small></span></label>').join('');
    go.disabled = false;
  } catch (e) { box.textContent = e.message; }
}
async function watch(id) {
  for (let i = 0; i < 90; i++) {
    const s = await call('/job/' + id);
    show(s.words, (s.detail ? s.detail + '. ' : '') + 'Printer: ' + s.printer + '. Job ' + s.id + '.', s.state === 'error' || s.state === 'expired');
    if (s.finished) return;
    await new Promise((r) => setTimeout(r, 2000));
  }
}
go.addEventListener('click', async () => {
  const chosen = document.querySelector('input[name=p]:checked');
  if (!chosen) return;
  go.disabled = true;
  show('Sending…', '');
  try {
    const { jobId } = await call('/print', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ printerId: Number(chosen.value) }) });
    await watch(jobId);
  } catch (e) { show('Not sent', e.message, true); }
  go.disabled = false;
});
const cardBox = document.getElementById('cardresult'), recipeBox = document.getElementById('recipe');
const cardShow = (title, html, bad) => { cardBox.style.display = 'block'; cardBox.className = bad ? 'err' : ''; cardBox.innerHTML = '<b>' + esc(title) + '</b>' + (html || ''); };
const problemList = (list) => '<ul>' + list.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>';
function readRecipe() {
  const text = recipeBox.value.trim().replace(/^\`\`\`(json)?/, '').replace(/\`\`\`$/, '');
  if (!text) { cardShow('Nothing to check', 'Paste a recipe first.', true); return null; }
  try { return JSON.parse(text); } catch (e) { cardShow('This is not a complete recipe', 'The text could not be read. Copy the whole reply, from the first { to the last }.', true); return null; }
}
async function cardCall(path, payload) {
  const res = await fetch(base + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
  if (res.ok && (res.headers.get('content-type') || '').includes('application/pdf')) return { pdf: await res.blob() };
  const body = await res.json().catch(() => ({ error: 'Unexpected reply from the server.' }));
  if (!res.ok) { const e = new Error(body.error || 'Something went wrong.'); e.problems = body.problems; throw e; }
  return body;
}
document.getElementById('preview').addEventListener('click', async () => {
  const recipes = readRecipe(); if (!recipes) return;
  cardShow('Checking…', '');
  try {
    const { pdf } = await cardCall('/card.pdf', { recipes });
    cardShow('The card fits', '<a href="' + URL.createObjectURL(pdf) + '" target="_blank" rel="noopener">Open the preview</a>');
  } catch (e) { cardShow(e.message, e.problems ? problemList(e.problems) : '', true); }
});
document.getElementById('printcard').addEventListener('click', async () => {
  const recipes = readRecipe(); if (!recipes) return;
  const chosen = document.querySelector('input[name=p]:checked');
  if (!chosen) { cardShow('Choose a printer first', '', true); return; }
  cardShow('Sending…', '');
  try {
    const { jobId } = await cardCall('/print-card', { recipes, printerId: Number(chosen.value) });
    cardShow('Sent to the printer', 'Job ' + esc(jobId) + '. Progress shows for the test sheet only, so check the printer.');
  } catch (e) { cardShow(e.message, e.problems ? problemList(e.problems) : '', true); }
});
load();
</script>
</body>
</html>`;

// Accepts one recipe, a list of one or two, or { recipes: ... }.
const recipesFrom = (body) => {
  const r = body && body.recipes !== undefined ? body.recipes : body;
  if (Array.isArray(r)) return r;
  return r && typeof r === 'object' ? [r] : [];
};

// `card` is what the worker needs to draw a recipe: the fonts and logo, a way to turn the
// finished page into a PDF, and the prompt text. Tests pass stand-ins.
export function createHandler(pdf, card = {}) {
  // Checks the recipe, draws it, and checks it fits. Problems come back as plain sentences.
  async function drawCard(env, body) {
    const recipes = recipesFrom(body);
    const rules = checkSheet(recipes);
    if (rules.length) throw new UserError('The recipe needs changing before it can print.', 422, rules);
    if (!card.toPdf) throw new UserError('This worker cannot draw recipe cards yet.', 503);
    let drawn, sheet;
    try {
      ({ pdf: drawn, sheet } = await card.toPdf(env, sheetHtml(recipes, card.assets())));
    } catch (err) {
      console.log(JSON.stringify({ event: 'draw_failed', error: String(err && err.message) }));
      throw new UserError(`The card could not be drawn. Cloudflare's browser said: ${String(err && err.message).split('\n')[0]}`, 502);
    }
    const fit = fitProblems(sheet);
    if (fit.length) throw new UserError('The recipe does not fit the card.', 422, fit);
    return { pdf: drawn, recipes };
  }

  return async function handle(request, env, ctx) {
    const url = new URL(request.url);
    try {
      // --- iPacky "Order First Scan" webhook -------------------------------------------------
      if (url.pathname === '/ipacky/first-scan' && request.method === 'POST') {
        const raw = await request.text();
        if (!env.IPACKY_WEBHOOK_SECRET) return json({ error: 'The iPacky webhook secret has not been added to this worker yet.' }, 503);
        if (!(await verifyIpacky(env.IPACKY_WEBHOOK_SECRET, raw, request.headers.get('x-webhook-hmac-sha256')))) return json({ error: 'Signature did not match.' }, 401);
        if (!env.DEFAULT_PRINTER_ID) return json({ error: 'No printer has been set for webhook prints.' }, 503);
        let order = {};
        try { order = JSON.parse(raw); } catch { /* a test webhook may carry no order */ }
        const title = `Recipe sheet for order ${order.name || 'test'}`;
        // Reply straight away (iPacky allows 5 seconds) and send the print in the background.
        ctx.waitUntil(sendSheet(env, pdf, env.DEFAULT_PRINTER_ID, title).then(
          (jobId) => console.log(JSON.stringify({ event: 'printed', order: order.name, location: order.actionFromLocationId, user: order.actionByUserId, jobId })),
          (err) => console.log(JSON.stringify({ event: 'print_failed', order: order.name, error: err.message })),
        ));
        return json({ ok: true });
      }

      // --- Private test page -----------------------------------------------------------------
      const m = url.pathname.match(/^\/t\/([^/]+)(\/.*)?$/);
      if (m && env.TEST_TOKEN && safeEqual(m[1], env.TEST_TOKEN)) {
        const rest = m[2] || '/';
        if (rest === '/' && request.method === 'GET') {
          return new Response(page(env.TEST_TOKEN), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
        }
        if (rest === '/printers' && request.method === 'GET') return json({ printers: await listPrinters(env) });
        if (rest === '/print' && request.method === 'POST') {
          const body = await request.json().catch(() => ({}));
          return json({ jobId: await sendSheet(env, pdf, body.printerId, 'Recipe sheet test print') });
        }
        const job = rest.match(/^\/job\/(\d+)$/);
        if (job && request.method === 'GET') return json(await jobStatus(env, job[1]));
        if (rest === '/sheet.pdf' && request.method === 'GET') return new Response(pdf, { headers: { 'content-type': 'application/pdf' } });
        if (rest === '/prompt' && request.method === 'GET') return new Response(card.prompt || '', { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
        if (rest === '/card.pdf' && request.method === 'POST') {
          const drawn = await drawCard(env, await request.json().catch(() => null));
          return new Response(drawn.pdf, { headers: { 'content-type': 'application/pdf', 'cache-control': 'no-store' } });
        }
        if (rest === '/print-card' && request.method === 'POST') {
          const body = await request.json().catch(() => null);
          const drawn = await drawCard(env, body);
          const title = `Recipe card: ${drawn.recipes.map((r) => r.title).join(' / ')}`;
          return json({ jobId: await sendSheet(env, drawn.pdf, body.printerId, title) });
        }
      }
      return new Response('Not found', { status: 404 });
    } catch (err) {
      if (err instanceof UserError) return json(err.problems ? { error: err.message, problems: err.problems } : { error: err.message }, err.status);
      console.log(JSON.stringify({ event: 'error', error: String(err && err.message) }));
      return json({ error: 'Something went wrong on the server.' }, 500);
    }
  };
}
