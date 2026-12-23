import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../content/ShopContext';
import { labels } from '../lib/catalog';
import { Icon, ProductCard } from '../components/UI';
import heroImage from '../component/Assets/hero_image.png';

export default function Home() {
  const { products } = useShop();
  const featured = [products[0], products[13], products[3], products[25]];
  return <>
    <section className="hero"><div className="shell hero-inner"><div className="hero-copy"><p className="eyebrow"><span className="tiny-line"/> THE EVERYDAY COLLECTION</p><h1>Less ordinary.<br/>More <em>you.</em></h1><p>Fresh layers, easy favourites, and a little something different. Find pieces that feel like you.</p><Link className="button" to="/shop">Explore the collection <Icon name="arrow"/></Link><div className="hero-caption"><span>01 /</span> A fresh take on everyday dressing</div></div><div className="hero-visual"><div className="hero-circle"/><span className="vertical-caption">YOUR EVERYDAY, REIMAGINED</span><img src={heroImage} alt="Model wearing a pink outfit from the everyday collection" fetchPriority="high"/><div className="hero-sticker">GOOD<br/>THINGS<br/><em>ahead.</em></div></div></div></section>
    <div className="benefits shell"><div><Icon name="truck"/><span><strong>A little extra, on us</strong><small>Free demo shipping over $150</small></span></div><div><Icon name="bag"/><span><strong>Find your everyday</strong><small>Explore 36 pieces across 3 collections</small></span></div><div><Icon name="check"/><span><strong>Try the whole journey</strong><small>Demo checkout · no payment needed</small></span></div></div>
    <section className="section shell"><div className="section-heading"><div><p className="eyebrow">FIND YOUR NEXT FAVOURITE</p><h2>The everyday edit<span>.</span></h2></div><Link className="text-link" to="/shop">View all pieces <Icon name="arrow"/></Link></div><div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product}/>)}</div></section>
    <section className="category-section shell"><div className="section-heading"><div><p className="eyebrow">ROOM FOR EVERYONE</p><h2>Find your collection<span>.</span></h2></div></div><div className="category-grid">{[{ category: 'women', id: 5, sub: 'Your everyday, elevated.' }, { category: 'men', id: 14, sub: 'Layers with a little character.' }, { category: 'kids', id: 27, sub: 'For their next big adventure.' }].map(({ category, id, sub }) => <Link className={`category-tile ${category}`} key={category} to={`/${category}`}><div><p className="eyebrow">THE {category.toUpperCase()} EDIT</p><h3>{labels[category]}</h3><p>{sub}</p><span className="round-arrow"><Icon name="arrow"/></span></div><img src={products.find((p) => p.id === id).image} alt="" loading="lazy" width="350" height="418"/></Link>)}</div></section>
    <section className="editorial shell"><p className="eyebrow">A SMALL WARDROBE REFRESH GOES A LONG WAY</p><h2>Wear what makes<br/>you feel <em>like you.</em></h2><Link className="button button-light" to="/shop">Find your new favourite <Icon name="arrow"/></Link><span className="editorial-mark" aria-hidden="true">s.</span></section>
  </>;
}
