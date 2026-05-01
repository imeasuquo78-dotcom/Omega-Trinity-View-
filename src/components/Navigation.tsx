/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="group flex flex-col leading-none">
          <span className={`text-2xl font-display font-bold tracking-[0.15em] transition-colors ${scrolled ? "text-primary" : "text-white"}`}>
            ΩMEGA <span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-8">TRINITY</span>
          </span>
          <span className={`text-[0.6rem] uppercase tracking-[0.6em] mt-1 font-semibold transition-opacity ${scrolled ? "text-primary/40" : "text-white/40"}`}>
            Architectural Excellence
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-xs uppercase tracking-[0.2em] font-display font-medium transition-colors hover:text-accent ${scrolled ? "text-primary" : "text-white"}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className={`px-6 py-2.5 rounded-full font-display text-xs tracking-widest uppercase transition-all ${scrolled ? "bg-primary text-white hover:bg-accent" : "bg-white text-primary hover:bg-accent hover:text-white"}`}>
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={scrolled ? "text-primary" : "text-white"} />
          ) : (
            <Menu className={scrolled ? "text-primary" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl py-8 flex flex-col items-center gap-6 md:hidden border-t"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest font-display font-semibold text-primary"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 px-10 py-4 bg-accent text-white rounded-full font-display text-xs tracking-widest uppercase"
            >
              Book Consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-primary text-white py-16 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-full lg:col-span-1">
          <h3 className="text-4xl font-display font-black leading-none tracking-tighter mb-6 flex flex-col">
            <span className="text-white">ΩMEGA</span>
            <span className="text-accent underline underline-offset-4 decoration-2">TRINITY</span>
            <span className="text-white/60 text-lg font-serif italic tracking-normal">View</span>
          </h3>
          <p className="text-white/40 text-xs uppercase tracking-widest leading-relaxed max-w-xs font-semibold">
            Leading the way in professional real estate and construction.
          </p>
        </div>
        
        <div>
          <h4 className="font-display font-semibold text-xs tracking-widest uppercase mb-6 text-white/40">Navigation</h4>
          <ul className="space-y-4 text-sm font-light">
            <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
            <li><a href="#projects" className="hover:text-accent transition-colors">Projects</a></li>
            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-display font-semibold text-xs tracking-widest uppercase mb-6 text-white/40">Company</h4>
          <ul className="space-y-4 text-sm font-light">
            <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Investment FAQ</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-display font-semibold text-xs tracking-widest uppercase mb-6 text-white/40">Newsletter</h4>
          <p className="text-xs text-white/40 mb-4 tracking-wider">Stay updated with our latest investment opportunities.</p>
          <div className="flex bg-white/5 rounded-full p-1 focus-within:ring-1 focus-within:ring-white/20 transition-all">
            <input type="email" placeholder="Email Address" className="bg-transparent border-none focus:ring-0 text-sm px-4 py-2 w-full outline-none" />
            <button className="bg-white text-primary px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors">JOIN</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-display tracking-widest text-white/30 uppercase font-medium">
        <p>© 2026 Omega Trinity View. All rights reserved.</p>
        <p>Built with excellence for secure futures.</p>
      </div>
    </footer>
  );
};
