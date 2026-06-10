/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Product } from '../types';

export default function NewArrivals() {
  const products: Product[] = [
    {
      id: '1',
      title: 'Silk Evening Gown',
      price: '$2,450',
      image: 'https://i.ibb.co/1WxRtMP/1781117612153-Michelle.png',
      category: 'Dresses'
    },
    {
      id: '2',
      title: 'Signature Wool Blazer',
      price: '$1,890',
      image: 'https://i.ibb.co/MDnSkR5k/Gemini-Generated-Image-op6icyop6icyop6i-1-Jackets.png',
      category: 'Jackets'
    },
    {
      id: '3',
      title: 'Pointed Cap-Toe Oxford',
      price: '$1,100',
      image: 'https://i.ibb.co/ksGFn7bb/Gemini-Generated-Image-op6icyop6icyop6i-2-shoes.png',
      category: 'Shoes'
    },
    {
      id: '4',
      title: 'L’Essence Fragrance',
      price: '$280',
      image: 'https://i.ibb.co/hxCqSmzM/Gemini-Generated-Image-op6icyop6icyop6i-3-Fragrance.png',
      category: 'Fragrance'
    }
  ];

  return (
    <section className="py-section-mobile md:py-section-tablet lg:py-section-desktop bg-ivory">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-16 px-2">
          <div>
            <span className="text-[12px] uppercase tracking-[0.4em] text-soft-gold font-medium mb-4 block">Shop The Collection</span>
            <h2 className="text-[32px] md:text-[42px] font-serif text-matte-black">New Arrivals</h2>
          </div>
          <a href="#" className="text-[12px] uppercase tracking-[0.2em] font-medium border-b border-matte-black pb-1 mb-2 hover:text-soft-gold hover:border-soft-gold transition-all hidden md:block">
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative h-[420px] mb-6 overflow-hidden bg-white">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-matte-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Overlays */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 translate-y-10 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                  <button className="h-10 px-6 bg-white text-matte-black text-[10px] uppercase tracking-widest font-medium hover:bg-soft-gold hover:text-white transition-colors shadow-sm">
                    Quick View
                  </button>
                  <button className="h-10 px-6 bg-matte-black text-white text-[10px] uppercase tracking-widest font-medium hover:bg-soft-gold transition-colors shadow-sm">
                    Add To Cart
                  </button>
                </div>
              </div>

              <div className="text-center">
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 block">{product.category}</span>
                <h3 className="text-[16px] font-serif text-matte-black mb-1 font-medium italic group-hover:text-soft-gold transition-colors">
                  {product.title}
                </h3>
                <p className="text-[14px] text-matte-black font-light">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center md:hidden">
          <button className="luxury-button w-full">View All Arrivals</button>
        </div>
      </div>
    </section>
  );
}
