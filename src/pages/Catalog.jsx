import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useShop } from '../content/ShopContext';
import { labels, descriptions } from '../lib/catalog';
import { filterProducts } from '../lib/shop';
import { Icon, ProductCard } from '../components/UI';

export default function Catalog({ category = 'all' }) {
  const { products } = useShop();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const sort = params.get('sort') || 'featured';
  const maxPrice = params.get('price') || '';
  const filtered = filterProducts(products, { category, query, sort, maxPrice });
  const [visibleCount, setVisibleCount] = useState(12);
  useEffect(() => setVisibleCount(12), [category, query, sort, maxPrice]);
  function updateParam(key, value) { const next = new URLSearchParams(params); if (value) next.set(key, value); else next.delete(key); setParams(next, { replace: true }); }
  return <div className="shell catalog section"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{labels[category]}</span></div><div className="catalog-intro"><p className="eyebrow">YOUR NEXT EVERYDAY FAVOURITE</p><h1>{query ? `Results for “${query}”` : category === 'all' ? 'Good pieces. Great possibilities.' : `The ${labels[category].toLowerCase()} collection.`}</h1><p>{descriptions[category] || 'Explore the full collection. Easy favourites for you and the whole family.'}</p></div>
    <div className="catalog-toolbar"><nav className="category-tabs" aria-label="Collection filters">{Object.keys(labels).map((key) => <Link key={key} aria-current={key === category ? 'page' : undefined} className={key === category ? 'selected' : ''} to={`${key === 'all' ? '/shop' : `/${key}`}${params.toString() ? `?${params}` : ''}`}>{labels[key]}</Link>)}</nav><div className="sort-controls"><label>Price<select value={maxPrice} onChange={(event) => updateParam('price', event.target.value)}><option value="">Any price</option><option value="60">Up to $60</option><option value="85">Up to $85</option><option value="100">Up to $100</option></select></label><label>Sort by<select value={sort} onChange={(event) => updateParam('sort', event.target.value)}><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A–Z</option></select></label></div></div>
    <p className="result-count" role="status">{filtered.length ? `Showing ${Math.min(visibleCount, filtered.length)} of ${filtered.length} pieces` : 'No pieces found'}{query && <button className="clear-filter" onClick={() => updateParam('q', '')}>Clear search <Icon name="close" width="14" height="14"/></button>}</p>
    {filtered.length ? <><div className="product-grid">{filtered.slice(0, visibleCount).map((product) => <ProductCard key={product.id} product={product}/>)}</div>{visibleCount < filtered.length && <div className="load-more"><button className="button button-outline" onClick={() => setVisibleCount((count) => count + 12)}>Show more pieces <span>+</span></button></div>}</> : <div className="empty-state"><Icon name="search" width="40" height="40"/><h2>A fresh search?</h2><p>Try a different name, category, or price range.</p><button className="button" onClick={() => setParams({})}>Reset filters</button></div>}
  </div>;
}
