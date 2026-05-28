import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaGithub as Github, FaTwitter as Twitter, FaFacebookF as Facebook, FaInstagram as Instagram } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const { profile } = portfolioData;

  return (
    <footer id="contact" className="relative pt-24 pb-8 border-t border-white/[0.05]">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-[#00f0ff]/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-6">
                <span className="text-xs font-bold text-[#00f0ff] tracking-widest uppercase">Let's Connect</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
                Ready to build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#00ff66]">extraordinary?</span>
              </h3>
              <p className="text-slate-400 max-w-md text-lg font-light leading-relaxed">
                Whether you have a question, a project proposal, or just want to say hi, I'm always open to discussing new opportunities.
              </p>
            </div>

            <div className="space-y-6 pt-4">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-6 text-slate-300 hover:text-[#00f0ff] transition-all group">
                <div className="p-4 rounded-2xl glass-panel group-hover:bg-[#00f0ff]/10 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Email</span>
                  <span className="font-medium text-lg">{profile.email}</span>
                </div>
              </a>
              <a href={`tel:${profile.phone}`} className="flex items-center gap-6 text-slate-300 hover:text-[#00ff66] transition-all group">
                <div className="p-4 rounded-2xl glass-panel group-hover:bg-[#00ff66]/10 group-hover:shadow-[0_0_20px_rgba(0,255,102,0.3)] transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Phone</span>
                  <span className="font-medium text-lg">{profile.phone}</span>
                </div>
              </a>
              <div className="flex items-center gap-6 text-slate-300">
                <div className="p-4 rounded-2xl glass-panel">
                  <MapPin className="w-6 h-6 text-slate-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Location</span>
                  <span className="font-medium text-lg">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form - Business Card Look */}
          <div className="glass-panel p-8 md:p-10 rounded-[2rem] relative overflow-hidden group hover:shadow-[0_0_50px_rgba(0,240,255,0.1)] transition-all duration-500 border-white/[0.1]">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />
            <h4 className="text-2xl font-bold text-white mb-8 tracking-wide">Send a Message</h4>
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="YOUR NAME"
                  className="w-full bg-black/40 border-b border-white/[0.1] px-4 py-4 text-white placeholder:text-slate-500 placeholder:tracking-widest placeholder:text-xs font-medium focus:outline-none focus:border-[#00f0ff] focus:bg-white/[0.02] transition-all rounded-t-xl"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="YOUR EMAIL"
                  className="w-full bg-black/40 border-b border-white/[0.1] px-4 py-4 text-white placeholder:text-slate-500 placeholder:tracking-widest placeholder:text-xs font-medium focus:outline-none focus:border-[#00ff66] focus:bg-white/[0.02] transition-all rounded-t-xl"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="YOUR MESSAGE"
                  className="w-full bg-black/40 border-b border-white/[0.1] px-4 py-4 text-white placeholder:text-slate-500 placeholder:tracking-widest placeholder:text-xs font-medium focus:outline-none focus:border-[#00f0ff] focus:bg-white/[0.02] transition-all resize-none rounded-t-xl"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#00f0ff] to-[#00ff66] text-black font-bold tracking-widest uppercase rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all hover:scale-[1.02] active:scale-95 mt-4"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/[0.05] gap-6">
          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href={profile.socials?.github || "#"} target="_blank" rel="noopener noreferrer" className="p-3 text-slate-400 glass-panel rounded-full hover:text-[#00f0ff] hover:border-[#00f0ff]/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all">
              <Github className="w-5 h-5" />
            </a>
            <a href={profile.socials?.twitter || "#"} target="_blank" rel="noopener noreferrer" className="p-3 text-slate-400 glass-panel rounded-full hover:text-purple-400 hover:border-purple-400/50 hover:shadow-[0_0_20px_rgba(192,132,252,0.4)] transition-all">
              <Twitter className="w-5 h-5" />
            </a>
            <a href={profile.socials?.facebook || "#"} target="_blank" rel="noopener noreferrer" className="p-3 text-slate-400 glass-panel rounded-full hover:text-blue-500 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href={profile.socials?.instagram || "#"} target="_blank" rel="noopener noreferrer" className="p-3 text-slate-400 glass-panel rounded-full hover:text-pink-500 hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
