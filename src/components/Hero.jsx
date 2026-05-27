import React, { useState, useEffect } from 'react';
import { MessageSquare, ArrowRight, ShieldCheck, CheckCircle2, TrendingUp, DollarSign, Users, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('meta'); // 'meta' | 'google' | 'whatsapp'
  const [campaignType, setCampaignType] = useState('rahul'); // 'generic' | 'rahul'
  const [animatedLeads, setAnimatedLeads] = useState(0);

  // Animate the lead counter in the dashboard based on campaign type
  useEffect(() => {
    const target = campaignType === 'rahul' ? 248 : 84;
    setAnimatedLeads(0);
    let start = 0;
    const duration = 800; // ms
    const increment = Math.ceil(target / (duration / 16));
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setAnimatedLeads(target);
        clearInterval(timer);
      } else {
        setAnimatedLeads(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [campaignType, activeTab]);

  const whatsappUrl = "https://wa.me/919876543210?text=Hi%20Rahul,%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20generating%20high-intent%20property%20leads%20for%20my%20real%20estate%2520business.";

  // Metric values depending on state
  const metrics = {
    meta: {
      rahul: { cpl: '₹550', conversion: '64%', spend: '₹1,36,400', visits: '24' },
      generic: { cpl: '₹1,850', conversion: '12%', spend: '₹1,55,400', visits: '4' },
    },
    google: {
      rahul: { cpl: '₹820', conversion: '58%', spend: '₹2,03,360', visits: '20' },
      generic: { cpl: '₹2,600', conversion: '18%', spend: '₹2,18,400', visits: '3' },
    },
    whatsapp: {
      rahul: { cpl: 'Automated 24/7', conversion: '88% qualified', spend: 'Instant Reply', visits: '4.8x higher response' },
      generic: { cpl: 'Manual Follow-up', conversion: '14% qualified', spend: 'Slow Reply (Avg 6h)', visits: 'High drop-offs' }
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-24 bg-dark-950 flex items-center overflow-hidden">
      {/* Background Ambience Grid and Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 z-0"></div>
      <div className="absolute top-[10%] left-[-10%] radial-glow"></div>
      <div className="absolute bottom-[20%] right-[-10%] radial-glow-gold"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 text-xs font-semibold tracking-wider text-brand-emerald-light uppercase mb-6"
          >
            <ShieldCheck className="w-4 h-4 text-brand-emerald" />
            <span>Premium Lead Systems for Developers & Builders</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
          >
            Generate <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-brand-emerald-light">High-Intent</span> Property Leads Using Ads + WhatsApp Automation
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-dark-400 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mb-8"
          >
            I help real estate builders generate qualified leads and increase site visits using targeted Meta & Google Ads, unified with automated WhatsApp qualification funnels.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-white bg-brand-emerald hover:bg-brand-emerald-dark transition-all duration-300 shadow-[0_0_25px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.45)] group relative overflow-hidden text-center"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:animate-shimmer" />
              <MessageSquare className="w-5 h-5 fill-white/10" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="#case-study"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white bg-transparent hover:bg-dark-900 border border-dark-800 hover:border-dark-700 transition-all duration-200 text-center"
            >
              <span>View Case Studies</span>
              <ArrowRight className="w-4 h-4 text-brand-emerald" />
            </a>
          </motion.div>

          {/* Social Proof metrics grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-dark-800"
          >
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">₹10Cr+</div>
              <div className="text-xs text-dark-400 font-medium uppercase tracking-wider">Ad Spend Managed</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">60%+</div>
              <div className="text-xs text-dark-400 font-medium uppercase tracking-wider">Lead Qualification</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">4.8x</div>
              <div className="text-xs text-dark-400 font-medium uppercase tracking-wider">ROI Multiplier</div>
            </div>
          </motion.div>
        </div>

        {/* Right Dashboard Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 w-full flex justify-center"
        >
          {/* Dashboard Container */}
          <div className="w-full max-w-[480px] bg-dark-900/90 rounded-2xl border border-dark-800 shadow-2xl p-6 relative overflow-hidden glass-panel">
            {/* Ambient subtle green header line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-emerald to-transparent opacity-60"></div>
            
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-dark-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-emerald animate-pulse"></div>
                <span className="text-sm font-bold text-white tracking-wide uppercase">Campaign Live Control</span>
              </div>
              <div className="text-xs text-brand-emerald-light bg-brand-emerald/10 border border-brand-emerald/20 px-2.5 py-0.5 rounded-full font-semibold">
                Real Estate Sandbox
              </div>
            </div>

            {/* Selector Channels */}
            <div className="grid grid-cols-3 gap-2 p-1 bg-dark-950 rounded-lg border border-dark-800 mb-6">
              {[
                { id: 'meta', name: 'Meta Ads' },
                { id: 'google', name: 'Google Ads' },
                { id: 'whatsapp', name: 'WhatsApp API' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 text-center text-xs font-bold rounded-md transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-dark-900 text-white border border-dark-800 shadow-md'
                      : 'text-dark-400 hover:text-white'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Engine System Switcher */}
            <div className="flex items-center justify-between p-3.5 bg-dark-950/70 border border-dark-800 rounded-xl mb-6">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-dark-400 uppercase tracking-wider mb-0.5">Marketing Engine</span>
                <span className="text-sm font-extrabold text-white">
                  {campaignType === 'rahul' ? "Rahul's Qualified Funnel" : "Standard Agency Lead Gen"}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-dark-900 border border-dark-800 p-1 rounded-lg">
                <button
                  onClick={() => setCampaignType('generic')}
                  className={`px-3 py-1.5 text-[11px] font-bold rounded-md transition-all duration-200 ${
                    campaignType === 'generic'
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                      : 'text-dark-400 hover:text-white'
                  }`}
                >
                  Generic
                </button>
                <button
                  onClick={() => setCampaignType('rahul')}
                  className={`px-3 py-1.5 text-[11px] font-bold rounded-md transition-all duration-200 ${
                    campaignType === 'rahul'
                      ? 'bg-brand-emerald/10 text-brand-emerald-light border border-brand-emerald/20 shadow-sm'
                      : 'text-dark-400 hover:text-white'
                  }`}
                >
                  Systems
                </button>
              </div>
            </div>

            {/* Campaign Core Metrics Panel */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-dark-950 border border-dark-800 relative group overflow-hidden">
                <div className="text-xs font-semibold text-dark-400 uppercase mb-1">Leads Generated</div>
                <div className="text-3xl font-extrabold text-white flex items-baseline gap-1">
                  <span>{animatedLeads}</span>
                  <span className="text-xs text-brand-emerald-light font-bold">
                    {campaignType === 'rahul' ? "+180%" : ""}
                  </span>
                </div>
                {activeTab !== 'whatsapp' && (
                  <div className="mt-2 text-[10px] font-medium text-dark-400">Total verified in CRM</div>
                )}
              </div>
              
              <div className="p-4 rounded-xl bg-dark-950 border border-dark-800">
                <div className="text-xs font-semibold text-dark-400 uppercase mb-1">
                  {activeTab === 'whatsapp' ? 'System Speed' : 'Cost Per Lead (CPL)'}
                </div>
                <div className={`text-2xl sm:text-3xl font-extrabold flex items-baseline gap-1 transition-all duration-300 ${
                  campaignType === 'rahul' ? 'text-brand-emerald-light' : 'text-red-400'
                }`}>
                  {metrics[activeTab][campaignType].cpl}
                </div>
                {activeTab !== 'whatsapp' && (
                  <div className="mt-2 text-[10px] font-medium text-dark-400">
                    {campaignType === 'rahul' ? '✓ Lowered CPL' : '✕ Elevated CPL'}
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Graph Section */}
            <div className="p-4 rounded-xl bg-dark-950 border border-dark-800 mb-6">
              <div className="flex items-center justify-between mb-3 text-xs text-dark-400">
                <span className="font-semibold uppercase tracking-wider">Lead Delivery Path</span>
                <span className={`font-bold flex items-center gap-1 ${
                  campaignType === 'rahul' ? 'text-brand-emerald-light' : 'text-red-400'
                }`}>
                  <TrendingUp className="w-3.5 h-3.5" />
                  {campaignType === 'rahul' ? '60% ROI Scaling' : 'Stagnant CPL'}
                </span>
              </div>
              {/* SVG Dynamic Graph */}
              <div className="h-28 w-full flex items-end">
                <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                  {/* Underlay Gradient */}
                  <defs>
                    <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={campaignType === 'rahul' ? '#10b981' : '#ef4444'} stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Generic Line (Red/Stagnant) vs Rahul Line (Green/Slight Rise and Boom) */}
                  {campaignType === 'rahul' ? (
                    <>
                      <path
                        d="M0 35 Q 25 32, 50 20 T 100 5 L 100 40 L 0 40 Z"
                        fill="url(#chart-glow)"
                      />
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2 }}
                        d="M0 35 Q 25 32, 50 20 T 100 5"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </>
                  ) : (
                    <>
                      <path
                        d="M0 35 Q 25 30, 50 32 T 100 34 L 100 40 L 0 40 Z"
                        fill="url(#chart-glow)"
                      />
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2 }}
                        d="M0 35 Q 25 30, 50 32 T 100 34"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </>
                  )}
                </svg>
              </div>
              <div className="flex items-center justify-between text-[10px] text-dark-400 font-semibold mt-2">
                <span>Week 1 (Launch)</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4 (Scaling)</span>
              </div>
            </div>

            {/* Sub-Metrics Details */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-dark-800/50">
                <span className="text-dark-400 font-medium">Conversion Rate:</span>
                <span className="text-white font-bold">{metrics[activeTab][campaignType].conversion}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-dark-800/50">
                <span className="text-dark-400 font-medium">Ad Budget Spent:</span>
                <span className="text-white font-bold">{metrics[activeTab][campaignType].spend}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-dark-400 font-medium">
                  {activeTab === 'whatsapp' ? 'Automation Impact' : 'Confirmed Site Visits:'}
                </span>
                <span className="text-brand-emerald-light font-bold">
                  {metrics[activeTab][campaignType].visits}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
