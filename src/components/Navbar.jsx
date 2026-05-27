import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Problems', href: '#problems' },
    { name: 'The Funnel', href: '#funnel' },
    { name: 'Case Study', href: '#case-study' },
    { name: 'Services', href: '#services' },
    { name: 'ROI Calculator', href: '#roi-calculator' },
    { name: 'Testimonials', href: '#testimonials' }
  ];

  const whatsappUrl = "https://wa.me/919876543210?text=Hi%20Rahul,%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20generating%20high-intent%20property%20leads%20for%20my%20real%20estate%2520business.";

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-4 glass-panel border-b border-dark-800 shadow-xl' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex flex-col">
          <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
            Rahul Sonawane
            <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-emerald-light">
            Real Estate Lead Specialist
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-dark-400 hover:text-white transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-emerald hover:bg-brand-emerald-dark transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] group overflow-hidden"
          >
            {/* Gloss Shimmer Effect */}
            <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:animate-shimmer" />
            <MessageSquare className="w-4 h-4 fill-white/10" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg text-white hover:bg-dark-900 border border-transparent hover:border-dark-800 transition-all duration-200"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-dark-950 border-b border-dark-800 glass-panel"
          >
            <div className="px-6 py-6 flex flex-col gap-5 max-w-7xl mx-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-semibold text-dark-400 hover:text-white py-1 transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <div className="h-px bg-dark-800 my-2" />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full text-center flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-brand-emerald hover:bg-brand-emerald-dark transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
              >
                <MessageSquare className="w-5 h-5 fill-white/10" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
