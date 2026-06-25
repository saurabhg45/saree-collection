import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

const SareeCard = ({ product }) => {
  const { 
    id, 
    image, 
    category, 
    title, 
    originalPrice, 
    price, 
    discount, 
    inStock 
  } = product;

  return (
    <div className="group bg-bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border-color/50 flex flex-col">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-bg-secondary">
        <Link to={`/product/${id}`}>
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {discount && (
            <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              {discount}% OFF
            </span>
          )}
          {!inStock && (
            <span className="bg-text-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              SOLD OUT
            </span>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-medium text-text-secondary tracking-wider uppercase mb-1">{category}</span>
        
        <Link to={`/product/${id}`} className="block mb-2 group-hover:text-primary transition-colors">
          <h3 className="font-heading text-lg font-semibold text-text-primary line-clamp-2 leading-tight">
            {title}
          </h3>
        </Link>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border-color/50">
          <div className="flex flex-col">
            {originalPrice && (
              <span className="text-xs text-text-secondary line-through">₹{originalPrice.toLocaleString()}</span>
            )}
            <span className="text-lg font-bold text-primary">₹{price.toLocaleString()}</span>
          </div>
          
          {inStock ? (
            <Button variant="secondary" className="!px-4 !py-2 !text-sm whitespace-nowrap">
              Add to Cart
            </Button>
          ) : (
            <span className="text-sm font-medium text-text-secondary">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default SareeCard;
