/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Editorial() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={containerRef} className="relative w-full h-[80vh] overflow-hidden flex items-center justify-center bg-matte-black">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[120%]"
      >
        <img 
          src="/src/assets/images/luxury_editorial_1781112051250.png" 
          alt="Luxury Editorial"
          className="w-full h-full object-cover opacity-70"
        />
      </motion.div>

      <div className="absolute inset-0 bg-matte-black/20" />

      <div className="container-custom relative z-10 text-center">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-ivory text-[12px] uppercase tracking-[0.6em] font-medium block mb-8"
        >
          The Editorial
        </motion.span>
        
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-[32px] md:text-[48px] lg:text-[62px] font-serif text-ivory leading-tight italic max-w-[900px] mx-auto mb-12"
        >
          "Luxury isn’t worn. It’s embodied."
        </motion.blockquote>

        <motion.button 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="luxury-button border-ivory text-ivory hover:bg-ivory hover:text-matte-black"
        >
          View The Campaign
        </motion.button>
      </div>
    </section>
  );
}
