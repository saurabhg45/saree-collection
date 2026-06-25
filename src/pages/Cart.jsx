import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import Button from '../components/Button';

const INITIAL_CART = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1583391733959-b158b9979d81?auto=format&fit=crop&q=80',
    title: 'Royal Maroon Banarasi Silk',
    price: 13500,
    quantity: 1,
    fabric: 'Pure Silk'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1585914924626-15adac1e6402?auto=format&fit=crop&q=80',
    title: 'Elegant Beige Silk',
    price: 10200,
    quantity: 2,
    fabric: 'Kanjeevaram'
  }
];

const Cart = () => {
  const [cartItems, setCartItems] = useState(INITIAL_CART);

  const updateQuantity = (id, delta) => {
    setCartItems(items => 
      items.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05; // 5% GST
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-20 bg-bg-primary min-h-[70vh] flex items-center justify-center">
        <div className="text-center px-4 max-w-md mx-auto">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-border-color">
            <ShoppingBag size={40} className="text-text-secondary opacity-50" />
          </div>
          <h2 className="text-3xl font-heading text-text-primary mb-3">Your Cart is Empty</h2>
          <p className="text-text-secondary mb-8">Looks like you haven't added anything to your cart yet. Discover our premium collection and find your perfect drape.</p>
          <Link to="/collection">
            <Button variant="primary" className="!px-8 !py-4 shadow-md uppercase tracking-wider text-sm">CONTINUE SHOPPING</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-10 pb-6 border-b border-border-color">
          <h1 className="text-4xl text-text-primary mb-2">Your Shopping Cart</h1>
          <p className="text-text-secondary">{cartItems.length} items</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Cart Items List */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm border border-border-color overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 p-6 bg-bg-secondary border-b border-border-color text-xs font-bold uppercase tracking-widest text-text-secondary">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <div className="divide-y divide-border-color">
                {cartItems.map(item => (
                  <div key={item.id} className="p-6 flex flex-col md:grid md:grid-cols-12 md:items-center gap-6">
                    {/* Product Info */}
                    <div className="col-span-6 flex items-start gap-4">
                      <div className="w-24 aspect-[3/4] rounded-md overflow-hidden bg-bg-tertiary shrink-0 border border-border-color">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover object-top" />
                      </div>
                      <div className="flex flex-col pt-1">
                        <span className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-1">{item.fabric}</span>
                        <h4 className="font-heading text-lg font-semibold text-text-primary leading-tight mb-2">{item.title}</h4>
                        <p className="text-primary font-bold">₹{item.price.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Quantity & Actions Mobile layout is different */}
                    <div className="col-span-3 flex flex-row md:flex-col items-center justify-between md:justify-center gap-4">
                      <div className="flex items-center border border-border-color rounded-md overflow-hidden bg-bg-secondary">
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-text-secondary hover:bg-white transition-colors"
                          onClick={() => updateQuantity(item.id, -1)}
                        >-</button>
                        <span className="w-10 text-center font-medium text-text-primary text-sm bg-white h-8 flex items-center justify-center border-x border-border-color">{item.quantity}</span>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-text-secondary hover:bg-white transition-colors"
                          onClick={() => updateQuantity(item.id, 1)}
                        >+</button>
                      </div>
                      <button 
                        className="text-xs text-red-500 hover:text-red-700 flex items-center transition-colors font-medium"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 size={14} className="mr-1" /> Remove
                      </button>
                    </div>

                    {/* Total */}
                    <div className="col-span-3 text-right hidden md:block">
                      <span className="text-lg font-bold text-text-primary">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-8">
              <Link to="/collection" className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-primary transition-colors">
                <ArrowLeft size={16} className="mr-2" /> Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-sm border border-border-color p-6 md:p-8 sticky top-28">
              <h3 className="font-heading text-xl font-semibold text-text-primary mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-text-secondary">
                  <span>Subtotal</span>
                  <span className="font-medium text-text-primary">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Estimated Tax (5%)</span>
                  <span className="font-medium text-text-primary">₹{tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
              </div>
              
              <div className="border-t border-border-color pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="font-heading text-lg font-semibold text-text-primary">Total Amount</span>
                  <span className="text-2xl font-bold text-primary">₹{total.toLocaleString()}</span>
                </div>
                <p className="text-xs text-text-secondary mt-1 text-right">Inclusive of all taxes</p>
              </div>

              <Link to="/checkout" className="block">
                <Button variant="primary" className="w-full !py-4 shadow-md uppercase tracking-wider text-sm">PROCEED TO CHECKOUT</Button>
              </Link>
              
              <div className="mt-6 flex items-center justify-center text-xs text-text-secondary bg-bg-secondary py-3 rounded-lg border border-border-color/50">
                <span className="mr-2 text-green-600">🔒</span> Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
