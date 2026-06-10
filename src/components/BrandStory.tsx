/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function BrandStory() {
  return (
    <section className="py-section-mobile md:py-section-tablet lg:py-section-desktop bg-ivory">
      <div className="container-custom">
        <div className="max-w-[700px] mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[12px] uppercase tracking-[0.4em] text-soft-gold font-medium mb-10"
          >
            The House of Michelle Adam
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[28px] md:text-[36px] lg:text-[42px] font-serif leading-[1.3] text-matte-black mb-12"
          >
            Michelle Adam is a modern luxury fashion house redefining contemporary style through timeless elegance, elevated essentials, and editorial storytelling.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-[1px] w-20 bg-soft-gold mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
