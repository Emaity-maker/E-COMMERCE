import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/UI';

export default function NotFound({ product = false }) { return <div className="shell section"><div className="empty-state"><p className="eyebrow">A SMALL DETOUR</p><h1>{product ? 'This piece isn’t here.' : 'This page stepped out.'}</h1><p>{product ? 'The product link may be incorrect. Find your next favourite in the collection.' : 'Let’s get you back to something good.'}</p><Link className="button" to="/shop">Explore the collection <Icon name="arrow"/></Link></div></div>; }
