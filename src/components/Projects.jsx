import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ShoppingBag, Palette, ShieldCheck, Terminal, Layers, Globe, Code, ArrowUpRight } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

// Theme-specific, interactive preview mockups for each project with custom responsive hover animations
const ProjectPreview = ({ title }) => {
  if (title === "F1 Insight") {
    return (
      <div className="h-48 bg-black/60 relative overflow-hidden flex flex-col justify-between p-5 border-b border-white/[0.05]">
        {/* Speedometer telemetry bg glow */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#00f0ff_0%,_transparent_75%)] group-hover:opacity-40 transition-opacity duration-500" />

        <div className="flex justify-between items-center z-10">
          <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            TELEMETRY ACTIVE
          </span>
          <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-300 transition-colors">LAP 14 / 56</span>
        </div>

        {/* Animated telemetry bars */}
        <div className="flex items-end justify-center gap-2 h-20 z-10">
          <div className="w-2.5 bg-[#00f0ff]/20 h-10 rounded-t group-hover:h-14 group-hover:bg-[#00f0ff]/40 transition-all duration-300" />
          <div className="w-2.5 bg-[#00f0ff]/30 h-16 rounded-t group-hover:h-24 group-hover:bg-[#00f0ff]/50 transition-all duration-300" />
          <div className="w-2.5 bg-[#00f0ff]/50 h-24 rounded-t animate-pulse group-hover:h-32 group-hover:bg-[#00f0ff]/70 transition-all duration-300" />
          <div className="w-2.5 bg-[#00ff66]/80 h-32 rounded-t group-hover:h-28 group-hover:bg-[#00ff66] transition-all duration-300" />
          <div className="w-2.5 bg-[#00f0ff]/40 h-14 rounded-t group-hover:h-20 group-hover:bg-[#00f0ff]/60 transition-all duration-300" />
          <div className="w-2.5 bg-[#00f0ff]/20 h-8 rounded-t group-hover:h-12 group-hover:bg-[#00f0ff]/40 transition-all duration-300" />
        </div>

        <div className="flex justify-between items-center text-[10px] font-mono z-10 text-slate-400">
          <span className="group-hover:text-[#00f0ff] transition-colors">SPEED: 312 KM/H</span>
          <span className="text-[#00ff66] font-bold group-hover:shadow-[0_0_10px_rgba(0,255,102,0.4)]">DELTA: -0.142S</span>
        </div>
      </div>
    );
  }

  if (title === "Full-Stack E-commerce Platform") {
    return (
      <div className="h-48 bg-black/60 relative overflow-hidden flex flex-col justify-between p-5 border-b border-white/[0.05]">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#00ff66_0%,_transparent_75%)] group-hover:opacity-40 transition-opacity duration-500" />

        <div className="flex justify-between items-center z-10">
          <span className="text-[10px] font-mono tracking-widest text-[#00ff66] uppercase flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#00ff66] group-hover:animate-bounce" /> E-STORE SERVICE
          </span>
          <span className="text-[10px] font-mono text-[#00ff66] bg-[#00ff66]/10 px-2 py-0.5 rounded border border-[#00ff66]/20">HTTPS SECURE</span>
        </div>

        {/* Line Chart drawing animation */}
        <div className="flex items-center justify-center h-20 z-10">
          <svg className="w-full h-16 stroke-[#00ff66] drop-shadow-[0_0_8px_rgba(0,255,102,0.4)]" viewBox="0 0 100 30" fill="none">
            <path
              d="M0,25 Q15,8 30,22 T60,6 T90,10"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-dash"
              style={{ strokeDasharray: '6', animationDuration: '1.2s' }}
            />
            <circle cx="90" cy="10" r="3.5" fill="#00ff66" className="animate-pulse" />
          </svg>
        </div>

        <div className="flex justify-between items-center text-[10px] font-mono z-10 text-slate-400">
          <span className="group-hover:text-[#00ff66] transition-colors">CONVERSION: +24%</span>
          <span className="text-[#00ff66] font-extrabold">$2,540.00 USD</span>
        </div>
      </div>
    );
  }

  // Creative Art Showcase / Default Design Preview
  return (
    <div className="h-48 bg-black/60 relative overflow-hidden flex flex-col justify-between p-5 border-b border-white/[0.05]">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#ff007f_0%,_transparent_75%)] group-hover:opacity-40 transition-opacity duration-500" />

      <div className="flex justify-between items-center z-10">
        <span className="text-[10px] font-mono tracking-widest text-[#ff007f] uppercase flex items-center gap-2">
          <Palette className="w-4 h-4 text-[#ff007f] group-hover:rotate-12 transition-transform" /> VECTOR CANVAS
        </span>
        <span className="text-[10px] font-mono text-slate-500">FIGMA + SKETCHES</span>
      </div>

      {/* Visual art composition - Fluid glassmorphic blobs that float and scale up on hover */}
      <div className="relative flex items-center justify-center h-20 z-10 overflow-hidden rounded-xl">
        <div className="absolute w-12 h-12 rounded-full bg-[#00f0ff]/30 blur-md top-1/2 left-1/4 -translate-y-1/2 group-hover:scale-125 group-hover:translate-x-4 transition-all duration-700" />
        <div className="absolute w-10 h-10 rounded-full bg-[#ff007f]/40 blur-md top-4 right-1/4 group-hover:scale-125 group-hover:-translate-y-2 transition-all duration-700" />
        <div className="absolute w-8 h-8 rounded-full bg-[#00ff66]/30 blur-md bottom-2 right-1/3 group-hover:scale-125 group-hover:-translate-x-4 transition-all duration-700" />

        <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md flex items-center justify-center group-hover:rotate-12 transition-all duration-500 shadow-lg">
          <Palette className="w-6 h-6 text-white" />
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono z-10 text-slate-400">
        <span>CURATED PALETTES</span>
        <span className="text-[#ff007f] font-extrabold uppercase">100% PERFECT</span>
      </div>
    </div>
  );
};

const Projects = () => {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');

  const filterCategories = [
    { name: 'All', label: 'All Projects' },
    { name: 'development', label: 'Full-Stack Dev' }

  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-[#00ff66]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-6"
        >
          <span className="text-xs font-bold text-[#00f0ff] tracking-widest uppercase">Portfolio</span>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-8"
        >
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#00ff66]">Projects</span>
        </motion.h3>

        {/* Categories Filtering Menu */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 max-w-xl mx-auto"
        >
          {filterCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveFilter(category.name)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all duration-300 relative ${activeFilter === category.name
                  ? 'bg-gradient-to-r from-[#00f0ff] to-[#00ff66] text-black border-transparent font-extrabold shadow-[0_0_20px_rgba(0,240,255,0.35)]'
                  : 'glass-panel text-slate-400 border-white/[0.05] hover:text-white hover:border-[#00f0ff]/30'
                }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Redesigned: 2-column layout (exactly 2 projects in a row on desktop/large screens) */}
      <motion.div
        layout
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto relative z-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.title}
              variants={itemVariants}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ duration: 0.4 }}
              className="group relative rounded-3xl glass-panel overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,240,255,0.2)] hover:border-white/[0.15] flex flex-col h-full"
            >
              {/* Theme-Specific Interactive Mockup Preview */}
              <ProjectPreview title={project.title} />

              {/* Card Body */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-2xl font-extrabold text-white group-hover:text-[#00f0ff] transition-colors leading-tight">
                    {project.title}
                  </h4>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all p-2 glass-panel rounded-full hover:scale-110 active:scale-95"
                    title="View GitHub Repository"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow font-light">
                  {project.description}
                </p>

                {/* Tech tags list with glowing hover accents */}
                <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-white/[0.05]">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1.5 text-[10px] font-extrabold tracking-widest uppercase rounded-lg bg-white/[0.02] text-slate-300 border border-white/[0.05] group-hover:border-[#00f0ff]/20 group-hover:bg-[#00f0ff]/5 group-hover:text-white transition-all cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;
