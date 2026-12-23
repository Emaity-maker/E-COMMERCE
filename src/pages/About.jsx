import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/UI';

export default function About() { return <div className="shell section about-page"><p className="eyebrow">BEHIND THE EVERYDAY EDIT</p><h1>A frontend project,<br/>with room to grow.</h1><p>SHOPPER is a React portfolio storefront built around a sample clothing catalogue. Browse collections, filter pieces, select sizes, manage a saved bag, and complete a demo checkout.</p><h2>What’s real?</h2><p>The browsing and bag interactions run in your browser. Your bag is saved in local storage when available. The latest demo order is kept for this tab’s session.</p><h2>What’s a demo?</h2><p>Products, prices, shipping, and orders are illustrative. There is no account system, backend, payment processing, or delivery service. Checkout contact and address fields are not saved or sent to a server.</p><Link className="button" to="/shop">Explore the collection <Icon name="arrow"/></Link></div>; }
