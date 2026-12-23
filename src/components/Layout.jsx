import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useShop } from '../content/ShopContext';
import { labels } from '../lib/catalog';
import { Icon } from './UI';

export function RouteEffects() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    const names = { '/': 'Everyday, considered', '/shop': 'Shop all', '/women': 'Women', '/men': 'Men', '/kids': 'Kids', '/cart': 'Your bag', '/checkout': 'Demo checkout', '/order-confirmation': 'Demo order confirmation', '/login': 'About accounts' };
    document.title = `${names[pathname] || (pathname.startsWith('/product/') ? 'Product details' : 'Page not found')} | SHOPPER`;
    window.scrollTo(0, 0);
    if (previous.current !== pathname) document.querySelector('main')?.focus();
    previous.current = pathname;
  }, [pathname]);
  return null;
}

export function Header() {
  const { count } = useShop();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [search, setSearch] = useState(params.get('q') || '');
  useEffect(() => setSearch(params.get('q') || ''), [params]);
  function submit(event) { event.preventDefault(); navigate(`/shop${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ''}`); }
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="announcement"><span>A little refresh for your everyday.</span><span>Free demo shipping on orders $150+</span></div>
    <header className="site-header">
      <div className="header-main shell">
        <Link to="/" className="wordmark" aria-label="Shopper home">SHOPPER<span>®</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/shop">Shop all</NavLink><NavLink to="/women">Women</NavLink><NavLink to="/men">Men</NavLink><NavLink to="/kids">Kids</NavLink>
        </nav>
        <Link to="/cart" className="bag-link" aria-label={`Shopping bag, ${count} items`}><Icon name="bag"/><span>Bag</span><span className="bag-count" data-testid="bag-count">{count}</span></Link>
      </div>
      <div className="header-bottom shell">
        <p className="header-note">GOOD PIECES. EVERY DAY.</p>
        <form className="search-form" role="search" onSubmit={submit}>
          <label className="sr-only" htmlFor="site-search">Search clothing</label>
          <input id="site-search" type="search" placeholder="Find your next everyday favourite" value={search} onChange={(event) => setSearch(event.target.value)} maxLength={120}/>
          <button type="submit" aria-label="Search clothing"><Icon name="search"/></button>
        </form>
      </div>
      <nav className="mobile-nav shell" aria-label="Mobile navigation">
        {['all', 'women', 'men', 'kids'].map((category) => <Link key={category} className={pathname === (category === 'all' ? '/shop' : `/${category}`) ? 'active' : ''} to={category === 'all' ? '/shop' : `/${category}`}>{category === 'all' ? 'Shop all' : labels[category]}</Link>)}
      </nav>
    </header>
  </>;
}

export function Footer() {
  return <footer className="footer"><div className="shell footer-top"><div><Link to="/" className="wordmark">SHOPPER<span>®</span></Link><p>Good pieces. Fresh perspectives.<br/>A wardrobe for your everyday.</p></div><div className="footer-links"><p className="eyebrow">THE COLLECTION</p><Link to="/women">Women</Link><Link to="/men">Men</Link><Link to="/kids">Kids</Link></div><div className="footer-links"><p className="eyebrow">MAKE YOURSELF AT HOME</p><Link to="/shop">Explore all clothing</Link><Link to="/cart">Your shopping bag</Link><Link to="/about">About this project</Link></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} SHOPPER · Frontend portfolio project</span><span>Demo storefront. No real purchases or payments.</span></div></footer>;
}
