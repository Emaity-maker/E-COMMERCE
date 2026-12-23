export const CART_KEY = 'shopper.cart.v1';
export const ORDER_KEY = 'shopper.last-order.v1';
export const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
export const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
export const cartKey = (id, size) => `${id}:${size}`;

export function sanitizeCart(value, products) {
  if (!Array.isArray(value)) return [];
  const merged = new Map();
  value.forEach((line) => {
    if (!line || !products.some((p) => p.id === line.id) || !SIZES.includes(line.size) || !Number.isInteger(line.quantity) || line.quantity < 1) return;
    const key = cartKey(line.id, line.size);
    merged.set(key, { id: line.id, size: line.size, quantity: Math.min(99, (merged.get(key)?.quantity || 0) + line.quantity) });
  });
  return [...merged.values()];
}

export function readCart(products) {
  try { return sanitizeCart(JSON.parse(localStorage.getItem(CART_KEY)), products); }
  catch { return []; }
}

export function calculateTotals(lines) {
  const subtotalCents = lines.reduce((sum, line) => sum + Math.round(line.product.new_price * 100) * line.quantity, 0);
  const shippingCents = subtotalCents === 0 || subtotalCents >= 15000 ? 0 : 800;
  return { subtotal: subtotalCents / 100, shipping: shippingCents / 100, total: (subtotalCents + shippingCents) / 100 };
}

export function filterProducts(products, { category = 'all', query = '', sort = 'featured', maxPrice = '' } = {}) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = products.filter((p) => (category === 'all' || p.category === category)
    && words.every((word) => `${p.name} ${p.category}`.toLowerCase().includes(word))
    && (maxPrice === '' || p.new_price <= Number(maxPrice)));
  if (sort === 'price-asc') filtered.sort((a, b) => a.new_price - b.new_price);
  if (sort === 'price-desc') filtered.sort((a, b) => b.new_price - a.new_price);
  if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
  return filtered;
}
