import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-bg-tertiary pt-16 pb-8 border-t border-border-color">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col">
            <Link to="/" className="flex flex-col items-start mb-6">
              <span className="font-heading text-2xl font-bold tracking-widest text-primary leading-none">SAREE</span>
              <span className="text-[0.65rem] tracking-[0.3em] text-text-secondary mt-1">COLLECTION</span>
            </Link>
            <p className="text-sm text-text-secondary mb-6 leading-relaxed">
              Experience the timeless elegance of Indian heritage. Handcrafted with love, draped with grace.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-text-primary hover:text-white hover:bg-primary transition-all shadow-sm" aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-text-primary hover:text-white hover:bg-primary transition-all shadow-sm" aria-label="Facebook">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-text-primary hover:text-white hover:bg-primary transition-all shadow-sm" aria-label="Twitter">
                <FaTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-primary">Shop</h4>
            <ul className="space-y-3">
              <li><Link to="/collection?category=Banarasi" className="text-sm text-text-secondary hover:text-primary transition-colors">Banarasi Silks</Link></li>
              <li><Link to="/collection?category=Kanjeevaram" className="text-sm text-text-secondary hover:text-primary transition-colors">Kanjeevarams</Link></li>
              <li><Link to="/collection?category=Bridal" className="text-sm text-text-secondary hover:text-primary transition-colors">Bridal Collection</Link></li>
              <li><Link to="/collection?category=Daily Wear" className="text-sm text-text-secondary hover:text-primary transition-colors">Daily Wear</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-primary">Support</h4>
            <ul className="space-y-3">
              <li><Link to="/track" className="text-sm text-text-secondary hover:text-primary transition-colors">Track Order</Link></li>
              <li><Link to="/contact" className="text-sm text-text-secondary hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/about" className="text-sm text-text-secondary hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/shipping" className="text-sm text-text-secondary hover:text-primary transition-colors">Shipping & Returns</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-primary">Visit Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-sm text-text-secondary">
                <MapPin size={18} className="mr-3 text-primary shrink-0 mt-0.5" />
                <span>123 Elegance St, Heritage Lane,<br/>Kolkata, WB 700001</span>
              </li>
              <li className="flex items-center text-sm text-text-secondary">
                <Phone size={18} className="mr-3 text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center text-sm text-text-secondary">
                <Mail size={18} className="mr-3 text-primary shrink-0" />
                <span>hello@saree-collection.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-border-color text-center">
          <p className="text-xs text-text-secondary font-medium tracking-wide">
            &copy; {new Date().getFullYear()} SAREE COLLECTION STORE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
