import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './Components/Navbar';
import HeroSection from './Components/landing.jsx';
import Categories from './Components/categories.jsx';
import AboutUs from './Components/AboutUs.jsx';
import Offers from './Components/Offers.jsx';
import Footer from './Components/Footer.jsx';
import Login from './Components/login.jsx';
import Signup from './Components/signup.jsx';
import AddProduct from './Components/Add-product';
import Product from './Components/product';
import Ladies from './Components/ladiespage.jsx';
import Unisex from './Components/unisex.jsx';
import Dashboard from './Components/dashboard.jsx';

import 'bootstrap/dist/css/bootstrap.min.css';

function AppContent() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={
          <>
            <HeroSection />
            <Categories />
            <AboutUs />
            <Offers />
            <Footer />
          </>
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/explore" element={<Product />} />
        <Route path="/shop" element={<Product />} />
        <Route path="/menwear" element={<Product />} />
        <Route path="/ladieswear" element={<Ladies />} />
        <Route path="/unisex" element={<Unisex />} />
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </>
  );
}

// Main App component that includes the Router
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
