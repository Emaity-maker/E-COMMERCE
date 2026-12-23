import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { money, ORDER_KEY } from '../lib/shop';
import { Icon } from '../components/UI';

function readLastOrder() {
  try {
    const value = JSON.parse(sessionStorage.getItem(ORDER_KEY));
    return value && typeof value.id === 'string' && Array.isArray(value.items) && value.items.every((item) => typeof item.name === 'string' && typeof item.size === 'string' && Number.isFinite(item.price) && Number.isInteger(item.quantity) && item.quantity > 0) && ['subtotal', 'shipping', 'total'].every((key) => Number.isFinite(value[key])) ? value : null;
  } catch { return null; }
}

export default function Confirmation() {
  const location = useLocation();
  const [order] = useState(() => location.state?.order || readLastOrder());
  if (!order) return <div className="shell section"><div className="empty-state"><h1>No demo order yet.</h1><p>Explore the collection and try the demo checkout first.</p><Link className="button" to="/shop">Explore the collection</Link></div></div>;
  return <div className="shell section confirmation"><div className="confirmation-check"><Icon name="check" width="34" height="34"/></div><p className="eyebrow">A LITTLE SOMETHING TO LOOK FORWARD TO</p><h1>That’s a wrap<span>.</span></h1><p>Your demo order is complete. No payment was taken and nothing will be shipped.</p><div className="confirmation-order"><div className="section-heading"><h2>Demo order</h2><span>{order.id}</span></div>{order.items.map((item, index) => <div className="confirmation-line" key={index}><div><strong>{item.name}</strong><p className="muted">Size {item.size} · Qty {item.quantity}</p></div><span>{money(item.price * item.quantity)}</span></div>)}<div className="confirmation-line"><span>Subtotal</span><span>{money(order.subtotal)}</span></div><div className="confirmation-line"><span>Demo shipping</span><span>{order.shipping ? money(order.shipping) : 'Free'}</span></div><div className="summary-total"><span>Demo total</span><strong>{money(order.total)}</strong></div></div><Link className="button" to="/shop">Keep exploring <Icon name="arrow"/></Link></div>;
}
