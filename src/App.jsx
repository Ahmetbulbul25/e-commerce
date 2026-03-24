import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { autoLogin } from './store/actions/globalActions';
import ShoppingCartPage from './pages/ShoppingCartPage';
import OrderPage from './pages/orderpage';
import PreviousOrdersPage from './pages/PreviousOrdersPage';
import MainLayout from './layout/MainLayout';
import Hero from './components/Hero';
import Clients from './components/Clients';
import ShopCards from './components/ShopCards';
import ProductCards from './components/ProductCards';
import UniverseSection from './components/UniverseSection';
import Features from './components/Features';
import FeaturedPosts from './components/FeaturedPosts';
import Footer from './components/Footer';
import ShopPage from './pages/ShopPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';


const HomePage = () => (
  <>
    <Hero />
    <Clients />
    <ShopCards />
    <ProductCards />
    <UniverseSection />
    <Features />
    <FeaturedPosts />
    <Footer />
  </>
);

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
   
    dispatch(autoLogin());
  }, [dispatch]);

  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:gender/:category" element={<ShopPage />} />
          <Route path="/signup" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cart" element={<ShoppingCartPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/previous-orders" element={<PreviousOrdersPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;