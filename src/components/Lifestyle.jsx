import React from 'react';
import { motion } from 'framer-motion';
import { Paintbrush, Hexagon, Car } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Lifestyle = () => {
  const { lifestyle } = portfolioData;

  const getCardStyle = (type) => {
    switch (type) {
      case 'art':
        return {
          bg: 'from-pink-500/10 to-purple-500/10',
          border: 'border-pink-500/20 hover:border-pink-500/50',
          icon: <Paintbrush className="w-10 h-10 text-pink-400" />,
          shadow: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]'
        };
      case 'sports':
        return {
          bg: 'from-blue-600/10 to-red-600/10',
          border: 'border-blue-500/20 hover:border-red-500/50',
          icon: <Hexagon className="w-10 h-10 text-red-500 fill-blue-800" />,
          shadow: 'hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]'
        };
      case 'engineering':
        return {
          bg: 'from-slate-400/10 to-slate-300/10',
          border: 'border-slate-400/20 hover:border-slate-300/50',
          icon: <Car className="w-10 h-10 text-slate-300" />,
          shadow: 'hover:shadow-[0_0_30px_rgba(203,213,225,0.2)]'
        };
      default:
        return {
          bg: 'from-slate-800 to-slate-900',
          border: 'border-slate-700',
          icon: null,
          shadow: ''
        };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="lifestyle" className="py-20 relative">
      <div className="absolute inset-0 bg-[#0a0a0a] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none" />
      
      <div className="relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-6"
          >
            <span className="text-xs font-bold text-[#00f0ff] tracking-widest uppercase">My Passions</span>
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#00ff66]">Lifestyle</span>
          </motion.h3>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {lifestyle && lifestyle.map((item, idx) => {
            const style = getCardStyle(item.type);
            return (
              <motion.div
                variants={itemVariants}
                key={idx}
                className={`relative group rounded-3xl bg-gradient-to-br ${style.bg} border ${style.border} ${style.shadow} p-8 backdrop-blur-xl transition-all duration-500 overflow-hidden flex flex-col items-center text-center`}
              >
                {/* Subtle glare effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="mb-6 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] shadow-inner group-hover:scale-110 transition-transform duration-500">
                  {style.icon}
                </div>
                
                <h4 className="text-2xl font-bold text-white mb-2">{item.title}</h4>
                <div className="text-sm font-semibold tracking-widest uppercase text-slate-400 mb-4">{item.subtitle}</div>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Lifestyle;
