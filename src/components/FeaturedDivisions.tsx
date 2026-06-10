/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function FeaturedDivisions() {
  const divisions = [
    {
      id: 'mc',
      title: 'MICHELLE CRAWFORD',
      subtitle: 'Luxury Womenswear',
      cta: 'Explore Women',
      image: 'https://i.ibb.co/1WxRtMP/1781117612153-Michelle.png',
      bgColor: 'bg-sand-beige/10',
      textColor: 'text-matte-black'
    },
    {
      id: 'an',
      title: 'ADAM NOIR',
      subtitle: 'Modern Menswear',
      cta: 'Explore Men',
      image: 'https://i.ibb.co/n8bmbJTr/Screenshot-20260610-205422-Gallery-adam.png',
      bgColor: 'bg-charcoal',
      textColor: 'text-white'
    }
  ];

  return (
    <section className="py-section-mobile md:py-section-tablet lg:py-section-desktop">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {divisions.map((div, index) => (
            <motion.div 
              key={div.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className={`relative h-[650px] overflow-hidden group cursor-pointer ${div.bgColor}`}
            >
              <div className="absolute inset-0 overflow-hidden">
                <img 
                  src={div.image} 
                  alt={div.title}
                  className="w-full h-full object-cover grayscale-[20%] transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pt-[40%] px-12 pb-16 flex flex-col justify-end items-center text-center">
                <h3 className="text-white text-[24px] lg:text-[32px] font-serif tracking-[0.1em] mb-2">
                  {div.title}
                </h3>
                <p className="text-white/80 text-[14px] uppercase tracking-[0.3em] font-light mb-8 italic">
                  {div.subtitle}
                </p>
                
                <div className="relative overflow-hidden group/btn">
                  <span className="text-white text-[12px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 group-hover/btn:text-soft-gold">
                    {div.cta}
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-soft-gold transition-all duration-500 group-hover/btn:w-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
