import React, { useState, useEffect } from 'react';
import { DollarSign, MessageSquare, Calculator, CheckCircle, Percent, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RoiCalculator() {
  // Inputs: state values in standard INR
  const [adBudget, setAdBudget] = useState(150000); // 1.5L default
  const [propertyPrice, setPropertyPrice] = useState(12000000); // 1.2Cr default
  const [cpl, setCpl] = useState(650); // ₹650 Default

  // Outputs: states
  const [metrics, setMetrics] = useState({
    totalLeads: 0,
    qualifiedLeads: 0,
    siteVisits: 0,
    bookings: 0,
    pipelineValue: 0,
    roas: 0
  });

  useEffect(() => {
    // Math formulas
    const leads = Math.floor(adBudget / cpl);
    const qualified = Math.floor(leads * 0.60); // 60% system average qualification
    const visits = Math.floor(qualified * 0.15); // 15% site visit rate from qualified leads
    const propertyBookings = Math.round(visits * 0.05) || 0; // 5% closing rate from qualified site visits
    const pipeline = propertyBookings * propertyPrice;
    const returnOnSpend = adBudget > 0 ? (pipeline / adBudget).toFixed(1) : 0;

    setMetrics({
      totalLeads: leads,
      qualifiedLeads: qualified,
      siteVisits: visits,
      bookings: propertyBookings,
      pipelineValue: pipeline,
      roas: returnOnSpend
    });
  }, [adBudget, propertyPrice, cpl]);

  // Format INR helper
  const formatCurrency = (value) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(2)} Cr`;
    }
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(2)} L`;
    }
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const whatsappMessage = `Hi Rahul, I used your interactive ROI Calculator. I have a monthly budget of ${formatCurrency(adBudget)} for a project with average property cost of ${formatCurrency(propertyPrice)}. Let's discuss generating ${metrics.qualifiedLeads}+ qualified leads!`;
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="roi-calculator" className="relative py-28 bg-[#040406] overflow-hidden border-t border-dark-800">
      <div className="absolute top-[20%] right-[-10%] radial-glow"></div>
      <div className="absolute bottom-[20%] left-[-10%] radial-glow-gold"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Calculate Your Real Estate <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald-light to-emerald-300">ROI Pipeline</span>
          </h2>
          <p className="text-dark-400 text-lg font-normal leading-relaxed">
            Drag the sliders below to simulate your ad spend budget, property price, and CPL using our automated qualification funnel. See the massive impact on site visits and closed bookings.
          </p>
        </div>

        {/* Calculator Widget Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Dynamic Inputs (7 columns) */}
          <div className="lg:col-span-7 bg-dark-900 border border-dark-800 rounded-2xl p-6 md:p-8 glass-panel flex flex-col justify-between">
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-emerald" />
              <span>Step 1: Define Campaign Parameters</span>
            </h3>

            <div className="space-y-8">
              {/* Parameter 1: Monthly Ad Budget */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-dark-200">Monthly Ad Budget</span>
                  <span className="text-lg font-extrabold text-brand-emerald-light">{formatCurrency(adBudget)}</span>
                </div>
                <input
                  type="range"
                  min="30000"
                  max="1000000"
                  step="10000"
                  value={adBudget}
                  onChange={(e) => setAdBudget(Number(e.target.value))}
                  className="w-full h-1.5 bg-dark-950 rounded-lg appearance-none cursor-pointer accent-brand-emerald"
                />
                <div className="flex justify-between text-[10px] text-dark-400 font-semibold">
                  <span>₹30K</span>
                  <span>₹5 L (Medium Developer)</span>
                  <span>₹10 L (Mega Project)</span>
                </div>
              </div>

              {/* Parameter 2: Average Property Price */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-dark-200">Average Unit Ticket Price</span>
                  <span className="text-lg font-extrabold text-brand-emerald-light">{formatCurrency(propertyPrice)}</span>
                </div>
                <input
                  type="range"
                  min="4000000"
                  max="50000000"
                  step="500000"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full h-1.5 bg-dark-950 rounded-lg appearance-none cursor-pointer accent-brand-emerald"
                />
                <div className="flex justify-between text-[10px] text-dark-400 font-semibold">
                  <span>₹40 L (Affordable)</span>
                  <span>₹1.5 Cr (Mid-Luxury)</span>
                  <span>₹5 Cr (Super Premium Villa)</span>
                </div>
              </div>

              {/* Parameter 3: Cost Per Lead */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-dark-200">Projected Cost Per Lead (CPL)</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-brand-emerald-glow bg-brand-emerald/10 border border-brand-emerald/20 px-2 py-0.5 rounded uppercase">Rahul's Funnel Average</span>
                    <span className="text-lg font-extrabold text-white">₹{cpl}</span>
                  </div>
                </div>
                <input
                  type="range"
                  min="400"
                  max="2000"
                  step="50"
                  value={cpl}
                  onChange={(e) => setCpl(Number(e.target.value))}
                  className="w-full h-1.5 bg-dark-950 rounded-lg appearance-none cursor-pointer accent-brand-emerald"
                />
                <div className="flex justify-between text-[10px] text-dark-400 font-semibold">
                  <span>₹400 (Highly Optimized)</span>
                  <span>₹1,200 (Industry Standard)</span>
                  <span>₹2,000 (Low-quality campaigns)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-dark-800/80 flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-brand-emerald/10 border border-brand-emerald/30 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-3 h-3 text-brand-emerald" />
              </div>
              <p className="text-xs text-dark-400 font-medium">
                Calculations are based on historical performance metrics across ₹10Cr+ of managed real estate ad spend.
              </p>
            </div>
          </div>

          {/* Right Side: Estimated Pipeline Output (5 columns) */}
          <div className="lg:col-span-5 bg-dark-900 border border-brand-emerald/20 rounded-2xl p-6 md:p-8 glass-panel-emerald flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Soft inner glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-emerald/10 rounded-full filter blur-xl pointer-events-none"></div>

            <div>
              <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider border-b border-dark-800 pb-3">
                Projected Outcomes
              </h3>

              {/* Big Revenue Pipeline Metric */}
              <div className="mb-6 p-4 rounded-xl bg-dark-950 border border-brand-emerald/15">
                <div className="text-xs font-bold text-dark-400 uppercase tracking-widest mb-1.5">Projected Pipeline Sales Value</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-brand-emerald-light tracking-tight mb-2">
                  {formatCurrency(metrics.pipelineValue)}
                </div>
                <div className="text-[10px] text-dark-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-brand-emerald" />
                  <span>Est. Return on Spend: <strong className="text-white">{metrics.roas}x ROAS</strong></span>
                </div>
              </div>

              {/* Step By Step Funnel Conversion Rates */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm py-1.5 border-b border-dark-850">
                  <span className="text-dark-400 font-medium">1. Total Raw Leads:</span>
                  <span className="text-white font-bold">{metrics.totalLeads}</span>
                </div>
                <div className="flex items-center justify-between text-sm py-1.5 border-b border-dark-850">
                  <span className="text-dark-400 font-medium">2. Qualified Leads (60%):</span>
                  <span className="text-brand-emerald-light font-bold">{metrics.qualifiedLeads}</span>
                </div>
                <div className="flex items-center justify-between text-sm py-1.5 border-b border-dark-850">
                  <span className="text-dark-400 font-medium">3. Confirmed Site Visits (15%):</span>
                  <span className="text-white font-bold">{metrics.siteVisits}</span>
                </div>
                <div className="flex items-center justify-between text-sm py-1.5">
                  <span className="text-dark-400 font-medium">4. Estimated Closed Bookings (5%):</span>
                  <span className="text-brand-emerald-light font-bold">{metrics.bookings} Properties</span>
                </div>
              </div>
            </div>

            {/* CTA action button */}
            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm font-bold text-white bg-brand-emerald hover:bg-brand-emerald-dark transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_25px_rgba(16,185,129,0.45)] group relative overflow-hidden text-center"
              >
                <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:animate-shimmer" />
                <MessageSquare className="w-5 h-5 fill-white/10" />
                <span>Deploy System for This Budget</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
