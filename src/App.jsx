import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import QuoteSection from './components/QuoteSection';
import AboutSkills from './components/AboutSkills';
import Lifestyle from './components/Lifestyle';
import ExperienceEducation from './components/ExperienceEducation';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#0a0a0a] text-slate-200 min-h-screen font-sans selection:bg-[#00f0ff]/30 relative overflow-hidden">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-24">
        <Hero />
        <TechMarquee />
        <AboutSkills />
        <QuoteSection />
        <Lifestyle />
        <ExperienceEducation />
        <Projects />
      </div>
      <Footer />
    </div>
  );
}

export default App;
