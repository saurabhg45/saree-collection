import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/Button';

const ContactUs = () => {
  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading text-text-primary mb-4">Get in Touch</h1>
          <p className="text-text-secondary text-lg">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 xl:gap-16">
          {/* Contact Information */}
          <div className="lg:w-1/3 flex flex-col">
            <div className="bg-primary text-white p-8 md:p-10 rounded-2xl shadow-lg relative overflow-hidden h-full">
              {/* Decorative background circle */}
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
              
              <h3 className="font-heading text-2xl font-semibold mb-6 relative z-10">Contact Information</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-10 relative z-10">
                Our team is available to assist you with any inquiries regarding our collections, your orders, or custom requests.
              </p>
              
              <div className="space-y-8 relative z-10 flex-1">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 mr-4">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-sm tracking-wider uppercase text-white/90">Visit Us</h4>
                    <p className="text-white/80 text-sm leading-relaxed">123 Elegance St, Heritage Lane<br/>Kolkata, WB 700001, India</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 mr-4">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-sm tracking-wider uppercase text-white/90">Call Us</h4>
                    <p className="text-white/80 text-sm leading-relaxed">+91 98765 43210<br/>+91 98765 01234</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 mr-4">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-sm tracking-wider uppercase text-white/90">Email Us</h4>
                    <p className="text-white/80 text-sm leading-relaxed">hello@saree-collection.com<br/>support@saree-collection.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 mr-4">
                    <Clock size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-sm tracking-wider uppercase text-white/90">Working Hours</h4>
                    <p className="text-white/80 text-sm leading-relaxed">Monday - Saturday<br/>10:00 AM - 7:00 PM (IST)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-border-color h-full">
              <h3 className="font-heading text-2xl font-semibold text-text-primary mb-8">Send us a Message</h3>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-bold text-text-secondary tracking-widest uppercase mb-2">Full Name</label>
                  <input type="text" placeholder="Your Name" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors text-sm" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary tracking-widest uppercase mb-2">Email Address</label>
                    <input type="email" placeholder="Your Email" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary tracking-widest uppercase mb-2">Mobile Number</label>
                    <input type="tel" placeholder="Your Number" className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors text-sm" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary tracking-widest uppercase mb-2">Query Type</label>
                  <select required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors text-sm appearance-none cursor-pointer">
                    <option value="">Select an option</option>
                    <option value="order">Order Related</option>
                    <option value="product">Product Related</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary tracking-widest uppercase mb-2">Message</label>
                  <textarea rows="5" placeholder="How can we help you?" required className="w-full px-4 py-3 bg-bg-primary border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors text-sm resize-none"></textarea>
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" className="w-full md:w-auto !px-10 !py-4 shadow-md uppercase tracking-wider text-sm">SEND MESSAGE</Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
