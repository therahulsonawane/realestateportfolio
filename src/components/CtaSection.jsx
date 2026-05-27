import React, { useState } from 'react';
import { MessageSquare, Calendar, ShieldCheck, CheckSquare, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CtaSection() {
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', company: '', phone: '', budget: '₹1.5L - ₹3L' });

  const whatsappUrl = "https://wa.me/919876543210?text=Hi%20Rahul,%20I%20saw%20your%2520portfolio%20and%20want%20to%20discuss%20generating%20high-intent%20property%20leads%2520for%20my%20real%20estate%20business.";

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setShowModal(false);
      setSubmitted(false);
      setFormData({ name: '', company: '', phone: '', budget: '₹1.5L - ₹3L' });
    }, 2000);
  };

  return (
    <section className="relative py-32 bg-dark-950 overflow-hidden border-t border-dark-800">
      {/* Dynamic Background Glow Beam */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0"></div>
      <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[550px] h-[550px] bg-brand-emerald/10 rounded-full filter blur-[70px] pointer-events-none z-0"></div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        
        {/* Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-8"
        >
          <Sparkles className="w-4.5 h-4.5 text-brand-emerald" />
          <span>Double Your Site Visit Volume</span>
        </motion.div>

        {/* Large Bold Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-4xl mx-auto">
          Want More <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-brand-emerald-light">Qualified</span> Property Leads?
        </h2>

        {/* Supporting Subheading */}
        <p className="text-dark-400 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto mb-12">
          Stop bleeding advertising budgets on unqualified junk leads. Let's install an automated pre-sales screening system that filters high-intent residential buyers 24/7.
        </p>

        {/* Dynamic Interactive Call Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-white bg-brand-emerald hover:bg-brand-emerald-dark transition-all duration-300 shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] group relative overflow-hidden"
          >
            <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:animate-shimmer" />
            <MessageSquare className="w-5 h-5 fill-white/10" />
            <span>Chat on WhatsApp</span>
          </a>
          <button
            onClick={() => setShowModal(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold text-white bg-transparent hover:bg-dark-900 border border-dark-800 hover:border-dark-700 transition-all duration-200 cursor-pointer"
          >
            <Calendar className="w-5 h-5 text-brand-emerald" />
            <span>Book Strategy Call</span>
          </button>
        </div>

        {/* Mini Trust Bullets */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 pt-8 border-t border-dark-850 max-w-3xl mx-auto">
          <div className="flex items-center gap-2.5 text-xs text-dark-400 font-semibold uppercase tracking-wider">
            <CheckSquare className="w-4 h-4 text-brand-emerald" />
            <span>Free CPL & Funnel Audit</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-dark-400 font-semibold uppercase tracking-wider">
            <CheckSquare className="w-4 h-4 text-brand-emerald" />
            <span>15-Minute Strategy Focus</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-dark-400 font-semibold uppercase tracking-wider">
            <CheckSquare className="w-4 h-4 text-brand-emerald" />
            <span>No Obligation Booking</span>
          </div>
        </div>

      </div>

      {/* Book Strategy Call Interactive Overlay Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-[440px] bg-dark-900 border border-dark-800 rounded-2xl p-6 md:p-8 shadow-2xl glass-panel-emerald z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-dark-400 hover:text-white hover:bg-dark-950 border border-transparent hover:border-dark-800 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>

              {submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-emerald/10 border border-brand-emerald/30 flex items-center justify-center mb-6">
                    <ShieldCheck className="w-8 h-8 text-brand-emerald" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Strategy Call Requested!</h3>
                  <p className="text-xs text-dark-400 leading-relaxed max-w-[260px]">
                    Rahul will review your budget and project detail, then ping you on WhatsApp within 2 hours to confirm your calendar slot.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">Book a Lead Audit</h3>
                    <p className="text-xs text-dark-400 mt-1 leading-normal">
                      Provide a few details. Rahul will review your property type and coordinate your session.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Name input */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-dark-400 uppercase tracking-wider block">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Anand Deshmukh"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-dark-950 border border-dark-800 focus:border-brand-emerald rounded-lg p-2.5 text-xs text-white outline-none transition-colors duration-200"
                      />
                    </div>

                    {/* Developer Company */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-dark-400 uppercase tracking-wider block">Developer Company Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Deshmukh Realty Developers"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-dark-950 border border-dark-800 focus:border-brand-emerald rounded-lg p-2.5 text-xs text-white outline-none transition-colors duration-200"
                      />
                    </div>

                    {/* Phone number */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-dark-400 uppercase tracking-wider block">WhatsApp Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 99999 99999"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-dark-950 border border-dark-800 focus:border-brand-emerald rounded-lg p-2.5 text-xs text-white outline-none transition-colors duration-200"
                      />
                    </div>

                    {/* Project Ad budget */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-dark-400 uppercase tracking-wider block">Monthly Marketing Budget</label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-dark-950 border border-dark-800 focus:border-brand-emerald rounded-lg p-2.5 text-xs text-white outline-none cursor-pointer transition-colors duration-200"
                      >
                        <option>Under ₹50K</option>
                        <option>₹50K - ₹1.5L</option>
                        <option>₹1.5L - ₹3L</option>
                        <option>₹3L - ₹6L</option>
                        <option>₹6L - ₹10L+</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 p-3 rounded-lg bg-brand-emerald hover:bg-brand-emerald-dark font-bold text-xs text-white tracking-wide transition-all duration-300 shadow-md uppercase"
                  >
                    <Calendar className="w-4.5 h-4.5" />
                    <span>Confirm Session Request</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
