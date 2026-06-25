import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';

const Checkout = () => {
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const subtotal = 23700;
  const tax = 1185;
  const discount = discountApplied ? (subtotal * 0.1) : 0;
  const total = subtotal + tax - discount;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'WELCOME10') {
      setDiscountApplied(true);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    navigate('/order-confirmation');
  };

  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl text-text-primary mb-2">Checkout</h1>
          <p className="text-text-secondary">Please provide your details to complete the order.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Checkout Form */}
          <div className="lg:w-2/3">
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-8">
              
              {/* Contact Information */}
              <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-border-color">
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-6 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm mr-3">1</span>
                  Contact Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider text-xs">Full Name</label>
                    <input type="text" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider text-xs">Mobile Number</label>
                    <input type="tel" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider text-xs">Email Address</label>
                  <input type="email" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" />
                </div>
              </section>

              {/* Delivery Address */}
              <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-border-color">
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-6 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm mr-3">2</span>
                  Delivery Address
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider text-xs">Address Line</label>
                    <input type="text" placeholder="House/Flat No., Building Name, Street" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider text-xs">Landmark (Optional)</label>
                    <input type="text" placeholder="e.g. Near Apollo Hospital" className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider text-xs">City</label>
                      <input type="text" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider text-xs">State</label>
                      <input type="text" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider text-xs">Pincode</label>
                      <input type="text" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" />
                    </div>
                  </div>
                </div>
              </section>

              {/* Payment Method */}
              <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-border-color">
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-6 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm mr-3">3</span>
                  Payment Method
                </h3>
                
                <div className="bg-bg-tertiary border-2 border-primary rounded-lg p-4 flex items-center cursor-pointer">
                  <input type="radio" name="payment" id="cod" value="cod" defaultChecked className="w-5 h-5 text-primary focus:ring-primary border-gray-300" />
                  <label htmlFor="cod" className="ml-3 block text-sm font-medium text-text-primary cursor-pointer w-full">
                    Cash on Delivery
                  </label>
                  <CheckCircle2 className="text-primary ml-auto" size={24} />
                </div>
                <p className="mt-3 text-xs text-text-secondary">
                  * Currently we are only accepting Cash on Delivery. Pay at your doorstep.
                </p>
              </section>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-sm border border-border-color p-6 md:p-8 sticky top-28">
              <h3 className="font-heading text-xl font-semibold text-text-primary mb-6">Order Summary</h3>
              
              <div className="flex items-center justify-between py-4 border-b border-border-color mb-6">
                <span className="text-text-secondary font-medium">2 Items in Cart</span>
                <span className="text-text-primary font-bold">₹23,700</span>
              </div>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="mb-6 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Coupon code" 
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary text-sm uppercase"
                />
                <Button type="submit" variant="secondary" className="!px-6 shadow-sm">Apply</Button>
              </form>
              
              {discountApplied && (
                <div className="bg-green-50 text-green-700 p-3 rounded-md text-sm mb-6 flex items-center border border-green-200">
                  <CheckCircle2 size={16} className="mr-2" />
                  10% discount applied successfully!
                </div>
              )}

              {/* Summary Details */}
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-text-secondary">
                  <span>Subtotal</span>
                  <span className="font-medium text-text-primary">₹{subtotal.toLocaleString()}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount (10%)</span>
                    <span className="font-medium">-₹{discount.toLocaleString()}</span>
                  </div>
                )}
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
              </div>

              <div className="bg-bg-tertiary p-4 rounded-lg flex items-start gap-3 mb-6">
                <Truck size={20} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-text-primary">Estimated Delivery</h4>
                  <p className="text-xs text-text-secondary mt-1">3-5 Business Days</p>
                </div>
              </div>

              <Button type="submit" form="checkout-form" variant="primary" className="w-full !py-4 shadow-md uppercase tracking-wider text-sm">
                PLACE ORDER
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
