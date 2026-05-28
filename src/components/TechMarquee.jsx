import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const TechMarquee = () => {
  const { skills } = portfolioData;
  // Flatten all skills into a single array for the marquee
  const allTech = skills.flatMap(skillGroup => skillGroup.items);

  return (
    <section className="py-12 border-y border-white/[0.05] bg-black/50 overflow-hidden relative flex flex-col justify-center">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      
      <div className="flex whitespace-nowrap group">
        {/* We use two sets of elements to create the infinite scroll effect seamlessly */}
        <div className="animate-marquee-infinite flex gap-12 items-center pr-12 group-hover:pause-animation">
          {allTech.map((tech, idx) => (
            <span 
              key={idx}
              className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 hover:from-[#00f0ff] hover:to-[#00ff66] transition-all duration-300 select-none uppercase tracking-widest cursor-default drop-shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="animate-marquee-infinite flex gap-12 items-center pr-12 group-hover:pause-animation" aria-hidden="true">
          {allTech.map((tech, idx) => (
            <span 
              key={`dup-${idx}`}
              className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 hover:from-[#00f0ff] hover:to-[#00ff66] transition-all duration-300 select-none uppercase tracking-widest cursor-default drop-shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
