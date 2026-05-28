import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ExperienceEducation = () => {
  const { experience, education } = portfolioData;

  const lineVariants = {
    hidden: { height: 0 },
    visible: { height: '100%', transition: { duration: 1.5, ease: "easeInOut" } }
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        
        {/* Education Timeline */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 glass-panel rounded-xl text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-3xl font-extrabold text-white">Education</h3>
          </div>
          
          <div className="relative ml-5 space-y-12 pb-4">
            {/* Animated Line */}
            <motion.div 
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="absolute left-[3px] top-2 bottom-0 w-0.5 bg-gradient-to-b from-[#00f0ff] to-transparent origin-top" 
            />
            
            {education.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 + 0.3 }}
                className="relative pl-10"
              >
                <div className="absolute w-4 h-4 bg-[#0a0a0a] rounded-full -left-1.5 top-1.5 border-2 border-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
                <div className="glass-panel p-6 rounded-2xl hover:bg-white/[0.05] transition-colors group">
                  <div className="mb-2 text-xs font-bold text-[#00f0ff] tracking-widest uppercase">{item.period}</div>
                  <h4 className="text-xl font-bold text-white mb-1 group-hover:text-[#00f0ff] transition-colors">{item.degree}</h4>
                  <div className="text-slate-400 font-medium mb-3">{item.institution}</div>
                  {item.score && (
                    <span className="inline-block px-3 py-1 text-xs font-bold text-slate-300 bg-white/[0.05] rounded-lg border border-white/[0.1]">
                      {item.score}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 glass-panel rounded-xl text-[#00ff66] shadow-[0_0_15px_rgba(0,255,102,0.2)]">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-3xl font-extrabold text-white">Experience</h3>
          </div>
          
          <div className="relative ml-5 space-y-12 pb-4">
            {/* Animated Line */}
            <motion.div 
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="absolute left-[3px] top-2 bottom-0 w-0.5 bg-gradient-to-b from-[#00ff66] to-transparent origin-top" 
            />

            {experience.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 + 0.3 }}
                className="relative pl-10"
              >
                <div className="absolute w-4 h-4 bg-[#0a0a0a] rounded-full -left-1.5 top-1.5 border-2 border-[#00ff66] shadow-[0_0_10px_rgba(0,255,102,0.8)]" />
                <div className="glass-panel p-6 rounded-2xl hover:bg-white/[0.05] transition-colors group">
                  <div className="mb-2 text-xs font-bold text-[#00ff66] tracking-widest uppercase">{item.period}</div>
                  <h4 className="text-xl font-bold text-white mb-1 group-hover:text-[#00ff66] transition-colors">{item.role}</h4>
                  <div className="text-slate-300 font-medium mb-4">{item.company}</div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExperienceEducation;
