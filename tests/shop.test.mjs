import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Load this dependency-free module as ESM without changing CRA's package type.
const source = await readFile(new URL('../src/lib/shop.js', import.meta.url), 'utf8');
const { sanitizeCart, calculateTotals, filterProducts, readCart, money } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
const products = [
  { id: 1, name: 'Everyday blouse', category: 'women', new_price: 50 },
  { id: 2, name: 'Weekend jacket', category: 'men', new_price: 85 },
  { id: 3, name: 'Everyday jacket', category: 'kids', new_price: 60 },
];

test('cart rejects unknown products, invalid sizes and malformed quantities', () => {
  assert.deepEqual(sanitizeCart([null, {}, { id: 99, size: 'M', quantity: 1 }, { id: 1, size: 'bad', quantity: 1 }, { id: 1, size: 'M', quantity: -1 }, { id: 1, size: 'M', quantity: 1.5 }, { id: 1, size: 'M', quantity: '2' }], products), []);
  assert.deepEqual(sanitizeCart({ bad: true }, products), []);
});
test('duplicate cart lines merge, sizes remain distinct, quantity is capped', () => {
  assert.deepEqual(sanitizeCart([{ id: 1, size: 'M', quantity: 90 }, { id: 1, size: 'M', quantity: 20 }, { id: 1, size: 'S', quantity: 2 }], products), [{ id: 1, size: 'M', quantity: 99 }, { id: 1, size: 'S', quantity: 2 }]);
});
test('empty bag has zero totals and no shipping charge', () => {
  assert.deepEqual(calculateTotals([]), { subtotal: 0, shipping: 0, total: 0 });
});
test('shipping threshold is based on subtotal, including quantity', () => {
  assert.deepEqual(calculateTotals([{ product: products[0], quantity: 2 }]), { subtotal: 100, shipping: 8, total: 108 });
  assert.deepEqual(calculateTotals([{ product: products[0], quantity: 3 }]), { subtotal: 150, shipping: 0, total: 150 });
});
test('money calculations avoid floating-point rounding errors', () => {
  assert.deepEqual(calculateTotals([{ product: { new_price: .1 }, quantity: 3 }, { product: { new_price: .2 }, quantity: 1 }]), { subtotal: .5, shipping: 8, total: 8.5 });
  assert.equal(money(8.5), '$8.50');
});
test('search matches words and category without case sensitivity', () => {
  assert.deepEqual(filterProducts(products, { query: '  EVERYDAY  blouse women ' }).map((p) => p.id), [1]);
  assert.equal(filterProducts(products, { query: 'no matches' }).length, 0);
});
test('category, price and search filters combine', () => {
  assert.deepEqual(filterProducts(products, { category: 'kids', query: 'jacket', maxPrice: '60' }).map((p) => p.id), [3]);
  assert.deepEqual(filterProducts(products, { category: 'men', maxPrice: '60' }), []);
});
test('sorting respects ascending and descending prices without mutating source', () => {
  assert.deepEqual(filterProducts(products, { sort: 'price-asc' }).map((p) => p.id), [1, 3, 2]);
  assert.deepEqual(filterProducts(products, { sort: 'price-desc' }).map((p) => p.id), [2, 3, 1]);
  assert.deepEqual(products.map((p) => p.id), [1, 2, 3]);
});
test('alphabetical sorting works', () => {
  assert.deepEqual(filterProducts(products, { sort: 'name' }).map((p) => p.id), [1, 3, 2]);
});
test('unavailable or corrupt browser storage starts an empty cart', () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  try {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem() { return '{broken'; } } });
    assert.deepEqual(readCart(products), []);
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('Storage blocked'); } });
    assert.deepEqual(readCart(products), []);
  } finally { if (original) Object.defineProperty(globalThis, 'localStorage', original); else delete globalThis.localStorage; }
});
test('valid saved bag is restored and sanitized', () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  try {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem() { return JSON.stringify([{ id: 1, size: 'M', quantity: 2 }, { id: 88, size: 'M', quantity: 5 }]); } } });
    assert.deepEqual(readCart(products), [{ id: 1, size: 'M', quantity: 2 }]);
  } finally { if (original) Object.defineProperty(globalThis, 'localStorage', original); else delete globalThis.localStorage; }
});
