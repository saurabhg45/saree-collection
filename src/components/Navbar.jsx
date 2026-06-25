import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClasses = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${isActive ? 'text-primary' : 'text-text-primary hover:text-primary'}`;

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg-card shadow-md py-3' : 'bg-bg-primary py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-text-primary hover:text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link to="/" className="flex flex-col items-center flex-shrink-0">
          <span className="font-heading text-2xl font-bold tracking-widest text-primary leading-none">SAREE</span>
          <span className="text-[0.65rem] tracking-[0.3em] text-text-secondary mt-1">COLLECTION</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={navLinkClasses}>Home</NavLink>
          <NavLink to="/collection" className={navLinkClasses}>Collection</NavLink>
          <NavLink to="/about" className={navLinkClasses}>About Us</NavLink>
          <NavLink to="/gallery" className={navLinkClasses}>Gallery</NavLink>
          <NavLink to="/contact" className={navLinkClasses}>Contact Us</NavLink>
          <NavLink to="/track" className={navLinkClasses}>Track Order</NavLink>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <button className="text-text-primary hover:text-primary transition-colors" aria-label="Search">
            <Search size={20} />
          </button>
          {/* <button className="hidden sm:block text-text-primary hover:text-primary transition-colors" aria-label="Account">
            <User size={20} />
          </button> */}
          <Link to="/cart" className="relative text-text-primary hover:text-primary transition-colors" aria-label="Cart">
            <ShoppingCart size={20} />
            <span className="absolute -top-2 -right-2 bg-primary text-white text-[0.65rem] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-bg-card shadow-lg py-4 px-6 flex flex-col space-y-4 border-t border-border-color">
          <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClasses}>Home</NavLink>
          <NavLink to="/collection" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClasses}>Collection</NavLink>
          <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClasses}>About Us</NavLink>
          <NavLink to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClasses}>Gallery</NavLink>
          <NavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClasses}>Contact Us</NavLink>
          <NavLink to="/track" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClasses}>Track Order</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
