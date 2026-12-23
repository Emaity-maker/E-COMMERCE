import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useShop } from '../content/ShopContext';
import { labels, descriptions } from '../lib/catalog';
import { money, SIZES } from '../lib/shop';
import { Icon, ProductCard, Quantity } from '../components/UI';
import NotFound from './NotFound';

export default function ProductDetails() {
  const { productId } = useParams();
  const { products, addToCart } = useShop();
  const product = products.find((p) => String(p.id) === productId);
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  useEffect(() => { setSize(''); setQuantity(1); setError(''); }, [productId]);
  if (!product) return <NotFound product/>;
  function submit(event) { event.preventDefault(); if (!size) { setError('Please choose a size before adding this piece to your bag.'); return; } addToCart(product.id, size, quantity); setError(''); }
  return <div className="shell section"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to={`/${product.category}`}>{labels[product.category]}</Link><span>/</span><span>Product details</span></div><div className="product-detail"><div className="detail-image"><img src={product.image} alt={product.name} width="350" height="418"/></div><div className="detail-info"><p className="eyebrow">{labels[product.category]} / THE EVERYDAY EDIT</p><h1>{product.name}</h1><p className="prices detail-price"><strong>{money(product.new_price)}</strong><del>{money(product.old_price)}</del><span className="saving">Save {money(product.old_price - product.new_price)}</span></p><p className="detail-description">{descriptions[product.category]}</p><form onSubmit={submit}><fieldset aria-describedby={error ? 'size-error' : undefined}><legend>Choose your size <span>{size || 'Select one'}</span></legend><div className="size-options">{SIZES.map((option) => <label key={option} className={size === option ? 'size-option checked' : 'size-option'}><input type="radio" name="size" value={option} checked={size === option} onChange={() => { setSize(option); setError(''); }}/><span>{option}</span></label>)}</div></fieldset>{error && <p className="field-error" id="size-error" role="alert">{error}</p>}<div className="add-row"><Quantity value={quantity} onChange={setQuantity} label="Quantity"/><button className="button" type="submit">Add to bag <Icon name="bag"/></button></div></form><Link className="text-link view-bag" to="/cart">View your bag <Icon name="arrow"/></Link><div className="product-notes"><p><Icon name="truck"/> Free demo shipping on orders $150+</p><p><Icon name="check"/> Demo checkout. No payment required.</p></div><details><summary>About this piece</summary><p>This catalogue uses sample product data and the original project’s images. Prices and availability are for demonstration. Sizes are recorded separately in your bag.</p></details><details><summary>Delivery & returns</summary><p>Demo shipping is $8, or free when your subtotal reaches $150. This portfolio project does not ship goods, process payments, or accept returns.</p></details></div></div><section className="section related-section"><div className="section-heading"><div><p className="eyebrow">A FEW MORE FAVOURITES</p><h2>In good company<span>.</span></h2></div><Link className="text-link" to={`/${product.category}`}>View collection <Icon name="arrow"/></Link></div><div className="product-grid">{products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4).map((p) => <ProductCard key={p.id} product={p}/>)}</div></section></div>;
}
