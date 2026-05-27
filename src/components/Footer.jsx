import React from 'react';
import { MessageSquare, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = "https://wa.me/919876543210?text=Hi%20Rahul,%20I%20saw%20your%2520portfolio%20and%20want%20to%20discuss%20generating%20high-intent%20property%20leads%2520for%20my%20real%20estate%20business.";

  return (
    <footer className="bg-dark-950 border-t border-dark-800/80 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Left Side: Brand and short position */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5 justify-center md:justify-start">
            Rahul Sonawane
            <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald"></span>
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-emerald-light mt-1">
            Real Estate Lead Specialist
          </span>
          <p className="text-dark-400 text-xs mt-3 max-w-xs leading-relaxed">
            Constructing optimized ads + WhatsApp automation customer acquisition funnels for developers & property builders.
          </p>
        </div>

        {/* Center/Right Side: Links and Socials */}
        <div className="flex flex-col items-center md:items-end gap-5">
          {/* Action Links */}
          <div className="flex items-center gap-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-dark-900 border border-dark-800 text-dark-400 hover:text-brand-emerald hover:border-brand-emerald/30 transition-all duration-200"
              aria-label="WhatsApp Chat"
            >
              <MessageSquare className="w-4 h-4 fill-current/10" />
            </a>
            <a
              href="mailto:rahulsonawane.marketing@gmail.com"
              className="p-2 rounded-lg bg-dark-900 border border-dark-800 text-dark-400 hover:text-brand-emerald hover:border-brand-emerald/30 transition-all duration-200"
              aria-label="Email Contact"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-dark-900 border border-dark-800 text-dark-400 hover:text-brand-emerald hover:border-brand-emerald/30 transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>

          {/* Copyright details */}
          <div className="text-right flex flex-col md:flex-row items-center md:items-end gap-1.5 md:gap-4">
            <span className="text-[11px] text-dark-400 font-medium">
              © {currentYear} Rahul Sonawane. All Rights Reserved.
            </span>
            <span className="hidden md:inline text-dark-700">•</span>
            <a
              href="#"
              className="text-[10px] uppercase font-bold text-dark-400 hover:text-white transition-colors duration-200 flex items-center gap-1"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3 text-brand-emerald" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
