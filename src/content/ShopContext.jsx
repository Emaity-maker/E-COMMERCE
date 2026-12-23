import React, { createContext, useContext, useEffect, useState } from 'react';
import products from '../component/Assets/all_product';
import { CART_KEY, SIZES, calculateTotals, readCart } from '../lib/shop';

export const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);

export default function ShopContextProvider({ children }) {
  const [cart, setCart] = useState(() => readCart(products));
  const [notice, setNotice] = useState('');
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); setStorageError(false); }
    catch { setStorageError(true); }
  }, [cart]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3500);
    return () => clearTimeout(timer);
  }, [notice]);
  const addToCart = (id, size, quantity = 1) => {
    if (!products.some((p) => p.id === id) || !SIZES.includes(size) || !Number.isInteger(quantity) || quantity < 1) return;
    setCart((previous) => {
      const found = previous.some((line) => line.id === id && line.size === size);
      return found ? previous.map((line) => line.id === id && line.size === size ? { ...line, quantity: Math.min(99, line.quantity + quantity) } : line)
        : [...previous, { id, size, quantity: Math.min(99, quantity) }];
    });
    setNotice(`Added to your bag · Size ${size}`);
  };
  const changeQuantity = (id, size, quantity) => {
    if (!Number.isInteger(quantity)) return;
    setCart((previous) => previous.map((line) => line.id === id && line.size === size ? { ...line, quantity: Math.min(99, Math.max(1, quantity)) } : line));
  };
  const removeItem = (id, size) => setCart((previous) => previous.filter((line) => !(line.id === id && line.size === size)));
  const lines = cart.map((line) => ({ ...line, product: products.find((p) => p.id === line.id) }));
  const value = { products, lines, addToCart, changeQuantity, removeItem, clearCart: () => setCart([]), count: cart.reduce((sum, line) => sum + line.quantity, 0), totals: calculateTotals(lines) };
  return <ShopContext.Provider value={value}>
    {children}
    <div role="status" aria-live="polite" className={notice ? 'toast visible' : 'toast'}>{notice}</div>
    {storageError && <div role="alert" className="storage-warning">Your browser cannot save your bag. Keep this tab open while shopping.</div>}
  </ShopContext.Provider>;
}
