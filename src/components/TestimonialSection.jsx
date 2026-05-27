import React from 'react';
import { Quote, Star, UserCheck, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TestimonialSection() {
  const testimonials = [
    {
      id: 't1',
      name: "Anand Deshmukh",
      role: "Managing Director",
      company: "Deshmukh Realty Developers",
      metrics: "34 Site Visits • ₹4.2Cr Pipeline Sales",
      quote: "We hired Rahul for our luxury residential project in Pune. Before his system, our calling staff was exhausted dealing with junk numbers and people who had no budget. Rahul built the WhatsApp screening bot and optimized our Meta campaigns. We generated 240 leads, over 60% were qualified in chat, and we had 34 high-intent physical site visits. Absolute game-changer.",
      rating: 5
    },
    {
      id: 't2',
      name: "Meera Sen",
      role: "Marketing Head",
      company: "Aura Premium Residential",
      metrics: "58% CPL Reduction • 2.8x Booking Pace",
      quote: "Most agencies focus on cheap lead volume, but Rahul focuses strictly on site-visit intent. His custom-built landing page and instant 30-second WhatsApp auto-nurture flow increased our lead-to-visit conversion rate by 4.8x. Plus, our Cost Per Lead stabilized below ₹650. Rahul provides technical operations expertise, not basic ad posts.",
      rating: 5
    },
    {
      id: 't3',
      name: "Rajesh Singhania",
      role: "Sales Director",
      company: "Singhania Group Real Estate",
      metrics: "60%+ Verified Leads • 22 Site Tours",
      quote: "Rahul's automation systems integrated seamlessly into our Salesforce CRM. Our sales team no longer calls junk registrations. We only receive pre-screened buyers with clear budget confirmation. It feels like we bought a specialized B2B software package instead of hiring a performance marketing consultant.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="relative py-28 bg-[#020203] overflow-hidden border-t border-dark-800">
      <div className="absolute top-[20%] right-[-10%] radial-glow"></div>
      <div className="absolute bottom-[20%] left-[-10%] radial-glow-gold"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 text-xs font-bold text-brand-emerald-light uppercase tracking-wider mb-4">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Developer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Trusted By Property Developers
          </h2>
          <p className="text-dark-400 text-lg font-normal leading-relaxed">
            See how builders and luxury project marketers scale their physical bookings and optimize their marketing spends using our systems.
          </p>
        </div>

        {/* Testimonials Bento Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 md:p-8 rounded-2xl bg-dark-900 border border-dark-800 hover:border-brand-emerald/20 transition-all duration-300 flex flex-col justify-between relative group overflow-hidden glass-panel"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-emerald to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div>
                {/* Quotes Icon + Ratings */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-dark-950 border border-dark-800 flex items-center justify-center">
                    <Quote className="w-5 h-5 text-brand-emerald fill-brand-emerald/10" />
                  </div>
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-brand-gold fill-brand-gold" />
                    ))}
                  </div>
                </div>

                {/* Review Copy */}
                <p className="text-dark-200 text-sm leading-relaxed mb-6 italic">
                  "{test.quote}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-6 border-t border-dark-800 flex items-center gap-4">
                {/* Avatar Placeholder */}
                <div className="w-11 h-11 rounded-full bg-dark-950 border border-dark-800 flex items-center justify-center font-extrabold text-white text-sm">
                  {test.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">{test.name}</h4>
                  <div className="text-[10px] text-dark-400 font-semibold uppercase tracking-wider mt-0.5">
                    {test.role}, <strong className="text-brand-emerald-light font-bold">{test.company}</strong>
                  </div>
                  {/* Metric Success Tag */}
                  <div className="inline-block mt-2 text-[9px] font-bold text-brand-emerald bg-brand-emerald/5 border border-brand-emerald/15 px-2 py-0.5 rounded">
                    {test.metrics}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
