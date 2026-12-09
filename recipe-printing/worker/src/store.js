// The recipe store: recipes, who has been sent what, and the log of every recipe written.
// `db` is the worker's D1 database. Every function here returns plain objects.

export const STATUSES = ['Draft', 'Approved', 'Binned'];

const now = () => new Date().toISOString();
const fromRow = (r) => r && {
  id: r.id, productId: r.product_id, productTitle: r.product_title, title: r.title,
  card: JSON.parse(r.card), status: r.status, writtenBy: r.written_by, sources: JSON.parse(r.sources),
  costUsd: r.cost_usd, createdAt: r.created_at, approvedBy: r.approved_by, approvedAt: r.approved_at,
  binnedBy: r.binned_by, binnedAt: r.binned_at, cardPdfKey: r.card_pdf_key,
};

export async function addRecipe(db, { id = crypto.randomUUID(), productId, productTitle, card, status = 'Draft', writtenBy, sources = [], costUsd = 0, createdAt = now() }) {
  if (!STATUSES.includes(status)) throw new Error(`Unknown status ${status}`);
  await db.prepare(`INSERT INTO recipes (id, product_id, product_title, title, card, status, written_by, sources, cost_usd, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(id, productId, productTitle, card.title, JSON.stringify(card), status, writtenBy, JSON.stringify(sources), costUsd, createdAt).run();
  return id;
}

export async function getRecipe(db, id) {
  return fromRow(await db.prepare('SELECT * FROM recipes WHERE id = ?').bind(id).first());
}

export async function listRecipes(db, { status, productId } = {}) {
  const where = [], args = [];
  if (status) { where.push('status = ?'); args.push(status); }
  if (productId) { where.push('product_id = ?'); args.push(productId); }
  const sql = `SELECT * FROM recipes ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC`;
  const { results } = await db.prepare(sql).bind(...args).all();
  return results.map(fromRow);
}

// Only a Draft can be approved or binned, so a decision is never made twice.
async function decide(db, id, to, person, extra = {}) {
  const col = to === 'Approved' ? 'approved' : 'binned';
  const res = await db.prepare(`UPDATE recipes SET status = ?, ${col}_by = ?, ${col}_at = ?, card_pdf_key = COALESCE(?, card_pdf_key)
    WHERE id = ? AND status = 'Draft'`).bind(to, person, now(), extra.cardPdfKey ?? null, id).run();
  if (!res.meta.changes) throw new Error('Only a recipe waiting for approval can be approved or binned.');
}
export const approveRecipe = (db, id, person, cardPdfKey) => decide(db, id, 'Approved', person, { cardPdfKey });
export const binRecipe = (db, id, person) => decide(db, id, 'Binned', person);

// How many drafts are waiting for a cut. Automatic writing needs this to be 0.
export async function waitingDrafts(db, productId) {
  const r = await db.prepare(`SELECT COUNT(*) AS n FROM recipes WHERE product_id = ? AND status = 'Draft'`).bind(productId).first();
  return r.n;
}

export async function recordSent(db, { customerId, recipeId, orderId, orderName, printedAt = now() }) {
  await db.prepare(`INSERT OR IGNORE INTO sent (customer_id, recipe_id, order_id, order_name, printed_at) VALUES (?, ?, ?, ?, ?)`)
    .bind(customerId, recipeId, orderId, orderName ?? null, printedAt).run();
}

// Every recipe this customer has been sent, with the last time each was printed for them.
export async function sentTo(db, customerId) {
  const { results } = await db.prepare(`SELECT s.recipe_id, r.product_id, MAX(s.printed_at) AS last_printed
    FROM sent s JOIN recipes r ON r.id = s.recipe_id WHERE s.customer_id = ? GROUP BY s.recipe_id`).bind(customerId).all();
  return results.map((r) => ({ recipeId: r.recipe_id, productId: r.product_id, lastPrinted: r.last_printed }));
}

export async function logWriting(db, { productId, reason, orderId, customerId, requestedBy, model, costUsd = 0, result, recipeId, at = now() }) {
  await db.prepare(`INSERT INTO writing_log (at, product_id, reason, order_id, customer_id, requested_by, model, cost_usd, result, recipe_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(at, productId, reason, orderId ?? null, customerId ?? null, requestedBy ?? null, model, costUsd, result, recipeId ?? null).run();
}

// What recipe writing has cost so far this calendar month (UTC), and how many drafts were written today.
export async function spendSoFar(db, at = new Date()) {
  const month = at.toISOString().slice(0, 7), day = at.toISOString().slice(0, 10);
  const m = await db.prepare(`SELECT COALESCE(SUM(cost_usd), 0) AS usd FROM writing_log WHERE substr(at, 1, 7) = ?`).bind(month).first();
  const d = await db.prepare(`SELECT COUNT(*) AS n FROM writing_log WHERE substr(at, 1, 10) = ? AND result = 'draft saved'`).bind(day).first();
  return { monthUsd: m.usd, draftsToday: d.n };
}
