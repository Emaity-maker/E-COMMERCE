import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../content/ShopContext';
import { labels } from '../lib/catalog';
import { money } from '../lib/shop';
import { Icon, Quantity, Summary, EmptyBag } from '../components/UI';

export default function Cart() {
  const { lines, count, changeQuantity, removeItem } = useShop();
  return <div className="shell section"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Your bag</span></div><div className="page-heading"><p className="eyebrow">YOUR EVERYDAY FINDS</p><h1>Your bag<span className="heading-count">{count}</span></h1></div>{!lines.length ? <EmptyBag/> : <div className="cart-layout"><div><div className="cart-list">{lines.map(({ id, size, quantity, product }) => <article className="cart-line" key={`${id}:${size}`}><Link to={`/product/${id}`}><img src={product.image} alt={product.name} width="350" height="418"/></Link><div className="cart-line-info"><p className="eyebrow">{labels[product.category]}</p><h2><Link to={`/product/${id}`}>{product.name}</Link></h2><p className="muted">Size {size} · {money(product.new_price)} each</p><Quantity value={quantity} onChange={(value) => changeQuantity(id, size, value)} label={`Quantity for ${product.name}, size ${size}`}/></div><div className="line-total"><strong>{money(product.new_price * quantity)}</strong><button className="remove-button" aria-label={`Remove ${product.name}, size ${size}`} onClick={() => removeItem(id, size)}>Remove</button></div></article>)}</div><Link className="text-link continue-link" to="/shop">Continue exploring <Icon name="arrow"/></Link></div><Summary/></div>}</div>;
}
