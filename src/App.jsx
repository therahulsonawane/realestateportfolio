import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import FunnelSection from './components/FunnelSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import ServicesSection from './components/ServicesSection';
import RoiCalculator from './components/RoiCalculator';
import AboutSection from './components/AboutSection';
import TestimonialSection from './components/TestimonialSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-dark-950 text-white min-h-screen font-sans selection:bg-brand-emerald selection:text-white relative">
      {/* Dynamic Ambient Background Nodes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[50%] h-[600px] bg-gradient-to-b from-brand-emerald/5 via-transparent to-transparent filter blur-[100px]" />
        <div className="absolute top-[30%] left-0 w-[40%] h-[600px] bg-gradient-to-b from-brand-emerald/3 via-transparent to-transparent filter blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[35%] h-[500px] bg-gradient-to-t from-brand-emerald/3 via-transparent to-transparent filter blur-[80px]" />
      </div>

      {/* Main Structural Assembly */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <ProblemSection />
        <FunnelSection />
        <CaseStudiesSection />
        <ServicesSection />
        <RoiCalculator />
        <AboutSection />
        <TestimonialSection />
        <CtaSection />
        <Footer />
      </div>
    </div>
  );
}

export default App;
