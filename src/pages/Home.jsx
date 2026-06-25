import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Star, ShieldCheck, Heart } from 'lucide-react';
import Button from '../components/Button';
import SareeCard from '../components/SareeCard';

const MOCK_PRODUCTS = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1705164456205-69d775ce1482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'BANARASI',
    title: 'Royal Maroon Banarasi Silk',
    originalPrice: 15000,
    price: 13500,
    discount: 10,
    inStock: true
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1610313462169-3a5e5d5d3423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'KANJEEVARAM',
    title: 'Elegant Beige Silk',
    originalPrice: 12000,
    price: 10200,
    discount: 15,
    inStock: true
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1769500801406-d5abac0429c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'BRIDAL',
    title: 'Bridal Gold Zari Saree',
    originalPrice: 25000,
    price: 23750,
    discount: 5,
    inStock: true
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1710440189404-e95fabead2a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'CHIFFON',
    title: 'Pastel Pink Chiffon',
    originalPrice: 4500,
    price: 3600,
    discount: 20,
    inStock: true
  }
];

const Home = () => {
  return (
    <div className="flex flex-col pt-16">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/hero-bg.png"
            alt="Hero Background"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/95 via-bg-primary/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-2xl">
            <span className="text-primary font-medium tracking-[0.2em] text-sm uppercase mb-4 block">New Collection 2026</span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-text-primary leading-[1.1]">
              Drape Yourself in <span className="text-primary italic font-light">Heritage.</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-lg leading-relaxed">
              Experience the timeless elegance of handwoven and contemporary drapes, crafted by master weavers for the modern woman.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/collection">
                <Button variant="primary" className="!px-8 !py-4 text-sm tracking-wider uppercase">Explore Collection</Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" className="!px-8 !py-4 text-sm tracking-wider uppercase bg-white/50 backdrop-blur-sm border-text-primary text-text-primary hover:bg-text-primary hover:text-white">Our Story</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-12 border-b border-border-color">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Truck size={24} />
              </div>
              <h4 className="font-heading font-semibold text-text-primary mb-1">Free Shipping</h4>
              <p className="text-xs text-text-secondary">On all orders above ₹2,000</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Star size={24} />
              </div>
              <h4 className="font-heading font-semibold text-text-primary mb-1">Premium Quality</h4>
              <p className="text-xs text-text-secondary">100% authentic handlooms</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <ShieldCheck size={24} />
              </div>
              <h4 className="font-heading font-semibold text-text-primary mb-1">Secure Payment</h4>
              <p className="text-xs text-text-secondary">100% safe checkout process</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Heart size={24} />
              </div>
              <h4 className="font-heading font-semibold text-text-primary mb-1">Made with Love</h4>
              <p className="text-xs text-text-secondary">Supporting local artisans</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Categories */}
      <section className="py-20 bg-bg-primary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl mb-4">Curated Categories</h2>
            <p className="text-text-secondary">Explore our diverse range of sarees, from traditional weaves to modern classics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 h-[600px]">
            {/* Category 1 */}
            <Link to="/collection?category=Banarasi" className="group relative rounded-2xl overflow-hidden md:col-span-2 md:row-span-1 shadow-md">
              <img src="https://images.unsplash.com/photo-1769500801406-d5abac0429c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Banarasi" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <span className="text-white/80 text-xs tracking-widest uppercase mb-2">Hand Woven</span>
                <h3 className="text-3xl text-white mb-2">Banarasi Silks</h3>
                <span className="text-primary font-medium flex items-center group-hover:underline">Shop Now <span className="ml-2">&rarr;</span></span>
              </div>
            </Link>

            {/* Category 2 */}
            <Link to="/collection?category=Bridal" className="group relative rounded-2xl overflow-hidden md:col-span-1 md:row-span-2 shadow-md">
              <img src="https://images.unsplash.com/photo-1705164456205-69d775ce1482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Bridal" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <span className="text-white/80 text-xs tracking-widest uppercase mb-2">For Your Big Day</span>
                <h3 className="text-3xl text-white mb-2">Bridal Couture</h3>
                <span className="text-primary font-medium flex items-center group-hover:underline">Shop Now <span className="ml-2">&rarr;</span></span>
              </div>
            </Link>

            {/* Category 3 */}
            <Link to="/collection?category=Casual" className="group relative rounded-2xl overflow-hidden md:col-span-2 md:row-span-1 shadow-md">
              <img src="https://images.unsplash.com/photo-1610313462169-3a5e5d5d3423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Casual" className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <span className="text-white/80 text-xs tracking-widest uppercase mb-2">Everyday Elegance</span>
                <h3 className="text-3xl text-white mb-2">Casual Drapes</h3>
                <span className="text-primary font-medium flex items-center group-hover:underline">Shop Now <span className="ml-2">&rarr;</span></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Most Loved */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl mb-4">Most Loved</h2>
              <p className="text-text-secondary">Our community's favorite drapes this season.</p>
            </div>
            <Link to="/collection" className="hidden md:flex text-text-primary font-semibold hover:text-primary transition-colors mt-4 md:mt-0 items-center">
              View All Collection <span className="ml-2">&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {MOCK_PRODUCTS.map(product => (
              <SareeCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link to="/collection">
              <Button variant="outline" className="w-full border-text-primary text-text-primary">View All Collection</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-20 bg-bg-secondary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-10 md:p-16 shadow-xl max-w-4xl mx-auto border border-white">
            <span className="text-primary font-medium tracking-[0.2em] text-sm uppercase mb-4 block">Limited Time Offer</span>
            <h2 className="text-4xl md:text-5xl mb-6">Flat 10% Off on your first order</h2>
            <p className="text-lg text-text-secondary mb-10">
              Use code <strong className="text-text-primary px-3 py-1 bg-bg-tertiary rounded-md">WELCOME10</strong> at checkout.
            </p>
            <Link to="/collection" className="inline-block">
              <Button variant="primary" className="!px-10 !py-4 text-sm tracking-widest uppercase">Shop Now</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
