import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Router, Palette } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const getInterestIcon = (title) => {
  if (title.includes("Computer Science")) return <Terminal className="w-8 h-8 text-blue-400" />;
  if (title.includes("Network")) return <Router className="w-8 h-8 text-purple-400" />;
  if (title.includes("Arts")) return <Palette className="w-8 h-8 text-pink-400" />;
  return <Terminal className="w-8 h-8 text-blue-400" />;
};

const CreativeInterests = () => {
  const { interests } = portfolioData;

  return (
    <section className="py-12 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent pointer-events-none" />
      
      <div className="relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-md mb-4">
            <span className="text-sm font-medium text-purple-400 tracking-wide uppercase">My Interests</span>
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-white">
            What Drives My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Curiosity</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {interests.map((interest, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative group p-1 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 hover:from-blue-500/20 hover:to-purple-500/20 transition-all duration-300"
            >
              <div className="h-full bg-slate-950/90 backdrop-blur-xl p-8 rounded-xl border border-slate-800/50 flex flex-col items-center text-center">
                <div className="p-4 rounded-full bg-slate-900 shadow-inner mb-6 group-hover:scale-110 transition-transform duration-300">
                  {getInterestIcon(interest.title)}
                </div>
                <h4 className="text-xl font-bold text-slate-200 mb-3">{interest.title}</h4>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {interest.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreativeInterests;
