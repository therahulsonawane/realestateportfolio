import React from 'react';
import { Target, Cpu, TrendingUp, CheckCircle, ShieldCheck, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutSection() {
  const advantages = [
    {
      icon: <Target className="w-5 h-5 text-brand-emerald" />,
      title: "ROI-First Marketing Architecture",
      desc: "I don't focus on vanity metrics like 'Impressions' or 'Clicks'. Every metric in my campaigns is tracked down to the physical site visit and closed inventory unit."
    },
    {
      icon: <Cpu className="w-5 h-5 text-brand-emerald" />,
      title: "Automation & API Specialization",
      desc: "Unified marketing operations. By building custom WhatsApp API triggers and integrating them with active developer CRMs, we minimize lead leakage to near zero."
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-brand-emerald" />,
      title: "Real Estate Niche Authority",
      desc: "Having managed over ₹10Cr+ in ad spend specifically for luxury residential projects, mid-income layouts, and developers, I know exactly what property buyers respond to."
    }
  ];

  return (
    <section id="about" className="relative py-28 bg-[#040406] overflow-hidden border-t border-dark-800">
      <div className="absolute top-[20%] left-[-10%] radial-glow-gold"></div>
      <div className="absolute bottom-[20%] right-[-10%] radial-glow"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Text Details (7 columns) */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>The Lead Specialist</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Engineered Customer Acquisition for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald-light to-emerald-300">Property Developers</span>
          </h2>

          <p className="text-dark-400 text-base leading-relaxed mb-6">
            I am Rahul Sonawane, a performance marketer and lead automation specialist. I do not design simple portfolios, write aesthetic blogs, or manage social media pages. 
          </p>

          <p className="text-dark-400 text-base leading-relaxed mb-10">
            Instead, I build customer acquisition machines. I combine high-conversion social/search advertising campaigns with WhatsApp API chat bots to capture, pre-screen, and qualify property buyers—delivering high-intent site visits straight to your pre-sales desks.
          </p>

          {/* Advantages Grid list */}
          <div className="space-y-6">
            {advantages.map((adv) => (
              <div key={adv.title} className="flex gap-4 p-4 rounded-xl bg-dark-900 border border-dark-850 hover:border-dark-800 transition-colors duration-300">
                <div className="w-10 h-10 rounded-lg bg-dark-950 border border-dark-800 flex items-center justify-center flex-shrink-0">
                  {adv.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1.5">{adv.title}</h3>
                  <p className="text-dark-400 text-xs sm:text-sm leading-relaxed">{adv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Luxury signed Bio Card (5 columns) */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <div className="w-full max-w-[380px] bg-dark-900 border border-dark-800 rounded-2xl p-6 glass-panel relative overflow-hidden flex flex-col justify-between">
            {/* Visual design element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-emerald/5 rounded-full filter blur-xl"></div>
            
            <div>
              {/* Photo placeholder with modern glow container */}
              <div className="relative w-full aspect-square rounded-xl bg-dark-950 border border-dark-800 overflow-hidden mb-6 flex flex-col items-center justify-center text-center p-6 group">
                {/* Visual Camera/Identity Placeholder */}
                <div className="w-20 h-20 rounded-full bg-brand-emerald/5 border border-brand-emerald/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                  <Cpu className="w-8 h-8 text-brand-emerald" />
                </div>
                <div className="font-extrabold text-white text-lg tracking-wide mb-1">Rahul Sonawane</div>
                <div className="text-[10px] text-brand-emerald-light uppercase font-bold tracking-widest mb-3">Lead System Engineer</div>
                <p className="text-xs text-dark-400 max-w-[240px] leading-relaxed">
                  "I construct digital acquisition funnels that convert raw internet traffic into verified, qualified site visits for residential projects."
                </p>
              </div>

              {/* Core Attributes */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-dark-850">
                  <span className="text-dark-400 font-semibold">Specialization:</span>
                  <span className="text-white font-bold">Real Estate B2B Funnels</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-dark-850">
                  <span className="text-dark-400 font-semibold">Managed Ads:</span>
                  <span className="text-white font-bold">₹10 Crore+</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1.5">
                  <span className="text-dark-400 font-semibold">Verified CPL:</span>
                  <span className="text-brand-emerald-light font-bold">₹500 - ₹800 average</span>
                </div>
              </div>
            </div>

            {/* Social Connect Triggers */}
            <div className="flex gap-3 pt-4 border-t border-dark-800">
              <a
                href="mailto:rahulsonawane.marketing@gmail.com"
                className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-lg bg-dark-950 border border-dark-800 hover:border-dark-700 hover:text-white transition-all duration-200 text-xs font-bold text-dark-400"
              >
                <Mail className="w-4 h-4 text-brand-emerald" />
                <span>Email Rahul</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-2.5 rounded-lg bg-dark-950 border border-dark-800 hover:border-dark-700 hover:text-white transition-all duration-200 text-dark-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-brand-emerald">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
