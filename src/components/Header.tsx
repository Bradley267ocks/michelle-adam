/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Women', 'Men', 'Editorial', 'Journal', 'Contact'];

  return (
    <header 
      className={`fixed top-0 left-0 w-full h-[80px] z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-ivory/95 backdrop-blur-md border-matte-black/5' 
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="container-custom h-full flex items-center justify-between">
        {/* Left Nav (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.slice(0, 3).map((item) => (
            <a 
              key={item} 
              href="#" 
              className="text-[12px] uppercase tracking-[0.2em] font-medium hover:text-soft-gold transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Logo */}
        <div className="flex flex-col items-center">
          <span className="text-[20px] lg:text-[24px] tracking-[0.4em] font-serif font-medium uppercase text-matte-black">
            MICHELLE ADAM
          </span>
        </div>

        {/* Right Nav + Icons */}
        <div className="flex items-center gap-4 lg:gap-8">
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.slice(3).map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-[12px] uppercase tracking-[0.2em] font-medium hover:text-soft-gold transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          
          <div className="flex items-center gap-4 lg:gap-6">
            <button className="hover:text-soft-gold transition-colors"><Search size={18} strokeWidth={1.5} /></button>
            <button className="hover:text-soft-gold transition-colors"><Heart size={18} strokeWidth={1.5} /></button>
            <button className="relative hover:text-soft-gold transition-colors">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-soft-gold text-[8px] text-white">
                0
              </span>
            </button>
            <button className="lg:hidden hover:text-soft-gold transition-colors"><Menu size={20} strokeWidth={1.5} /></button>
          </div>
        </div>
      </div>
    </header>
  );
}
