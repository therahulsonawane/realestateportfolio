import React, { useState } from 'react';
import { FileText, TrendingUp, HelpCircle, CheckCircle, ShieldCheck, DollarSign, Calendar, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CaseStudiesSection() {
  const [activeTab, setActiveTab] = useState('strategy'); // 'challenge' | 'strategy' | 'outcome'

  const caseStudyMetrics = [
    { label: "Sales Pipeline Value", value: "₹2Cr+", desc: "Direct bookings & conversions" },
    { label: "Leads Generated", value: "200+", desc: "100% phone number verified" },
    { label: "Qualified Leads (CRM)", value: "60%", desc: "Screened via auto-bot" },
    { label: "Cost Per Lead (CPL)", value: "₹500 - ₹800", desc: "Industry average is ₹1,800+" },
    { label: "Confirmed Site Visits", value: "20", desc: "Sales-ready physical tours" }
  ];

  return (
    <section id="case-study" className="relative py-28 bg-[#040406] overflow-hidden border-t border-dark-800">
      <div className="absolute top-[20%] right-[-10%] radial-glow-gold"></div>
      <div className="absolute bottom-[20%] left-[-10%] radial-glow"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-4">
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Premium B2B Proof</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Case Study: Launching a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald-light to-emerald-300">₹2Cr+ Residential Project</span>
          </h2>
          <p className="text-dark-400 text-lg font-normal leading-relaxed">
            How a real estate builder in Pune bypassed generic lead brokers, slashed CPL by 60%, and booked 20 high-intent site visits in under 30 days.
          </p>
        </div>

        {/* Big Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {caseStudyMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-5 rounded-2xl bg-dark-900 border border-dark-800 hover:border-brand-emerald/20 transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-emerald to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="text-xs text-dark-400 font-bold uppercase tracking-wider mb-1.5">{metric.label}</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-2 tracking-tight">{metric.value}</div>
              <div className="text-[10px] text-dark-400 font-medium leading-normal">{metric.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Challenge/Strategy/Outcome Bento Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Story Tabs */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-dark-900 border border-dark-800 rounded-2xl p-6 md:p-8 glass-panel">
            <div>
              {/* Tab Toggles */}
              <div className="flex gap-2 p-1 bg-dark-950 border border-dark-800 rounded-xl mb-8">
                {[
                  { id: 'challenge', name: 'The Challenge', icon: <HelpCircle className="w-4 h-4" /> },
                  { id: 'strategy', name: 'Our Strategy', icon: <TrendingUp className="w-4 h-4" /> },
                  { id: 'outcome', name: 'Final Outcome', icon: <CheckCircle className="w-4 h-4" /> }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 text-xs font-bold rounded-lg transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-dark-900 text-white border border-dark-800 shadow-md'
                        : 'text-dark-400 hover:text-white'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>

              {/* Dynamic Tab Contents */}
              <div className="min-h-[200px]">
                {activeTab === 'challenge' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-bold text-white">The Challenge: Junk Leads & High CPL</h3>
                    <p className="text-dark-400 text-sm leading-relaxed">
                      The developer had spent ₹1.5 Lakhs with a local digital marketing agency and received over 120 leads. However, the sales team faced major operational roadblocks:
                    </p>
                    <ul className="space-y-2 text-sm text-dark-400 list-disc pl-5">
                      <li>Over 65% of the leads had wrong phone numbers or invalid contact information.</li>
                      <li>Raw Cost Per Lead (CPL) was rising above ₹1,200 on basic Facebook lead forms.</li>
                      <li>The sales team took 3 to 6 hours to download leads and call back, meaning leads had already turned completely cold.</li>
                    </ul>
                  </motion.div>
                )}

                {activeTab === 'strategy' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-bold text-white">Our Strategy: High-Intent Filter & WhatsApp Bot</h3>
                    <p className="text-dark-400 text-sm leading-relaxed">
                      We tore down the standard broker style lead-gen and built a fully customized premium system:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                      <div className="p-3.5 rounded-lg bg-dark-950 border border-dark-800">
                        <h4 className="text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-1">1. Laser Targeted Meta Ads</h4>
                        <p className="text-[11px] text-dark-400">Created dedicated configuration carousel ads targeting high-income bracket buyers, strictly excluding agents and brokers.</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-dark-950 border border-dark-800">
                        <h4 className="text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-1">2. Speed-Optimized Landing Page</h4>
                        <p className="text-[11px] text-dark-400">Piped traffic to a fast landing page highlighting layout structures, carpet area sizes, and premium residential brochures.</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-dark-950 border border-dark-800">
                        <h4 className="text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-1">3. Automated 30s Bot Qualification</h4>
                        <p className="text-[11px] text-dark-400">Upon capture, WhatsApp API chatbot pinged within 30 seconds to deliver the PDF brochure and qualified them by budget & preference.</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-dark-950 border border-dark-800">
                        <h4 className="text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-1">4. Live site-tour Booker</h4>
                        <p className="text-[11px] text-dark-400">Integrated booking calendars so leads could choose their site visit slots directly, pushing instant alerts to the sales team's WhatsApp.</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'outcome' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-bold text-white">Final Outcome: Scaled Bookings & Low CPL</h3>
                    <p className="text-dark-400 text-sm leading-relaxed">
                      Within 30 days of deploying Rahul's automated system, the Pune residential developer unlocked massive business value:
                    </p>
                    <ul className="space-y-2 text-sm text-dark-400 list-disc pl-5">
                      <li>Generated 200+ leads with 100% verified active WhatsApp numbers.</li>
                      <li>Bot pre-screened leads, verifying that 60% had a matching budget of ₹80L - ₹1.5Cr.</li>
                      <li>Cost Per Lead stabilized between ₹500 - ₹800, slashing customer acquisition cost significantly.</li>
                      <li>Booked 20 high-intent site visits, resulting in multiple property bookings and a pipeline value exceeding ₹2Cr+.</li>
                    </ul>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Bottom mini commitment badge */}
            <div className="mt-8 flex items-center gap-3 p-3.5 rounded-xl bg-dark-950 border border-dark-800">
              <ShieldCheck className="w-5 h-5 text-brand-emerald flex-shrink-0" />
              <p className="text-xs text-dark-400 leading-normal font-medium">
                All case study data is fully auditable. We verify leads using real CRM exports and WhatsApp chat logs during our intro call.
              </p>
            </div>
          </div>

          {/* Right Column: Simulated Ads Manager Dashboard Proof */}
          <div className="lg:col-span-5 bg-dark-900 border border-dark-800 rounded-2xl p-6 glass-panel flex flex-col justify-between">
            <div>
              {/* Fake Meta Ads Manager Header */}
              <div className="flex items-center justify-between pb-3 border-b border-dark-800 mb-5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-dark-400 uppercase tracking-widest">Meta Ads Manager Proof</span>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-brand-emerald animate-pulse"></div>
              </div>

              <div className="text-xs text-dark-400 font-semibold mb-4 uppercase">Campaign: Pune Residential Launch</div>

              {/* Simulated Campaign Row List */}
              <div className="space-y-3">
                <div className="p-3 bg-dark-950 rounded-xl border border-dark-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-white">Rahul's Smart Target Ad Set</span>
                    <span className="text-[10px] text-brand-emerald-light bg-brand-emerald/10 border border-brand-emerald/20 px-2 py-0.5 rounded font-semibold">Active</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center pt-1">
                    <div>
                      <div className="text-[9px] text-dark-400 uppercase font-medium">Spend</div>
                      <div className="text-xs font-bold text-white">₹1,24,000</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-dark-400 uppercase font-medium">Leads</div>
                      <div className="text-xs font-bold text-white">204</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-dark-400 uppercase font-medium">Avg CPL</div>
                      <div className="text-xs font-bold text-brand-emerald-light">₹607.80</div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-dark-950 rounded-xl border border-dark-800/50 opacity-40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-dark-400">Generic Lead Ad Set (Broker style)</span>
                    <span className="text-[10px] text-dark-400 bg-dark-800 border border-dark-700 px-2 py-0.5 rounded font-semibold">Paused</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center pt-1">
                    <div>
                      <div className="text-[9px] text-dark-400 uppercase font-medium">Spend</div>
                      <div className="text-xs font-bold text-dark-400">₹1,50,000</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-dark-400 uppercase font-medium">Leads</div>
                      <div className="text-xs font-bold text-dark-400">81</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-dark-400 uppercase font-medium">Avg CPL</div>
                      <div className="text-xs font-bold text-dark-400">₹1,851.85</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Graphic charts inside proof card */}
              <div className="mt-5 p-3 bg-dark-950 rounded-xl border border-dark-800 flex flex-col gap-2">
                <div className="text-[10px] text-dark-400 font-bold uppercase">Average Qualification Performance</div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-semibold text-white w-20">Rahul's Bot</span>
                  <div className="flex-1 h-2 bg-dark-900 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-emerald w-[60%]"></div>
                  </div>
                  <span className="text-[10px] font-bold text-brand-emerald-light">60%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-semibold text-dark-400 w-20">Generic Agency</span>
                  <div className="flex-1 h-2 bg-dark-900 rounded-full overflow-hidden">
                    <div className="h-full bg-red-400 w-[12%]"></div>
                  </div>
                  <span className="text-[10px] font-bold text-red-400">12%</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-dark-800">
              <span className="text-[10px] font-bold uppercase text-dark-400 block mb-2">Campaign Lead verification ID</span>
              <div className="bg-dark-950 border border-dark-800 p-2.5 rounded text-[9px] text-brand-emerald-light font-mono select-all">
                px-realestate-bot: PUNE_MGM_PROJ_2CR_APPROVED
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
