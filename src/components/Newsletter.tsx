/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-section-mobile md:py-section-tablet lg:py-section-desktop bg-matte-black text-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="max-w-[1000px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-soft-gold text-[12px] uppercase tracking-[0.4em] font-medium block mb-6">Invitations</span>
            <h2 className="text-[32px] md:text-[42px] font-serif mb-6">Join The Inner Circle</h2>
            <p className="text-ivory/60 text-[16px] md:text-[18px] max-w-[600px] mx-auto mb-12 font-light leading-relaxed">
              Receive exclusive releases, luxury editorials, and private offers available only to our loyal members.
            </p>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-[600px] mx-auto flex flex-col md:flex-row gap-4"
          >
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="flex-grow h-[56px] bg-white/5 border border-white/10 px-6 text-[12px] tracking-widest focus:outline-none focus:border-soft-gold transition-colors"
            />
            <button 
              type="submit" 
              className="luxury-button-gold bg-soft-gold text-white h-[56px] hover:bg-ivory hover:text-matte-black hover:border-ivory"
            >
              Subscribe
            </button>
          </motion.form>
          
          <p className="mt-8 text-[11px] text-white/30 tracking-widest uppercase">
            By subscribing you agree to our Privacy Policy
          </p>
        </div>
      </div>
      
      {/* Decorative Accents */}
      <div className="absolute -top-24 -right-24 h-64 w-64 border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 h-48 w-48 border border-white/5 rounded-full pointer-events-none" />
    </section>
  );
}
