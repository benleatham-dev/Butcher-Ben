// A stand-in for Cloudflare's D1 database, built on Node's own SQLite, so the store can be tested
// on the real schema without touching the live database.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

export function makeDb() {
  const sql = new DatabaseSync(':memory:');
  sql.exec('PRAGMA foreign_keys = ON');
  sql.exec(readFileSync(new URL('../migrations/0001_recipe_store.sql', import.meta.url), 'utf8'));
  const statement = (text, args = []) => ({
    bind: (...a) => statement(text, a),
    first: async () => sql.prepare(text).get(...args) ?? null,
    all: async () => ({ results: sql.prepare(text).all(...args) }),
    run: async () => { const r = sql.prepare(text).run(...args); return { meta: { changes: Number(r.changes) } }; },
  });
  return { prepare: (text) => statement(text) };
}
