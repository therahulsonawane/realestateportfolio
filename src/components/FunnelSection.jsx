import React, { useState } from 'react';
import { Target, LayoutTemplate, MessageSquare, ShieldAlert, BadgeCheck, ClipboardCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FunnelSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      icon: <Target className="w-6 h-6 text-brand-emerald" />,
      title: "1. Ads Traffic (Meta & Google)",
      desc: "Surgical, hyper-targeted ad campaigns running on Facebook, Instagram, and Google Search. Built explicitly for property buyers with tailored demographics and exclusion filters.",
      metric: "₹10Cr+ Ad Playbook Proof",
      highlight: "Excludes brokers & low-intent clicks"
    },
    {
      id: 1,
      icon: <LayoutTemplate className="w-6 h-6 text-brand-emerald" />,
      title: "2. Intent Landing Page",
      desc: "Instead of raw lead forms, traffic lands on speed-optimized, premium property-specific layouts focused on layout plans, configuration, and unit availability.",
      metric: "18% Avg. Conversion Rate",
      highlight: "Visual brochure downloads"
    },
    {
      id: 2,
      icon: <MessageSquare className="w-6 h-6 text-brand-emerald" />,
      title: "3. 30s WhatsApp Automation",
      desc: "No hours of waiting. The moment a lead is captured, Rahul's WhatsApp API bot initiates contact within 30 seconds to greet them with the property brochure.",
      metric: "98% Message Open Rate",
      highlight: "Instant, customized greetings"
    },
    {
      id: 3,
      icon: <ClipboardCheck className="w-6 h-6 text-brand-emerald" />,
      title: "4. Smart Qualification CRM",
      desc: "The bot automatically interviews the lead about their budget range, preferred configuration (e.g. 2BHK/3BHK), buying timeline, and checks if phone is active.",
      metric: "60% Leads Verified",
      highlight: "Unqualified leads flagged automatically"
    },
    {
      id: 4,
      icon: <BadgeCheck className="w-6 h-6 text-brand-emerald animate-pulse" />,
      title: "5. Sales Site Visit Scheduled",
      desc: "Qualified, high-intent leads are automatically prompted to select a date/time for a VIP project site visit. Seamless scheduling is pushed straight to your sales team's mobile CRM.",
      metric: "4.8x Booking Multiplication",
      highlight: "Sales-ready leads only"
    }
  ];

  return (
    <section id="funnel" className="relative py-28 bg-dark-950 overflow-hidden border-t border-dark-800">
      {/* Glow Effects */}
      <div className="absolute top-[20%] left-[-10%] radial-glow"></div>
      <div className="absolute bottom-[20%] right-[-10%] radial-glow-gold"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-4">
            <BadgeCheck className="w-3.5 h-3.5" />
            <span>The Automated Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            The High-Intent Real Estate Lead Funnel
          </h2>
          <p className="text-dark-400 text-lg font-normal leading-relaxed">
            See exactly how our automated system filters out looky-loos and only delivers high-value buyers directly to your sales desk.
          </p>
        </div>

        {/* Funnel Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Columns: Interactive Interactive Funnel Diagram */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Visual Funnel Stack */}
            <div className="w-full max-w-[340px] flex flex-col gap-3 relative">
              
              {/* Overlay animated lead flow path */}
              <div className="absolute top-8 bottom-8 left-[50%] -translate-x-[50%] w-[2px] z-0 pointer-events-none hidden sm:block">
                <svg className="w-full h-full" style={{ overflow: 'visible' }}>
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="100%"
                    stroke="rgba(16, 185, 129, 0.15)"
                    strokeWidth="2"
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="100%"
                    stroke="#10b981"
                    strokeWidth="2"
                    className="animate-flow"
                  />
                </svg>
              </div>

              {/* Steps Layers */}
              {steps.map((step) => {
                const isActive = activeStep === step.id;
                
                // Funnel Layer Width modifiers to create funnel shape
                const widthStyles = [
                  'w-full',
                  'w-[92%] self-center',
                  'w-[84%] self-center',
                  'w-[76%] self-center',
                  'w-[68%] self-center',
                ];

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className={`${widthStyles[step.id]} ${
                      isActive 
                        ? 'bg-brand-emerald text-white border-brand-emerald shadow-[0_0_25px_rgba(16,185,129,0.35)] scale-[1.02]' 
                        : 'bg-dark-900 text-dark-400 border-dark-800 hover:border-dark-700 hover:text-white'
                    } border p-4 rounded-xl flex items-center gap-4 transition-all duration-300 relative z-10 cursor-pointer text-left`}
                  >
                    <div className={`p-2.5 rounded-lg ${
                      isActive ? 'bg-white/20 text-white' : 'bg-dark-950 text-brand-emerald'
                    } transition-colors duration-300`}>
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-extrabold text-sm sm:text-base leading-tight">
                        {step.title.split('. ')[1]}
                      </div>
                      <div className={`text-[10px] font-bold tracking-wider uppercase mt-1 ${
                        isActive ? 'text-white/80' : 'text-brand-emerald-light'
                      }`}>
                        {step.metric}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            
            <div className="text-xs text-dark-400 mt-6 font-semibold uppercase tracking-widest text-center">
              💡 Click any funnel layer to see how it works
            </div>
          </div>

          {/* Right Columns: Funnel Step Detail Card */}
          <div className="lg:col-span-7">
            <div className="bg-dark-900 border border-dark-800 rounded-2xl p-8 relative overflow-hidden glass-panel min-h-[340px] flex flex-col justify-between">
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-emerald/5 rounded-full filter blur-2xl"></div>

              <div>
                {/* Active Indicator Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald-light text-xs font-bold uppercase tracking-wider mb-6">
                  <span>FUNNEL STAGE 0{steps[activeStep].id + 1}</span>
                </div>

                {/* Step Title */}
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
                  {steps[activeStep].title}
                </h3>

                {/* Description */}
                <p className="text-dark-400 text-base leading-relaxed mb-6">
                  {steps[activeStep].desc}
                </p>
              </div>

              {/* Highlight Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-dark-800/80">
                <div className="p-3.5 rounded-lg bg-dark-950 border border-dark-800">
                  <span className="text-[10px] font-bold text-dark-400 uppercase tracking-widest block mb-1">
                    System Metric Focus
                  </span>
                  <span className="text-base font-extrabold text-white">
                    {steps[activeStep].metric}
                  </span>
                </div>
                <div className="p-3.5 rounded-lg bg-dark-950 border border-dark-800">
                  <span className="text-[10px] font-bold text-dark-400 uppercase tracking-widest block mb-1">
                    Core Advantage
                  </span>
                  <span className="text-base font-extrabold text-brand-emerald-light">
                    {steps[activeStep].highlight}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
