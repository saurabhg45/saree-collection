import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import SareeCard from '../components/SareeCard';

const MOCK_PRODUCTS = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1583391733959-b158b9979d81?auto=format&fit=crop&q=80',
    category: 'BANARASI',
    title: 'Royal Maroon Banarasi Silk',
    originalPrice: 15000,
    price: 13500,
    discount: 10,
    inStock: true
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1585914924626-15adac1e6402?auto=format&fit=crop&q=80',
    category: 'KANJEEVARAM',
    title: 'Elegant Beige Silk',
    originalPrice: 12000,
    price: 10200,
    discount: 15,
    inStock: true
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80',
    category: 'BRIDAL',
    title: 'Bridal Gold Zari Saree',
    originalPrice: 25000,
    price: 23750,
    discount: 5,
    inStock: true
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1610189013217-48f541f531d0?auto=format&fit=crop&q=80',
    category: 'CHIFFON',
    title: 'Pastel Pink Chiffon',
    originalPrice: 4500,
    price: 3600,
    discount: 20,
    inStock: true
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1583391733975-31c3b1ea048d?auto=format&fit=crop&q=80',
    category: 'ORGANZA',
    title: 'Emerald Green Organza',
    originalPrice: 6000,
    price: 5400,
    discount: 10,
    inStock: false
  }
];

const CATEGORIES = ['All', 'Banarasi', 'Kanjeevaram', 'Bridal', 'Chiffon', 'Organza'];
const FABRICS = ['All', 'Silk', 'Silk Blend', 'Chiffon', 'Organza'];

const Collection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeFabric, setActiveFabric] = useState('All');
  const [priceRange, setPriceRange] = useState(50000);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-border-color gap-6">
          <div>
            <h1 className="text-4xl mb-2 text-text-primary">Our Collection</h1>
            <p className="text-text-secondary">{MOCK_PRODUCTS.length} masterpieces found</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
              <input 
                type="text" 
                placeholder="Search by name..." 
                className="w-full pl-10 pr-4 py-3 bg-white border border-border-color rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all shadow-sm"
              />
            </div>
            <select className="w-full sm:w-48 px-4 py-3 bg-white border border-border-color rounded-md text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm appearance-none cursor-pointer">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest Arrivals</option>
            </select>
            <button 
              className="lg:hidden flex items-center justify-center gap-2 px-4 py-3 bg-bg-tertiary border border-border-color rounded-md text-sm font-medium text-text-primary"
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 shrink-0 flex flex-col gap-8 ${isMobileFilterOpen ? 'block' : 'hidden lg:flex'}`}>
            <div className="hidden lg:flex items-center gap-2 pb-4 border-b border-border-color">
              <SlidersHorizontal size={20} className="text-primary" />
              <h3 className="text-lg font-heading font-semibold text-text-primary">Filters</h3>
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="text-xs font-bold tracking-widest text-text-secondary uppercase mb-4">Category</h4>
              <div className="flex flex-col gap-2">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-left px-3 py-2 text-sm rounded-md transition-colors ${activeCategory === cat ? 'bg-primary text-white font-medium' : 'text-text-primary hover:bg-bg-tertiary'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Fabric Filter */}
            <div>
              <h4 className="text-xs font-bold tracking-widest text-text-secondary uppercase mb-4">Fabric</h4>
              <div className="flex flex-wrap gap-2">
                {FABRICS.map(fab => (
                  <button 
                    key={fab}
                    onClick={() => setActiveFabric(fab)}
                    className={`px-4 py-2 text-xs rounded-full border transition-all ${activeFabric === fab ? 'border-primary bg-primary/10 text-primary font-medium' : 'border-border-color text-text-secondary hover:border-text-secondary'}`}
                  >
                    {fab}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <h4 className="text-xs font-bold tracking-widest text-text-secondary uppercase mb-4">Price Range</h4>
              <div className="px-2">
                <input 
                  type="range" 
                  min="0" 
                  max="50000" 
                  value={priceRange} 
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full h-1.5 bg-border-color rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex items-center justify-between mt-4 text-sm font-medium text-text-primary">
                  <span>₹0</span>
                  <span>₹{parseInt(priceRange).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {MOCK_PRODUCTS.map(product => (
                <SareeCard key={product.id} product={product} />
              ))}
            </div>
            
            {/* Pagination Mock */}
            <div className="mt-16 flex justify-center">
              <nav className="flex items-center gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-md border border-border-color text-text-secondary hover:bg-bg-tertiary disabled:opacity-50" disabled>&lt;</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-md bg-primary text-white font-medium">1</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-md border border-border-color text-text-primary hover:bg-bg-tertiary">2</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-md border border-border-color text-text-primary hover:bg-bg-tertiary">3</button>
                <span className="px-2 text-text-secondary">...</span>
                <button className="w-10 h-10 flex items-center justify-center rounded-md border border-border-color text-text-primary hover:bg-bg-tertiary">&gt;</button>
              </nav>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Collection;
