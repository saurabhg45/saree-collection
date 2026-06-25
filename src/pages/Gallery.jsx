import React from 'react';
import { FaInstagram } from 'react-icons/fa';
import Button from '../components/Button';

const GALLERY_IMAGES = [
  { id: 1, src: 'https://images.unsplash.com/photo-1583391733959-b158b9979d81?auto=format&fit=crop&q=80', span: 'md:col-span-1 md:row-span-2' },
  { id: 2, src: 'https://images.unsplash.com/photo-1585914924626-15adac1e6402?auto=format&fit=crop&q=80', span: 'md:col-span-1 md:row-span-1' },
  { id: 3, src: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80', span: 'md:col-span-1 md:row-span-1' },
  { id: 4, src: 'https://images.unsplash.com/photo-1610189013217-48f541f531d0?auto=format&fit=crop&q=80', span: 'md:col-span-1 md:row-span-1' },
  { id: 5, src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80', span: 'md:col-span-2 md:row-span-1' },
  { id: 6, src: 'https://images.unsplash.com/photo-1583391733975-31c3b1ea048d?auto=format&fit=crop&q=80', span: 'md:col-span-1 md:row-span-1' },
];

const Gallery = () => {
  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading text-text-primary mb-4">Saree Showcase</h1>
          <p className="text-text-secondary text-lg mb-8">A visual journey through our finest drapes and customer moments.</p>
          <div className="flex justify-center">
            <Button variant="outline" className="flex items-center justify-center border-primary text-primary hover:bg-primary hover:text-white rounded-full !py-3 !px-6 shadow-sm">
              <FaInstagram size={18} className="mr-2" />
              Follow us @saree_collection
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          {GALLERY_IMAGES.map((img) => (
            <div 
              key={img.id} 
              className={`group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 bg-bg-secondary ${img.span}`}
            >
              <img 
                src={img.src} 
                alt={`Gallery Image ${img.id}`} 
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <FaInstagram size={36} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button variant="secondary" className="!px-10 uppercase tracking-wider text-sm shadow-sm">Load More</Button>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
