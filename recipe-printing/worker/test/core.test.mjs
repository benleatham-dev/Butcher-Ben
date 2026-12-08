// Run with: node --test test/
// PrintNode is replaced by a stand-in, so running these never prints anything.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { createHandler, verifyIpacky } from '../src/core.js';

const pdf = new TextEncoder().encode('%PDF-test').buffer;
const handle = createHandler(pdf);
const env = { TEST_TOKEN: 'tok123', PRINTNODE_API_KEY: 'key', IPACKY_WEBHOOK_SECRET: 'whsec', DEFAULT_PRINTER_ID: '2' };
const PRINTERS = [
  { id: 1, name: 'Label', state: 'online', computer: { name: 'PC', state: 'connected' }, capabilities: { duplex: false, papers: { '4x6': [1, 1] } } },
  { id: 2, name: 'Brother', state: 'online', computer: { name: 'PC', state: 'disconnected' }, capabilities: { duplex: true, papers: { A4: [1, 1], A5: [1, 1] } } },
  { id: 3, name: 'Duplex no A5', state: 'online', computer: { name: 'PC', state: 'connected' }, capabilities: { duplex: true, papers: { A4: [1, 1] } } },
];

let calls, realFetch, background;
const ctx = { waitUntil: (p) => background.push(p) };
beforeEach(() => {
  calls = []; background = []; realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url, init });
    const path = new URL(url).pathname;
    const reply = (b, s = 200) => new Response(JSON.stringify(b), { status: s });
    if (path === '/printers') return reply(PRINTERS);
    if (path === '/printjobs' && init.method === 'POST') return reply(555, 201);
    if (path === '/printjobs/555') return reply([{ id: 555, state: 'error', printer: { name: 'Brother', computer: { state: 'connected' } } }]);
    if (path === '/printjobs/555/states') return reply([[{ state: 'new', createTimestamp: 't1' }, { state: 'error', message: 'worker exited\nmore', createTimestamp: 't2' }]]);
    return reply({ message: 'nope' }, 404);
  };
});
afterEach(() => { globalThis.fetch = realFetch; });

const get = (path) => handle(new Request('https://x.test' + path), env, ctx);
const post = (path, body, headers = {}) => handle(new Request('https://x.test' + path, { method: 'POST', body, headers }), env, ctx);
const sign = (body, secret = 'whsec') => createHmac('sha256', secret).update(body).digest('base64');

test('the test page needs the right private address', async () => {
  assert.equal((await get('/t/wrong')).status, 404);
  assert.equal((await get('/t/wrong/printers')).status, 404);
  assert.equal((await get('/')).status, 404);
  const ok = await get('/t/tok123');
  assert.equal(ok.status, 200);
  assert.match(await ok.text(), /Print test sheet/);
});

test('only printers that do both sides on A5 are listed', async () => {
  const { printers } = await (await get('/t/tok123/printers')).json();
  assert.deepEqual(printers.map((p) => p.id), [2]);
  assert.equal(printers[0].computerConnected, false);
});

test('printing sends one double-sided A5 job to the chosen printer', async () => {
  const res = await post('/t/tok123/print', JSON.stringify({ printerId: 2 }));
  assert.deepEqual(await res.json(), { jobId: 555 });
  const sent = JSON.parse(calls.find((c) => c.init.method === 'POST').init.body);
  assert.equal(sent.printerId, 2);
  assert.deepEqual(sent.options, { paper: 'A5', duplex: 'long-edge', fit_to_page: false, copies: 1 });
  assert.equal(sent.contentType, 'pdf_base64');
  assert.equal(Buffer.from(sent.content, 'base64').toString(), '%PDF-test');
  assert.equal(calls[0].init.headers.authorization, 'Basic ' + Buffer.from('key:').toString('base64'));
});

test('a printer that cannot print the sheet is refused and nothing is sent', async () => {
  for (const printerId of [1, 3, 999, 'abc', undefined]) {
    const res = await post('/t/tok123/print', JSON.stringify({ printerId }));
    assert.equal(res.status, 400);
  }
  assert.equal(calls.filter((c) => c.init.method === 'POST').length, 0);
});

test('job status is reported in plain words with the failure reason', async () => {
  const s = await (await get('/t/tok123/job/555')).json();
  assert.equal(s.words, 'Failed');
  assert.equal(s.detail, 'worker exited');
  assert.equal(s.finished, true);
});

test('a missing PrintNode key gives a clear message', async () => {
  const res = await handle(new Request('https://x.test/t/tok123/printers'), { ...env, PRINTNODE_API_KEY: undefined }, ctx);
  assert.equal(res.status, 503);
  assert.match((await res.json()).error, /PrintNode key has not been added/);
});

test('the PrintNode key is also read from a secret named printnode', async () => {
  const res = await handle(new Request('https://x.test/t/tok123/printers'), { ...env, PRINTNODE_API_KEY: undefined, printnode: ' key2\n' }, ctx);
  assert.equal(res.status, 200);
  assert.equal(calls[0].init.headers.authorization, 'Basic ' + Buffer.from('key2:').toString('base64'));
});

test('iPacky webhook with a good signature prints to the default printer', async () => {
  const body = JSON.stringify({ id: 1, name: '1110', actionFromLocationId: 9, actionByUserId: 8 });
  const res = await post('/ipacky/first-scan', body, { 'x-webhook-hmac-sha256': sign(body) });
  assert.equal(res.status, 200);
  await Promise.all(background);
  const sent = JSON.parse(calls.find((c) => c.init.method === 'POST').init.body);
  assert.equal(sent.printerId, 2);
  assert.equal(sent.title, 'Recipe sheet for order 1110');
});

test('iPacky webhook with a bad or missing signature prints nothing', async () => {
  const body = JSON.stringify({ name: '1110' });
  assert.equal((await post('/ipacky/first-scan', body, { 'x-webhook-hmac-sha256': sign(body, 'other') })).status, 401);
  assert.equal((await post('/ipacky/first-scan', body)).status, 401);
  assert.equal((await post('/ipacky/first-scan', body + ' ', { 'x-webhook-hmac-sha256': sign(body) })).status, 401);
  await Promise.all(background);
  assert.equal(calls.length, 0);
});

test('iPacky webhook is refused until its secret is set', async () => {
  const body = '{}';
  const res = await handle(new Request('https://x.test/ipacky/first-scan', { method: 'POST', body, headers: { 'x-webhook-hmac-sha256': sign(body) } }), { ...env, IPACKY_WEBHOOK_SECRET: undefined }, ctx);
  assert.equal(res.status, 503);
});

test('signature check matches iPacky\'s documented method', async () => {
  assert.equal(await verifyIpacky('s', 'body', createHmac('sha256', 's').update('body').digest('base64')), true);
  assert.equal(await verifyIpacky('s', 'body', 'AAAA'), false);
});

// --- Recipe cards ------------------------------------------------------------------------------
const RECIPE = {
  title: 'Test Stew', hand: 'A test.', product: 'diced beef',
  stats: [{ label: 'Oven', value: '160°C' }, { label: 'Prep time', value: '20 minutes' }, { label: 'Cook time', value: '3 hours' }, { label: 'Serves', value: '4' }],
  ingredients: ['860g diced beef', '2 onions, sliced'], steps: ['Brown the beef.', 'Cook it slowly.'],
  serveWith: 'Mash and greens.', tip: 'I brown in batches.',
};
let drawn, fitResult;
const cardHandle = createHandler(pdf, {
  assets: () => ({ handwriting: 'AA', headings: 'BB', logo: 'CC' }),
  prompt: 'the prompt',
  toPdf: async (_env, html) => { drawn = html; return { pdf: new TextEncoder().encode('%PDF-card').buffer, sheet: fitResult }; },
});
const cardPost = (path, body) => cardHandle(new Request('https://x.test/t/tok123' + path, { method: 'POST', body: JSON.stringify(body) }), env, ctx);
beforeEach(() => { drawn = null; fitResult = { fonts: [{ name: 'f', loaded: true }], sides: [{ side: 1, title: 'Test Stew', overBy: 0 }] }; });

test('a good recipe is drawn with the template and comes back as a PDF', async () => {
  const res = await cardPost('/card.pdf', RECIPE);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'application/pdf');
  assert.match(drawn, /<h1 class="title">Test Stew<\/h1>/);
  assert.match(drawn, /<li class="ours-line"><span class="ours">860g diced beef<\/span><\/li>/);
  assert.match(drawn, /You’ll need[\s\S]*My recipe[\s\S]*Serve with/);
});

test('a recipe that breaks the card rules is refused in plain words and never drawn', async () => {
  const bad = { ...RECIPE, serveWith: '', product: 'lamb', steps: ['1', '2', '3', '4', '5', '6'], stats: RECIPE.stats.map((s) => (s.label === 'Cook time' ? { label: 'Done when', value: 'x' } : s)) };
  const res = await cardPost('/card.pdf', { recipes: [bad] });
  assert.equal(res.status, 422);
  const body = await res.json();
  assert.equal(drawn, null);
  assert.equal(body.problems.length, 5);
  assert.ok(body.problems.some((p) => p.includes('"Cook time" box')));
  assert.ok(body.problems.some((p) => p.includes('"Done when"')));
  assert.ok(body.problems.some((p) => p.includes('6 steps')));
  assert.ok(body.problems.some((p) => p.includes('"Serve with"')));
  assert.ok(body.problems.some((p) => p.includes('"lamb" is not in the ingredients')));
});

test('a recipe too long for the card is refused and not printed', async () => {
  fitResult.sides[0].overBy = 40;
  const res = await cardPost('/print-card', { recipes: [RECIPE], printerId: 2 });
  assert.equal(res.status, 422);
  assert.match((await res.json()).problems[0], /runs 40px past the bottom border/);
  assert.ok(!calls.some((c) => String(c.url).endsWith('/printjobs')));
});

test('three recipes are refused: a sheet has two sides', async () => {
  const res = await cardPost('/card.pdf', [RECIPE, RECIPE, RECIPE]);
  assert.equal(res.status, 422);
});

test('printing a recipe card sends the drawn PDF to the chosen printer', async () => {
  const res = await cardPost('/print-card', { recipes: RECIPE, printerId: 2 });
  assert.deepEqual(await res.json(), { jobId: 555 });
  const sent = JSON.parse(calls.find((c) => String(c.url).endsWith('/printjobs')).init.body);
  assert.equal(atob(sent.content), '%PDF-card');
  assert.equal(sent.title, 'Recipe card: Test Stew');
  assert.deepEqual(sent.options, { paper: 'A5', duplex: 'long-edge', fit_to_page: false, copies: 1 });
});

test('recipe text cannot inject markup into the card', async () => {
  await cardPost('/card.pdf', { ...RECIPE, tip: 'I <script>alert(1)</script>' });
  assert.ok(!drawn.includes('<script>alert(1)'));
});

test('the prompt is served on the private address only', async () => {
  assert.equal(await (await cardHandle(new Request('https://x.test/t/tok123/prompt'), env, ctx)).text(), 'the prompt');
  assert.equal((await cardHandle(new Request('https://x.test/t/wrong/prompt'), env, ctx)).status, 404);
});
