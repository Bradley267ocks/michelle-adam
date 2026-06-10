/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="hero" className="relative w-full h-[100vh] flex flex-col md:flex-row overflow-hidden bg-matte-black">
      {/* Left Division: Michelle Crawford */}
      <div className="relative w-full md:w-1/2 h-full group cursor-pointer overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://i.ibb.co/1WxRtMP/1781117612153-Michelle.png"
          alt="Michelle Crawford - Womenswear"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-matte-black/35 transition-opacity duration-700 group-hover:bg-matte-black/25" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center"
          >
            <span className="text-[12px] uppercase tracking-[0.3em] font-medium mb-4 block">Michelle Crawford</span>
            <button className="luxury-button border-white text-white hover:bg-white hover:text-matte-black">
              Shop Women
            </button>
          </motion.div>
        </div>
      </div>

      {/* Right Division: Adam Noir */}
      <div className="relative w-full md:w-1/2 h-full group cursor-pointer overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://i.ibb.co/n8bmbJTr/Screenshot-20260610-205422-Gallery-adam.png"
          alt="Adam Noir - Menswear"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-matte-black/35 transition-opacity duration-700 group-hover:bg-matte-black/25" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-center"
          >
            <span className="text-[12px] uppercase tracking-[0.3em] font-medium mb-4 block">Adam Noir</span>
            <button className="luxury-button border-white text-white hover:bg-white hover:text-matte-black">
              Shop Men
            </button>
          </motion.div>
        </div>
      </div>

      {/* Center Text Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full max-w-[800px] text-center px-6 z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-[42px] md:text-[52px] lg:text-[72px] text-white font-serif leading-tight mb-6"
        >
          Modern Luxury.<br />Timeless Presence.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="text-white/80 text-[16px] md:text-[18px] tracking-wide font-light max-w-[500px] mx-auto"
        >
          A contemporary fashion house uniting feminine sophistication and masculine authority.
        </motion.p>
      </div>
    </section>
  );
}
