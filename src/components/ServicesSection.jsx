import React from 'react';
import { Target, Search, MessageSquare, LayoutTemplate, Share2, ClipboardCheck, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServicesSection() {
  const services = [
    {
      id: 's1',
      icon: <Target className="w-6 h-6 text-brand-emerald" />,
      title: "High-Intent Meta Ads",
      desc: "Hyper-focused Facebook & Instagram property marketing campaigns. Using custom parameters, high-income target brackets, and direct brochure-download offers that filter out broker clicks and zero-budget lookup profiles.",
      tech: "Meta Pixel + Carousel Ads"
    },
    {
      id: 's2',
      icon: <Search className="w-6 h-6 text-brand-emerald" />,
      title: "Google Intent Campaigns",
      desc: "Capture active home buyers searching explicitly for ready-to-move-in or premium under-construction residential properties in your micro-markets. Strict keyword bidding structures that save up to 40% ad waste.",
      tech: "Google Search + Display Network"
    },
    {
      id: 's3',
      icon: <MessageSquare className="w-6 h-6 text-brand-emerald animate-pulse" />,
      title: "WhatsApp API Automation",
      desc: "Designing responsive, automated chatbot flows over official WhatsApp API. The bot initiates conversations within 30 seconds of lead capture, delivering floor plans, configuration options, and verifying phone active states.",
      tech: "WhatsApp API + Flow Builder"
    },
    {
      id: 's4',
      icon: <ClipboardCheck className="w-6 h-6 text-brand-emerald" />,
      title: "CRM Qualification Filters",
      desc: "Automated pre-sales screening. Leads are asked qualifying questions (Budget, Configuration, Buying timeline, Location preference) inside chat. Only verified leads meeting criteria are forwarded to your sales desk.",
      tech: "Hubspot/LeadSquared/Salesforce Integration"
    },
    {
      id: 's5',
      icon: <Share2 className="w-6 h-6 text-brand-emerald" />,
      title: "24/7 Smart Follow-Up Engine",
      desc: "Leads go cold when ignored. The follow-up engine runs automated, non-spammy drip campaigns, sharing location maps, site-visit walkthrough videos, and construction updates to nudge buyers into booking physical site visits.",
      tech: "Nurturing Drips + Site Visit Triggers"
    },
    {
      id: 's6',
      icon: <LayoutTemplate className="w-6 h-6 text-brand-emerald" />,
      title: "High-Conversion Landing Pages",
      desc: "Custom high-speed landing pages structured explicitly for premium real estate. Optimized with localized copy, clear layout renders, pricing lists, configuration grids, and direct interactive WhatsApp triggers.",
      tech: "Vite + Tailwind CSS + CDN Speed"
    }
  ];

  return (
    <section id="services" className="relative py-28 bg-dark-950 overflow-hidden border-t border-dark-800">
      <div className="absolute top-[20%] left-[-10%] radial-glow"></div>
      <div className="absolute bottom-[20%] right-[-10%] radial-glow-gold"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-4">
            <Target className="w-3.5 h-3.5" />
            <span>The Lead Generation Offer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            The Real Estate Lead Generation System
          </h2>
          <p className="text-dark-400 text-lg font-normal leading-relaxed">
            We don't offer generic digital marketing. We build custom-engineered customer acquisition pipelines designed strictly for developers and premium projects.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((serv, idx) => (
            <motion.div
              key={serv.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-dark-900 border border-dark-800 hover:border-brand-emerald/30 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(16,185,129,0.04)] flex flex-col justify-between"
            >
              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-dark-950 border border-dark-800 group-hover:border-brand-emerald/20 flex items-center justify-center transition-colors duration-300">
                    {serv.icon}
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-dark-800 group-hover:text-brand-emerald transition-colors duration-300" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{serv.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed mb-6">{serv.desc}</p>
              </div>

              {/* Footer Tech tag */}
              <div className="pt-4 border-t border-dark-850 flex items-center justify-between text-[11px] font-bold text-dark-400 uppercase tracking-widest">
                <span>System Stack:</span>
                <span className="text-brand-emerald-light">{serv.tech}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
