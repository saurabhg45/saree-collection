import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Share2, Truck, ShieldCheck, ArrowRight, ChevronRight, Check } from 'lucide-react';
import Button from '../components/Button';
import SareeCard from '../components/SareeCard';

const MOCK_PRODUCT = {
  id: 1,
  image: 'https://images.unsplash.com/photo-1583391733959-b158b9979d81?auto=format&fit=crop&q=80',
  gallery: [
    'https://images.unsplash.com/photo-1583391733959-b158b9979d81?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1585914924626-15adac1e6402?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80'
  ],
  category: 'BANARASI',
  title: 'Royal Maroon Banarasi Silk',
  originalPrice: 15000,
  price: 13500,
  discount: 10,
  inStock: true,
  stockCount: 5,
  description: 'Exquisite handwoven pure silk Banarasi saree with intricate gold zari kadhwa weaving. The rich maroon body features traditional floral motifs, complemented by a heavy gold zari border and pallu. Perfect for bridal wear and grand occasions. Each piece is unique and tells a story of heritage craftsmanship.',
  details: {
    'Fabric': 'Pure Silk',
    'Weave': 'Banarasi Kadhwa',
    'Color': 'Royal Maroon',
    'Length': '5.5 meters',
    'Blouse Piece': 'Included (0.8m, unstitched)'
  }
};

const RELATED_PRODUCTS = [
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
  }
];

const ProductDetails = () => {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(MOCK_PRODUCT.gallery[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="container mx-auto px-4 md:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-text-secondary mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link to="/collection" className="hover:text-primary transition-colors">Collection</Link>
          <ChevronRight size={14} />
          <span className="text-text-primary font-medium">{MOCK_PRODUCT.category}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 xl:gap-16">
          {/* Gallery */}
          <div className="lg:w-1/2 flex flex-col md:flex-row-reverse gap-4">
            <div className="flex-1 relative aspect-[3/4] bg-bg-secondary rounded-xl overflow-hidden shadow-sm">
              <img src={activeImage} alt={MOCK_PRODUCT.title} className="w-full h-full object-cover object-top" />
              {MOCK_PRODUCT.discount && (
                <div className="absolute top-4 left-4 bg-primary text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                  {MOCK_PRODUCT.discount}% OFF
                </div>
              )}
            </div>

            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar py-1">
              {MOCK_PRODUCT.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 md:w-24 aspect-[3/4] rounded-lg overflow-hidden shrink-0 border-2 transition-all ${activeImage === img ? 'border-primary shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:w-1/2 flex flex-col">
            <span className="text-sm font-medium text-text-secondary tracking-[0.2em] uppercase mb-2">
              {MOCK_PRODUCT.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6 text-text-primary leading-tight">
              {MOCK_PRODUCT.title}
            </h1>

            <div className="flex items-end gap-4 mb-6 pb-6 border-b border-border-color">
              <div className="flex flex-col">
                {MOCK_PRODUCT.originalPrice && (
                  <span className="text-lg text-text-secondary line-through">₹{MOCK_PRODUCT.originalPrice.toLocaleString()}</span>
                )}
                <span className="text-3xl font-bold text-primary">₹{MOCK_PRODUCT.price.toLocaleString()}</span>
              </div>
              <span className="text-sm text-text-secondary mb-1">Inclusive of all taxes</span>
            </div>

            <p className="text-text-secondary leading-relaxed mb-8">
              {MOCK_PRODUCT.description}
            </p>

            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2 text-sm font-medium">
                {MOCK_PRODUCT.inStock ? (
                  <span className="flex items-center text-green-700 bg-green-50 px-3 py-1 rounded-full">
                    <Check size={16} className="mr-1" /> In Stock ({MOCK_PRODUCT.stockCount} left)
                  </span>
                ) : (
                  <span className="text-red-500 bg-red-50 px-3 py-1 rounded-full">Out of Stock</span>
                )}
              </div>

              <div className="flex items-center border border-border-color rounded-md overflow-hidden bg-white shadow-sm">
                <button
                  className="w-10 h-10 flex items-center justify-center text-text-secondary hover:bg-bg-secondary hover:text-primary transition-colors"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >-</button>
                <span className="w-12 text-center font-medium text-text-primary">{quantity}</span>
                <button
                  className="w-10 h-10 flex items-center justify-center text-text-secondary hover:bg-bg-secondary hover:text-primary transition-colors"
                  onClick={() => setQuantity(Math.min(MOCK_PRODUCT.stockCount, quantity + 1))}
                >+</button>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <Button variant="primary" className="flex-1 !py-4 shadow-md text-sm tracking-wider uppercase">
                <ShoppingCart size={20} className="mr-2" /> Add to Cart
              </Button>
              <button className="w-14 h-14 shrink-0 flex items-center justify-center border border-border-color rounded-md text-text-secondary hover:border-primary hover:text-primary transition-colors bg-white shadow-sm">
                <Heart size={24} />
              </button>
              <button className="w-14 h-14 shrink-0 flex items-center justify-center border border-border-color rounded-md text-text-secondary hover:border-primary hover:text-primary transition-colors bg-white shadow-sm">
                <Share2 size={24} />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 pb-8 border-b border-border-color">
              <div className="flex items-center gap-3 text-sm text-text-primary bg-white p-4 rounded-lg border border-border-color flex-1 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-bg-secondary flex items-center justify-center text-primary shrink-0">
                  <Truck size={20} />
                </div>
                <span className="font-medium">Free Delivery in 3-5 days</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-text-primary bg-white p-4 rounded-lg border border-border-color flex-1 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-bg-secondary flex items-center justify-center text-primary shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-medium">100% Authentic Handloom</span>
              </div>
            </div>

            <div className="bg-bg-secondary p-6 rounded-xl border border-border-color/50">
              <h3 className="font-heading text-xl font-semibold mb-4 text-text-primary">Product Details</h3>
              <ul className="space-y-3">
                {Object.entries(MOCK_PRODUCT.details).map(([key, value]) => (
                  <li key={key} className="flex flex-col sm:flex-row sm:items-center py-2 border-b border-border-color/50 last:border-0 last:pb-0">
                    <span className="sm:w-1/3 text-sm text-text-secondary font-medium">{key}</span>
                    <span className="sm:w-2/3 text-sm text-text-primary mt-1 sm:mt-0">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading text-text-primary mb-2">You May Also Like</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {RELATED_PRODUCTS.map(product => (
              <SareeCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetails;
