import React from 'react';
import { Heart, Users, Award, Sparkles } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="bg-bg-primary min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1583391733975-31c3b1ea048d?auto=format&fit=crop&q=80" 
            alt="About Us Hero" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-white/80 tracking-[0.3em] text-sm uppercase mb-4 block">Our Heritage</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto">
            Bringing the finest Indian craftsmanship to your doorstep.
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white border-b border-border-color">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4 block">The Journey</span>
              <h2 className="text-3xl md:text-4xl font-heading mb-8 text-text-primary leading-tight">Crafting Elegance for Three Decades</h2>
              
              <div className="space-y-6 text-text-secondary leading-relaxed mb-10">
                <p>
                  Founded in the heart of Kolkata, Saree Collection Store began with a simple mission: to preserve and promote the incredible diversity of Indian handloom. What started as a small boutique has grown into a global destination for ethnic fashion.
                </p>
                <p>
                  We work directly with over 500 master weavers across Banaras, Kanchipuram, Bengal, and beyond. Every saree in our collection is handpicked for its quality, authenticity, and the story it tells. Our commitment is not just to fashion, but to the sustainable livelihoods of artisan communities.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border-color">
                <div>
                  <h3 className="text-4xl font-bold text-primary mb-2">25k+</h3>
                  <p className="text-xs font-bold tracking-widest text-text-secondary uppercase">Happy Customers</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-primary mb-2">500+</h3>
                  <p className="text-xs font-bold tracking-widest text-text-secondary uppercase">Master Artisans</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative w-full">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-w-md mx-auto lg:ml-auto border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1610189013217-48f541f531d0?auto=format&fit=crop&q=80" 
                  alt="Artisan crafting a saree" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Floating Element */}
              <div className="absolute -left-4 md:-left-12 top-1/2 transform -translate-y-1/2 bg-white p-6 rounded-xl shadow-xl border border-border-color max-w-[240px]">
                <Sparkles size={24} className="text-primary mb-3" />
                <p className="italic text-text-primary font-heading text-lg">"Authenticity is the soul of every weave."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-bg-primary relative overflow-hidden">
        {/* Decorative backgrounds */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl mb-4 text-text-primary">Our Core Values</h2>
            <p className="text-text-secondary">The principles that guide us in bringing you the best of Indian ethnic wear.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-border-color text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-bg-secondary flex items-center justify-center text-primary mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Heart size={32} />
              </div>
              <h4 className="font-heading text-xl font-semibold text-text-primary mb-4">Pure Passion</h4>
              <p className="text-text-secondary leading-relaxed">Every saree is selected with deep appreciation for its craft and heritage, ensuring you wear a piece of art.</p>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-border-color text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-bg-secondary flex items-center justify-center text-primary mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Users size={32} />
              </div>
              <h4 className="font-heading text-xl font-semibold text-text-primary mb-4">Artisan First</h4>
              <p className="text-text-secondary leading-relaxed">We bypass middlemen to ensure fair wages and sustainable livelihoods for our dedicated weaving communities.</p>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-border-color text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-bg-secondary flex items-center justify-center text-primary mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Award size={32} />
              </div>
              <h4 className="font-heading text-xl font-semibold text-text-primary mb-4">Quality Promise</h4>
              <p className="text-text-secondary leading-relaxed">We guarantee 100% authentic fabrics and provide handloom certifications for every premium piece in our collection.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
