import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`modern-navbar ${scrolled ? 'scrolled' : ''}`}
    >
      <div className="navbar-container">
        <Link className="navbar-logo" to="/">
          FAKE<span className="text-gradient">STORE</span>
        </Link>
        
        <div className="navbar-links desktop-only">
          <NavLink className="nav-item" to="/">Home</NavLink>
          <NavLink className="nav-item" to="/products">Products</NavLink>
          <NavLink className="nav-item" to="/contact">Contact</NavLink>
          <NavLink className="nav-item" to="/about">About</NavLink>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          <div className={`hamburger ${isOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mobile-menu"
            >
              <NavLink className="mobile-link" onClick={() => setIsOpen(false)} to="/">Home</NavLink>
              <NavLink className="mobile-link" onClick={() => setIsOpen(false)} to="/products">Products</NavLink>
              <NavLink className="mobile-link" onClick={() => setIsOpen(false)} to="/contact">Contact</NavLink>
              <NavLink className="mobile-link" onClick={() => setIsOpen(false)} to="/about">About</NavLink>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
