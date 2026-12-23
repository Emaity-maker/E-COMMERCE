import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../content/ShopContext';
import { money, ORDER_KEY } from '../lib/shop';
import { Icon, Summary, EmptyBag } from '../components/UI';

export default function Checkout() {
  const { lines, totals, clearCart } = useShop();
  const navigate = useNavigate();
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  if (!lines.length) return <div className="shell section"><h1>Demo checkout</h1><EmptyBag/></div>;
  function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true; setBusy(true);
    const order = { id: `DEMO-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString(), items: lines.map(({ product, quantity, size }) => ({ name: product.name, price: product.new_price, quantity, size })), ...totals };
    // Only the sample order is retained. Never persist contact or address fields.
    try { sessionStorage.setItem(ORDER_KEY, JSON.stringify(order)); } catch { /* Router state still supports confirmation if browser storage is unavailable. */ }
    clearCart();
    navigate('/order-confirmation', { state: { order }, replace: true });
  }
  return <div className="shell section"><div className="breadcrumbs"><Link to="/cart">Your bag</Link><span>/</span><span>Demo checkout</span></div><div className="page-heading"><p className="eyebrow">ONE LAST LITTLE STEP</p><h1>Make it yours.</h1><p>This is a practice checkout. Use sample details; no payment or real order is taken.</p></div><div className="cart-layout"><form className="checkout-form" onSubmit={submit}><section><h2>01. Contact details</h2><div className="form-grid"><label>Full name<input name="fullName" autoComplete="name" placeholder="Alex Shopper" required maxLength={100} pattern=".*\S.*"/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="alex@example.com" required maxLength={150}/></label></div></section><section><h2>02. Demo delivery address</h2><label>Street address<input name="address" autoComplete="street-address" placeholder="12 Sample Street" required maxLength={200} pattern=".*\S.*"/></label><div className="form-grid"><label>City<input name="city" autoComplete="address-level2" placeholder="Lagos" required maxLength={100} pattern=".*\S.*"/></label><label>State / region<input name="region" autoComplete="address-level1" placeholder="Lagos State" required maxLength={100} pattern=".*\S.*"/></label><label>Postal code (optional)<input name="postal" autoComplete="postal-code" maxLength={20}/></label><label>Country<input name="country" autoComplete="country-name" placeholder="Nigeria" required maxLength={100} pattern=".*\S.*"/></label></div></section><section><h2>03. Payment</h2><div className="payment-demo"><Icon name="check"/><div><strong>Demo payment</strong><p>No card details. No charge. Just a chance to try the flow.</p></div></div></section><label className="checkbox-label"><input type="checkbox" required/>I understand this creates a demo order only.</label><button className="button full-width" disabled={busy} type="submit">{busy ? 'Creating demo order…' : `Place demo order · ${money(totals.total)}`}<Icon name="arrow"/></button><p className="muted">Sample contact and address details are not saved or submitted to a server.</p></form><Summary checkout/></div></div>;
}
