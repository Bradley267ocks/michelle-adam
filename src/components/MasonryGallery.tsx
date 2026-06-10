/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function MasonryGallery() {
  const socialImages = [
    { url: 'https://i.ibb.co/1WxRtMP/1781117612153-Michelle.png', span: 'col-span-1 row-span-1' },
    { url: 'https://i.ibb.co/n8bmbJTr/Screenshot-20260610-205422-Gallery-adam.png', span: 'col-span-1 row-span-2' },
    { url: 'https://i.ibb.co/v6SgVp3p/1781118448011.png', span: 'col-span-2 row-span-1' },
    { url: 'https://i.ibb.co/LhBX8yVg/1781118438993-hand-bag-and-jewelery.png', span: 'col-span-1 row-span-1' },
    { url: 'https://i.ibb.co/3y86kmsM/1781118434510-whatches.png', span: 'col-span-1 row-span-2' },
    { url: 'https://i.ibb.co/hxCqSmzM/Gemini-Generated-Image-op6icyop6icyop6i-3-Fragrance.png', span: 'col-span-1 row-span-1' },
  ];

  return (
    <section className="py-section-mobile md:py-section-tablet lg:py-section-desktop bg-ivory">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 gap-6">
          <h2 className="text-[32px] md:text-[42px] font-serif text-matte-black">The Michelle Adam World</h2>
          <p className="text-[14px] text-gray-500 uppercase tracking-[0.2em] font-medium border-b border-gray-300 pb-1">@MichelleAdamOfficial</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {socialImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              className={`relative overflow-hidden group cursor-pointer aspect-square md:aspect-auto ${img.span} min-h-[300px] md:h-auto`}
            >
              <img 
                src={img.url} 
                alt="Social Feed" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-matte-black/0 group-hover:bg-matte-black/20 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="text-white text-[10px] uppercase tracking-widest border border-white px-4 py-2">View Post</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
