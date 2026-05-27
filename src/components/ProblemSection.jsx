import React from 'react';
import { AlertCircle, Target, Clock, Home, Trash2, ArrowUpRight, Zap, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProblemSection() {
  const problems = [
    {
      id: 'p1',
      icon: <Trash2 className="w-5 h-5 text-red-400" />,
      title: "Low-Quality \"Junk\" Leads",
      pain: "Sales teams waste 80% of their working hours calling fake numbers, students, or unqualified inquiries who have no buying capacity.",
      solution: "Multi-step automated lead screening & verification systems that qualify intent BEFORE your sales team ever receives a contact.",
      metric: "-80% Wasted Sales Time"
    },
    {
      id: 'p2',
      icon: <TrendingDown className="w-5 h-5 text-red-400" />,
      title: "Skyrocketing CPL (Cost Per Lead)",
      pain: "Generic marketing agencies run basic lead-form ads with broad targeting, causing ad costs to spike while lead intent remains extremely low.",
      solution: "High-intent landing pages, custom conversions tracking, and strict exclusion lists that target qualified residential/luxury buyers only.",
      metric: "Up to 50% CPL Reduction"
    },
    {
      id: 'p3',
      icon: <Clock className="w-5 h-5 text-red-400" />,
      title: "Slow \"Cold\" Follow-Up",
      pain: "A lead registers but is contacted hours or days later. By then, their interest has frozen and they have already moved on to competitors.",
      solution: "Instant 24/7 WhatsApp API bots that initiate conversation within 30 seconds of lead capture, securing interest instantly.",
      metric: "<30s Response Time"
    },
    {
      id: 'p4',
      icon: <Home className="w-5 h-5 text-red-400" />,
      title: "Low Site Visit Conversions",
      pain: "Developers get hundreds of raw leads, but only a tiny fraction book site visits because leads are never nurtured or warmed up properly.",
      solution: "Automated WhatsApp sequences containing site visit video walkthroughs, location brochures, and calendar scheduling widgets.",
      metric: "4.8x Confirmed Site Visits"
    },
    {
      id: 'p5',
      icon: <AlertCircle className="w-5 h-5 text-red-400" />,
      title: "Wasted & Bleeding Ad Budgets",
      pain: "Builders allocate huge advertising budgets to Facebook, Instagram, and Google, yet have zero visibility on which ads actually generate revenue.",
      solution: "End-to-end CRM integration that links closed property bookings directly back to specific ad campaigns for pixel optimization.",
      metric: "100% Attribution Transparency"
    }
  ];

  return (
    <section id="problems" className="relative py-28 bg-[#040406] overflow-hidden border-t border-dark-800">
      <div className="absolute top-[20%] right-[-10%] radial-glow"></div>
      <div className="absolute bottom-[10%] left-[-10%] radial-glow-gold"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 text-xs font-bold text-red-400 uppercase tracking-wider mb-4">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Real Estate Ad Leakage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Why Standard Real Estate Advertising <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-amber-500">Bleeds Cash</span> Without Generating Site Visits
          </h2>
          <p className="text-dark-400 text-lg font-normal leading-relaxed max-w-2xl">
            Most developers hire generic marketing agencies that focus on "cost per lead" instead of "site visits." The result? High volume of junk leads that frustrate your sales team.
          </p>
        </div>

        {/* Problems Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.slice(0, 3).map((prob, idx) => (
            <motion.div
              key={prob.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-dark-900 border border-dark-800 hover:border-red-500/30 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(239,68,68,0.05)] flex flex-col justify-between"
            >
              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-red-500/5 border border-red-500/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    {prob.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-wide">{prob.title}</h3>
                </div>

                {/* The Problem */}
                <div className="mb-6">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-red-400 block mb-2">The Leakage</span>
                  <p className="text-dark-400 text-sm leading-relaxed">{prob.pain}</p>
                </div>
              </div>

              {/* The System Solution */}
              <div className="pt-6 border-t border-dark-800/80">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-emerald-light block mb-2 flex items-center gap-1.5">
                  <Zap className="w-3 h-3 fill-brand-emerald/10" />
                  <span>The System Fix</span>
                </span>
                <p className="text-white text-sm leading-relaxed mb-4">{prob.solution}</p>
                <div className="inline-flex items-center px-3 py-1 rounded bg-brand-emerald/5 border border-brand-emerald/20 text-brand-emerald-light font-bold text-xs">
                  {prob.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Dual Large Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {problems.slice(3, 5).map((prob, idx) => (
            <motion.div
              key={prob.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 md:p-8 rounded-2xl bg-dark-900 border border-dark-800 hover:border-red-500/30 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(239,68,68,0.05)] flex flex-col md:flex-row gap-6 justify-between items-stretch"
            >
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-red-500/5 border border-red-500/20 flex items-center justify-center">
                      {prob.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-wide">{prob.title}</h3>
                  </div>
                  <div className="mb-6 md:mb-0">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-red-400 block mb-2">The Leakage</span>
                    <p className="text-dark-400 text-sm leading-relaxed max-w-md">{prob.pain}</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 pt-6 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-dark-800 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-emerald-light block mb-2 flex items-center gap-1.5">
                    <Zap className="w-3 h-3 fill-brand-emerald/10" />
                    <span>The System Fix</span>
                  </span>
                  <p className="text-white text-sm leading-relaxed mb-4">{prob.solution}</p>
                </div>
                <div className="inline-flex self-start items-center px-3 py-1 rounded bg-brand-emerald/5 border border-brand-emerald/20 text-brand-emerald-light font-bold text-xs mt-2">
                  {prob.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
