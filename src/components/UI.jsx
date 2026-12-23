import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../content/ShopContext';
import { labels } from '../lib/catalog';
import { money } from '../lib/shop';

export function Icon({ name, ...props }) {
  const paths = {
    bag: <><path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
    arrow: <><path d="M4 12h16m-6-6 6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
    truck: <><path d="M3 6h11v11H3zM14 10h4l3 4v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1"/></>,
  };
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths.arrow}</svg>;
}

export function ProductCard({ product }) {
  const discount = Math.round((1 - product.new_price / product.old_price) * 100);
  return <article className="product-card"><Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.name}, ${money(product.new_price)}`}><img src={product.image} alt={product.name} loading="lazy" width="350" height="418"/><span className="product-badge">−{discount}%</span><span className="product-view">Discover piece <Icon name="arrow"/></span></Link><div className="product-meta"><span>{labels[product.category]}</span><span>Everyday edit</span></div><h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3><p className="prices"><strong>{money(product.new_price)}</strong><del>{money(product.old_price)}</del></p></article>;
}

export function Quantity({ value, onChange, label }) {
  return <div className="quantity" role="group" aria-label={label}><button type="button" disabled={value <= 1} aria-label={`Decrease ${label.toLowerCase()}`} onClick={() => onChange(value - 1)}>−</button><span aria-live="polite">{value}</span><button type="button" disabled={value >= 99} aria-label={`Increase ${label.toLowerCase()}`} onClick={() => onChange(value + 1)}>+</button></div>;
}

export function Summary({ checkout = false }) {
  const { totals, count } = useShop();
  return <aside className="order-summary"><p className="eyebrow">THE GOOD STUFF</p><h2>Order summary</h2><dl><div><dt>Subtotal ({count} {count === 1 ? 'item' : 'items'})</dt><dd>{money(totals.subtotal)}</dd></div><div><dt>Demo shipping</dt><dd>{totals.shipping ? money(totals.shipping) : 'Free'}</dd></div></dl>{totals.shipping > 0 && <p className="shipping-note">Add {money(150 - totals.subtotal)} more for free demo shipping.</p>}<div className="summary-total"><span>Total</span><strong>{money(totals.total)}</strong></div><p className="muted summary-currency">USD · Demo total; no real charge</p>{!checkout && <Link className="button" to="/checkout">Continue to checkout <Icon name="arrow"/></Link>}<p className="demo-note"><Icon name="check"/> Portfolio demo. No payments are processed.</p></aside>;
}

export function EmptyBag() { return <div className="empty-state"><Icon name="bag" width="48" height="48"/><h2>Your next favourite is out there.</h2><p>Your bag is empty. Let’s find something that feels like you.</p><Link className="button" to="/shop">Explore the collection <Icon name="arrow"/></Link></div>; }
