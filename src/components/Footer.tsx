/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Instagram, Twitter, Facebook, PlayCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-matte-black text-ivory py-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Brand Info */}
          <div className="lg:pr-12">
            <h2 className="text-[22px] tracking-[0.4em] font-serif font-medium uppercase mb-8">MICHELLE ADAM</h2>
            <p className="text-[14px] text-ivory/50 leading-relaxed font-light mb-8">
              Redefining contemporary luxury through architectural precision and emotional depth. A global house for the modern aesthetic.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-soft-gold transition-colors"><Instagram size={20} strokeWidth={1} /></a>
              <a href="#" className="hover:text-soft-gold transition-colors"><Twitter size={20} strokeWidth={1} /></a>
              <a href="#" className="hover:text-soft-gold transition-colors"><Facebook size={20} strokeWidth={1} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:pl-8">
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-medium text-soft-gold mb-12">Shop Divisions</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Michelle Crawford</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Adam Noir</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Luxury Essentials</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">The Accessories Edit</a></li>
            </ul>
          </div>

          {/* House Info */}
          <div className="md:pl-8">
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-medium text-soft-gold mb-12">The House</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Our Story</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">The Editorial</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Sustainability</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Global Presence</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Careers</a></li>
            </ul>
          </div>

          {/* Client Service */}
          <div className="md:pl-8">
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-medium text-soft-gold mb-12">Client Service</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Contact Us</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Shipping & Returns</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Track Order</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Bespoke Services</a></li>
              <li><a href="#" className="text-[13px] hover:text-soft-gold transition-all tracking-wider font-light">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] text-ivory/30 tracking-[0.2em] uppercase">
            © {currentYear} Michelle Adam International S.A. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[11px] text-ivory/30 tracking-[0.2em] uppercase">
            <button className="hover:text-ivory transition-colors">United States / EN</button>
            <button className="hover:text-ivory transition-colors">Legal Mentions</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
