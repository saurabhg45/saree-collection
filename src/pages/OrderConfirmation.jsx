import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Truck, Package, ChevronRight } from 'lucide-react';
import Button from '../components/Button';

const OrderConfirmation = () => {
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    // Generate random order ID
    const randomId = 'ORD' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-[80vh] flex items-center justify-center">
      <div className="container mx-auto px-4">
        
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-border-color overflow-hidden">
          {/* Header */}
          <div className="bg-primary/5 p-8 md:p-12 text-center border-b border-border-color">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-primary" />
            </div>
            <h1 className="font-heading text-3xl md:text-4xl text-text-primary mb-3">Order Successfully Placed!</h1>
            <p className="text-text-secondary leading-relaxed">
              Thank you for shopping with Saree Collection Store. Your order has been placed successfully and is being processed.
            </p>
          </div>
          
          {/* Details */}
          <div className="p-8 md:p-10 space-y-8">
            <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-bg-tertiary p-6 rounded-xl border border-border-color/50">
              <div className="text-center md:text-left">
                <p className="text-xs text-text-secondary uppercase tracking-widest font-bold mb-1">Order ID</p>
                <h3 className="text-2xl font-bold text-text-primary tracking-wider">{orderId}</h3>
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs text-text-secondary uppercase tracking-widest font-bold mb-1">Date</p>
                <h3 className="text-lg font-medium text-text-primary">{new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</h3>
              </div>
            </div>
            
            <div className="bg-white border border-border-color rounded-xl overflow-hidden shadow-sm">
              <div className="p-4 bg-bg-secondary border-b border-border-color text-sm font-semibold text-text-primary uppercase tracking-wider">
                Order Summary
              </div>
              <div className="p-6 space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Total Amount</span>
                  <span className="font-bold text-lg text-primary">₹24,885</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Payment Method</span>
                  <span className="font-medium text-text-primary">Cash on Delivery</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-5 bg-blue-50 text-blue-800 rounded-xl border border-blue-100">
              <Truck size={24} className="shrink-0 mt-0.5 text-blue-600" />
              <div>
                <h4 className="font-semibold mb-1 text-blue-900">Estimated Delivery</h4>
                <p className="text-sm">Your order will be delivered within 3-5 business days. You will receive a tracking link via email once it is dispatched.</p>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/track" className="flex-1">
                <Button variant="outline" className="w-full !py-4 uppercase tracking-wider text-sm flex items-center justify-center border-text-primary text-text-primary">
                  <Package size={18} className="mr-2" /> Track Order
                </Button>
              </Link>
              <Link to="/collection" className="flex-1">
                <Button variant="primary" className="w-full !py-4 uppercase tracking-wider text-sm flex items-center justify-center shadow-md">
                  Continue Shopping <ChevronRight size={18} className="ml-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
