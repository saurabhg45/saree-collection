import React, { useState } from 'react';
import { Search, Package, CheckCircle2, Truck, Home } from 'lucide-react';
import Button from '../components/Button';

const TrackOrder = () => {
  const [orderId, setOrderId] = useState('');
  const [tracking, setTracking] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (orderId.trim() !== '') {
      setTracking(true);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl text-text-primary mb-4">Track Your Order</h1>
          <p className="text-text-secondary">Enter your Order ID to see the latest status of your delivery.</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-color p-8 md:p-12 mb-10">
          <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                placeholder="Enter Order ID (e.g., ORD123456)"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-4 bg-bg-primary border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm uppercase"
              />
            </div>
            <Button type="submit" variant="primary" className="!px-8 !py-4 shadow-md uppercase tracking-wider text-sm md:w-auto w-full">TRACK STATUS</Button>
          </form>
        </div>

        {tracking && (
          <div className="bg-white rounded-xl shadow-sm border border-border-color p-8 md:p-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 pb-6 border-b border-border-color">
              <div>
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-1">Order Status</h3>
                <p className="text-sm text-text-secondary tracking-widest font-bold uppercase"># {orderId}</p>
              </div>
              <div className="mt-4 sm:mt-0 text-right">
                <p className="text-sm text-text-secondary">Expected Delivery</p>
                <p className="font-semibold text-text-primary">12 May 2026</p>
              </div>
            </div>

            <div className="relative pl-8 md:pl-0">
              {/* Timeline Line for desktop */}
              <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-1 bg-border-color rounded-full">
                <div className="absolute top-0 left-0 h-full bg-primary rounded-full w-1/2"></div>
              </div>

              {/* Timeline Line for mobile */}
              <div className="md:hidden absolute top-4 bottom-4 left-[21px] w-1 bg-border-color rounded-full">
                <div className="absolute top-0 left-0 w-full bg-primary rounded-full h-1/2"></div>
              </div>

              <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4 relative z-10">
                {/* Step 1 */}
                <div className="flex md:flex-col items-center md:text-center gap-4 md:gap-3 w-full md:w-1/4 group relative">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0 border-4 border-white shadow-md z-10">
                    <CheckCircle2 size={18} />
                  </div>
                  <div className="flex-1 md:flex-none">
                    <h4 className="font-semibold text-text-primary text-sm md:text-base">Order Placed</h4>
                    <p className="text-xs text-text-secondary mt-1 hidden md:block">We have received your order.</p>
                    <span className="text-[0.65rem] font-bold tracking-wider text-text-secondary uppercase mt-2 block">Today, 10:00 AM</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex md:flex-col items-center md:text-center gap-4 md:gap-3 w-full md:w-1/4 group relative">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0 border-4 border-white shadow-md z-10 animate-pulse">
                    <Package size={18} />
                  </div>
                  <div className="flex-1 md:flex-none">
                    <h4 className="font-semibold text-text-primary text-sm md:text-base">Dispatched</h4>
                    <p className="text-xs text-text-secondary mt-1 hidden md:block">Handed over to courier.</p>
                    <span className="text-[0.65rem] font-bold tracking-wider text-text-secondary uppercase mt-2 block">Today, 2:30 PM</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex md:flex-col items-center md:text-center gap-4 md:gap-3 w-full md:w-1/4 group relative opacity-50">
                  <div className="w-10 h-10 rounded-full bg-bg-secondary text-text-secondary flex items-center justify-center shrink-0 border-4 border-white shadow-sm z-10">
                    <Truck size={18} />
                  </div>
                  <div className="flex-1 md:flex-none">
                    <h4 className="font-semibold text-text-primary text-sm md:text-base">Out for Delivery</h4>
                    <p className="text-xs text-text-secondary mt-1 hidden md:block">Package is in transit.</p>
                    <span className="text-[0.65rem] font-bold tracking-wider text-text-secondary uppercase mt-2 block">Pending</span>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex md:flex-col items-center md:text-center gap-4 md:gap-3 w-full md:w-1/4 group relative opacity-50">
                  <div className="w-10 h-10 rounded-full bg-bg-secondary text-text-secondary flex items-center justify-center shrink-0 border-4 border-white shadow-sm z-10">
                    <Home size={18} />
                  </div>
                  <div className="flex-1 md:flex-none">
                    <h4 className="font-semibold text-text-primary text-sm md:text-base">Delivered</h4>
                    <p className="text-xs text-text-secondary mt-1 hidden md:block">Package delivered.</p>
                    <span className="text-[0.65rem] font-bold tracking-wider text-text-secondary uppercase mt-2 block">Pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
