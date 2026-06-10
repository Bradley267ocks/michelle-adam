/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function MoreThanFashion() {
  const categories = [
    { title: 'Style Journal', image: 'https://i.ibb.co/8nGwM80R/Gemini-Generated-Image-op6icyop6icyop6i-4-books-and-sun-glasses.png', span: 'col-span-2 row-span-1' },
    { title: 'Grooming', image: 'https://i.ibb.co/n8bmbJTr/Screenshot-20260610-205422-Gallery-adam.png', span: 'col-span-1 row-span-1' },
    { title: 'Beauty', image: 'https://i.ibb.co/yFvJGF0c/1781118443057-oil.png', span: 'col-span-1 row-span-2' },
    { title: 'Fragrance', image: 'https://i.ibb.co/hxCqSmzM/Gemini-Generated-Image-op6icyop6icyop6i-3-Fragrance.png', span: 'col-span-2 row-span-1' },
    { title: 'Luxury Lifestyle', image: 'https://i.ibb.co/3y86kmsM/1781118434510-whatches.png', span: 'col-span-1 row-span-1' },
  ];

  return (
    <section className="py-section-mobile md:py-section-tablet lg:py-section-desktop">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-[12px] uppercase tracking-[0.4em] text-soft-gold font-medium mb-4 block">World of Michelle Adam</span>
          <h2 className="text-[32px] md:text-[42px] font-serif text-matte-black">More Than Fashion</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[900px]">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`relative overflow-hidden group cursor-pointer ${cat.span}`}
            >
              <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-105">
                <img src={cat.image} alt={cat.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="absolute inset-0 bg-matte-black/20 group-hover:bg-matte-black/10 transition-colors" />
              
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center">
                <h3 className="text-white text-[20px] lg:text-[24px] font-serif mb-4 tracking-wider italic">{cat.title}</h3>
                <div className="luxury-button border-white text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 scale-90">
                  Read More
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
