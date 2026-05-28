import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { Download, Mail, Code, Sparkles, Zap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const { profile } = portfolioData;

  const revealVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    })
  };

  const floatVariants = {
    float: {
      y: [0, -15, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pt-0">
      {/* Full-screen dynamic mesh gradient */}
      <div className="absolute inset-0 z-0 mesh-bg opacity-40"></div>

      {/* Floating Particles */}
      <div className="particles-container">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 10 + 10}s`
            }}
          />
        ))}
      </div>

      {/* Vignette overlay for depth */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#0a0a0a_100%)]"></div>

      <div className="z-10 relative w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center mt-12 lg:mt-16">

        {/* Left Column: Text */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 order-2 lg:order-1">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-panel relative overflow-hidden group cursor-default"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00f0ff]/20 to-[#00ff66]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </motion.div>
          <div className="overflow-visible w-full">
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={revealVariants}
              className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold tracking-tighter text-white leading-tight"
            >
              Hi, I'm <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#00ff66] drop-shadow-[0_0_20px_rgba(0,240,255,0.4)] inline-block mt-2 lg:mt-0">
                {profile.name}
              </span>
            </motion.h1>
          </div>

          <div className="h-[40px] md:h-[48px] w-full flex justify-center lg:justify-start">
            <motion.h2
              custom={2}
              initial="hidden"
              animate="visible"
              variants={revealVariants}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-300"
            >
              <Typewriter
                words={[profile.title, 'Creative Problem Solver', 'UI/UX Enthusiast']}
                loop={true}
                cursor
                cursorStyle='_'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </motion.h2>
          </div>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            className="max-w-xl text-lg md:text-xl text-slate-400 leading-relaxed mt-2"
          >
            A driven full-stack developer blending deep technical precision with creative expression. I build high-performance web applications and design immersive user interfaces.
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            className="flex flex-wrap justify-center lg:justify-start gap-5 mt-6"
          >

          </motion.div>
        </div>

        {/* Right Column: Image */}
        <div className="relative flex justify-center items-center order-1 lg:order-2 mb-12 lg:mb-0 -mt-12">
          {/* Decorative Elements behind image */}


          <motion.div
            variants={floatVariants}
            animate="float"
            className="relative group cursor-pointer z-10"
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Hover Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-r from-[#00f0ff] to-[#00ff66] blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>

            {/* The Image (No border) */}
            <div className="relative w-[460px] h-[540px] sm:w-[540px] sm:h-[640px] lg:w-[660px] lg:h-[800px] overflow-hidden">
              {/* Inner glow on image hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent z-10 opacity-70 group-hover:opacity-40 transition-opacity duration-500"></div>
              <motion.img
                src="/images/Basanta%20Upadhyaya.png"
                alt={profile.name}
                className="w-full h-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-110 filter saturate-100 group-hover:saturate-125"
              />

              {/* Overlay elements inside image on hover */}
              <div className="absolute bottom-6 left-6 z-20 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out delay-100">
                <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md text-white text-sm font-semibold border border-white/20 flex items-center gap-2">
                  <Code className="w-4 h-4 text-[#00f0ff]" /> Developer
                </span>
              </div>
              <div className="absolute bottom-6 right-6 z-20 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out delay-200">
                <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-semibold border border-white/20 shadow-[0_0_15px_rgba(0,255,102,0.4)] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#00ff66]" /> Designer
                </span>
              </div>
            </div>

            {/* Floating Badges outside the image */}
            <motion.div
              className="absolute -top-5 -right-5 lg:-top-8 lg:-right-8 bg-[#0a0a0a]/90 backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(0,240,255,0.2)]"
              animate={{ y: [0, 12, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Code className="text-[#00f0ff] w-6 h-6 sm:w-8 sm:h-8" />
            </motion.div>

            <motion.div
              className="absolute -bottom-5 -left-5 lg:-bottom-8 lg:-left-8 bg-[#0a0a0a]/90 backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(0,255,102,0.2)]"
              animate={{ y: [0, -12, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <Sparkles className="text-[#00ff66] w-6 h-6 sm:w-8 sm:h-8" />
            </motion.div>

            <motion.div
              className="absolute top-1/2 -right-6 lg:-right-10 bg-[#0a0a0a]/90 backdrop-blur-xl p-2.5 sm:p-3 rounded-full border border-white/10 shadow-[0_0_20px_rgba(250,204,21,0.2)]"
              animate={{ x: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            >
              <Zap className="text-yellow-400 w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
