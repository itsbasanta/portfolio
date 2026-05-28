import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Database, Network, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const skillIcons = {
  "Frontend & Design": <Code2 className="w-6 h-6 text-[#00f0ff]" />,
  "Backend & Database": <Database className="w-6 h-6 text-[#00ff66]" />,
  "Networking & Core CS": <Network className="w-6 h-6 text-purple-400" />,
  "Professional Soft Skills": <Briefcase className="w-6 h-6 text-orange-400" />
};

const AboutSkills = () => {
  const { profile, skills } = portfolioData;
  const [activeTab, setActiveTab] = useState('focus');

  const tabContents = {
    focus: {
      title: "Core Development Focus",
      text: "I build responsive, high-performance web applications using robust React structures, premium vanilla layouts, and secure backend architectures. My design philosophy revolves around high-end visual aesthetics combined with micro-interactions that leave a lasting impression.",
      badge: "High-End Engineering",
      color: "from-[#00f0ff]/20 to-transparent",
      borderColor: "border-[#00f0ff]/30",
      textColor: "text-[#00f0ff]"
    },
    philosophy: {
      title: "Visual Art & Code Precision",
      text: "Code should be as structured and detailed as a fine sketch. Drawing from my passion for canvas sketching, I treat layouts as blank canvases, focusing on perfect proportions, custom typography, smooth transitions, and reliable engineering solutions.",
      badge: "Creative Execution",
      color: "from-[#00ff66]/20 to-transparent",
      borderColor: "border-[#00ff66]/30",
      textColor: "text-[#00ff66]"
    },
    background: {
      title: "Academic & Professional Synergy",
      text: "Currently pursuing my Bachelor in Computer Applications (BCA) at DAV College. My three years of sales and customer relation specialist experience at Bhainsepati Mart Pvt. Ltd. equips me with elite analytical thinking, active listening, and outstanding collaborative skills.",
      badge: "Elite Communication",
      color: "from-purple-500/20 to-transparent",
      borderColor: "border-purple-500/30",
      textColor: "text-purple-400"
    }
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00f0ff]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start relative z-10"
      >
        {/* About Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel">
            <span className="text-xs font-bold text-[#00ff66] tracking-widest uppercase">About Me</span>
          </div>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
            Transforming Ideas Into <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#00ff66]">Digital Reality</span>
          </h3>
          
          <div className="prose prose-invert prose-lg text-slate-400 leading-relaxed font-light text-base">
            <p>{profile.aboutMe}</p>
          </div>

          {/* Interactive Custom Tabs */}
          <div className="pt-2">
            <div className="flex border-b border-white/[0.08] gap-4 mb-4">
              {Object.keys(tabContents).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-widest border-b-2 transition-all relative ${
                    activeTab === tab 
                      ? 'border-[#00f0ff] text-white' 
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {tab === 'focus' ? 'My Focus' : tab === 'philosophy' ? 'Philosophy' : 'Background'}
                  {activeTab === tab && (
                    <motion.div 
                      layoutId="activeTabGlow"
                      className="absolute bottom-[-2px] left-0 right-0 h-[2px] bg-gradient-to-r from-[#00f0ff] to-[#00ff66] shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="relative min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.25 }}
                  className={`p-5 rounded-2xl border border-white/[0.05] bg-gradient-to-br ${tabContents[activeTab].color} ${tabContents[activeTab].borderColor}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-white tracking-wide text-base">
                      {tabContents[activeTab].title}
                    </h4>
                    <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 bg-black/40 border border-white/[0.08] rounded-full ${tabContents[activeTab].textColor}`}>
                      {tabContents[activeTab].badge}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed font-light">
                    {tabContents[activeTab].text}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-4 grid grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl glass-panel text-center group hover:bg-[#00f0ff]/5 transition-all duration-300 hover:border-[#00f0ff]/30">
              <h5 className="text-2xl font-black text-white group-hover:text-[#00f0ff] transition-colors">5+</h5>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Projects</p>
            </div>
            <div className="p-4 rounded-2xl glass-panel text-center group hover:bg-[#00ff66]/5 transition-all duration-300 hover:border-[#00ff66]/30">
              <h5 className="text-2xl font-black text-white group-hover:text-[#00ff66] transition-colors">3+ Yrs</h5>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Relations</p>
            </div>
            <div className="p-4 rounded-2xl glass-panel text-center group hover:bg-purple-500/5 transition-all duration-300 hover:border-purple-500/30">
              <h5 className="text-2xl font-black text-white group-hover:text-purple-400 transition-colors">25+</h5>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">CS Skills</p>
            </div>
          </div>
        </div>

        {/* Skills Column */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((skillGroup, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="p-8 rounded-3xl glass-panel hover:bg-white/[0.05] transition-all duration-300 group hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-3 rounded-xl bg-black/40 border border-white/[0.05] shadow-inner group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-300">
                  {skillIcons[skillGroup.category]}
                </div>
                <h4 className="font-bold text-white text-lg tracking-wide">{skillGroup.category}</h4>
              </div>
              <div className="flex flex-wrap gap-2 relative z-10">
                {skillGroup.items.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-3 py-1.5 text-xs font-semibold tracking-wider rounded-lg bg-white/[0.03] text-slate-300 border border-white/[0.05] group-hover:border-[#00f0ff]/30 hover:text-white hover:bg-[#00f0ff]/10 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSkills;
