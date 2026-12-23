import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header, Footer, RouteEffects } from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import About from './pages/About';
import NotFound from './pages/NotFound';
import './App.css';

export default function App() {
  return <BrowserRouter><RouteEffects/><Header/><main id="main" tabIndex="-1"><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Catalog/>}/>{['women', 'men', 'kids'].map((category) => <Route key={category} path={`/${category}`} element={<Catalog category={category}/>}/>)}<Route path="/product/:productId" element={<ProductDetails/>}/><Route path="/product" element={<NotFound product/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/order-confirmation" element={<Confirmation/>}/><Route path="/about" element={<About/>}/><Route path="/login" element={<About/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></BrowserRouter>;
}
