// Run with: node --test test/store.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeDb } from './d1-standin.mjs';
import { addRecipe, getRecipe, listRecipes, approveRecipe, binRecipe, waitingDrafts, recordSent, sentTo, logWriting, spendSoFar } from '../src/store.js';

const STEW = 'gid://shopify/Product/15529566666884';
const card = (title) => ({ title, hand: 'x', product: 'diced beef', stats: [], ingredients: ['860g diced beef'], steps: ['a'], serveWith: 'b', tip: 'c' });

test('a recipe is saved as a draft and read back whole', async () => {
  const db = makeDb();
  const id = await addRecipe(db, { productId: STEW, productTitle: 'Diced Beef', card: card('Beef and Ale Stew'), writtenBy: 'claude-sonnet-5-5', sources: ['https://example.org/stew'], costUsd: 0.11 });
  const r = await getRecipe(db, id);
  assert.equal(r.status, 'Draft');
  assert.equal(r.title, 'Beef and Ale Stew');
  assert.deepEqual(r.card, card('Beef and Ale Stew'));
  assert.deepEqual(r.sources, ['https://example.org/stew']);
  assert.equal(r.costUsd, 0.11);
});

test('approving records who and when; a decided recipe cannot be decided again', async () => {
  const db = makeDb();
  const id = await addRecipe(db, { productId: STEW, productTitle: 'Diced Beef', card: card('Stew'), writtenBy: 'test' });
  await approveRecipe(db, id, 'Ben', 'cards/abc.pdf');
  const r = await getRecipe(db, id);
  assert.equal(r.status, 'Approved');
  assert.equal(r.approvedBy, 'Ben');
  assert.equal(r.cardPdfKey, 'cards/abc.pdf');
  await assert.rejects(binRecipe(db, id, 'Ben'), /Only a recipe waiting for approval/);
  await assert.rejects(approveRecipe(db, id, 'Ben'), /Only a recipe waiting for approval/);
});

test('waiting drafts are counted per cut, so automatic writing can wait for approval', async () => {
  const db = makeDb();
  const a = await addRecipe(db, { productId: STEW, productTitle: 'Diced Beef', card: card('A'), writtenBy: 't' });
  await addRecipe(db, { productId: 'other', productTitle: 'Other', card: card('B'), writtenBy: 't' });
  assert.equal(await waitingDrafts(db, STEW), 1);
  await binRecipe(db, a, 'Ben');
  assert.equal(await waitingDrafts(db, STEW), 0);
});

test('lists filter by status and cut', async () => {
  const db = makeDb();
  await addRecipe(db, { productId: STEW, productTitle: 'Diced Beef', card: card('A'), writtenBy: 't', status: 'Approved' });
  await addRecipe(db, { productId: STEW, productTitle: 'Diced Beef', card: card('B'), writtenBy: 't' });
  await addRecipe(db, { productId: 'other', productTitle: 'Other', card: card('C'), writtenBy: 't', status: 'Approved' });
  assert.deepEqual((await listRecipes(db, { status: 'Approved', productId: STEW })).map((r) => r.title), ['A']);
  assert.equal((await listRecipes(db)).length, 3);
});

test('sent history keeps the last time each recipe went to a customer, and ignores a repeated record', async () => {
  const db = makeDb();
  const id = await addRecipe(db, { productId: STEW, productTitle: 'Diced Beef', card: card('A'), writtenBy: 't', status: 'Approved' });
  await recordSent(db, { customerId: 'c1', recipeId: id, orderId: 'o1', orderName: '#BB01105', printedAt: '2026-12-01T10:00:00Z' });
  await recordSent(db, { customerId: 'c1', recipeId: id, orderId: 'o1', orderName: '#BB01105', printedAt: '2026-12-01T10:05:00Z' });
  await recordSent(db, { customerId: 'c1', recipeId: id, orderId: 'o2', orderName: '#BB01200', printedAt: '2026-12-08T10:00:00Z' });
  assert.deepEqual(await sentTo(db, 'c1'), [{ recipeId: id, productId: STEW, lastPrinted: '2026-12-08T10:00:00Z' }]);
  assert.deepEqual(await sentTo(db, 'c2'), []);
});

test('a sent record must point at a real recipe', async () => {
  const db = makeDb();
  await assert.rejects(recordSent(db, { customerId: 'c1', recipeId: 'nope', orderId: 'o1' }));
});

test('spend is added up for the month, and drafts counted for the day', async () => {
  const db = makeDb();
  await logWriting(db, { productId: STEW, reason: 'asked by a person', requestedBy: 'Ben', model: 'm', costUsd: 0.10, result: 'draft saved', at: '2026-12-09T08:00:00Z' });
  await logWriting(db, { productId: STEW, reason: 'repeat printed', orderId: 'o1', customerId: 'c1', model: 'm', costUsd: 0.05, result: 'did not fit after 3 tries', at: '2026-12-09T09:00:00Z' });
  await logWriting(db, { productId: STEW, reason: 'asked by a person', model: 'm', costUsd: 1.00, result: 'draft saved', at: '2026-11-30T23:59:00Z' });
  const s = await spendSoFar(db, new Date('2026-12-09T12:00:00Z'));
  assert.equal(Math.round(s.monthUsd * 100), 15);
  assert.equal(s.draftsToday, 1);
});
