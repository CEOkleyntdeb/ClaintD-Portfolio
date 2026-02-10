import React from 'react';
import { Zap } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-6 py-3 md:px-8 md:py-4 rounded-full flex items-center justify-between transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:border-emerald-500/30">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.4)]">
            <div className="w-6 h-6 rounded-full bg-[#030014] flex items-center justify-center">
              <Zap size={14} className="text-white fill-current" />
            </div>
          </div>
          <span className="font-bold tracking-wider text-sm hidden sm:block text-white">
            NEON<span className="text-emerald-400">AI</span>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-slate-300">
          <a href="#home" className="hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Home</a>
          <a href="#about" className="hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">About</a>
          <a href="#projects" className="hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Projects</a>
          <a href="#ai-studio" className="text-emerald-400 hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">AI Studio</a>
        </div>

        {/* CTA Button */}
        <button className="px-5 py-2 bg-white text-black text-xs md:text-sm font-bold rounded-full hover:bg-emerald-500 hover:text-white transition-all shadow-[0_0_10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]">
          Join waitlist
        </button>
      </div>
    </nav>
  );
};

export default Navbar;