import React from 'react';
import { ArrowRight, Download, Linkedin, Instagram, Github, Globe } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 md:px-12 lg:px-20 2xl:px-32 overflow-hidden hero-glow">
      <div className="container mx-auto max-w-[1600px] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Content Area */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10 order-1">
            
            {/* Horizontal space / spacer div before greeting */}
            <div className="h-16 md:h-24 lg:h-32 w-full"></div>

            {/* Greeting */}
            <div className="animate-fade-in-up opacity-0">
              <p className="text-emerald-500 font-bold tracking-[0.25em] text-xs md:text-sm uppercase mb-6 bg-emerald-500/10 px-4 py-2 rounded-full inline-block">
                HELLO THERE, WELCOME TO MY SITE
              </p>
            </div>

            {/* Name & Headline */}
            <div className="animate-fade-in-up delay-100 opacity-0 mb-6">
              <h2 className="text-3xl md:text-5xl font-medium text-white/80 mb-2">
                I'm Claint Dave
              </h2>
              <h1 className="text-3xl sm:text-4xl md:text-6xl 2xl:text-7xl font-extrabold tracking-tight leading-[1.1]">
                <span className="text-gradient">An AI Automation Specialist & </span>
                <span className="text-emerald-500">Workflow Architect</span>
              </h1>
            </div>

            {/* Description */}
            <div className="animate-fade-in-up delay-200 opacity-0 mb-10 max-w-2xl">
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
                Designing user-friendly interfaces and seamless user experiences through advanced automation and intelligent architectural workflows.
              </p>
            </div>

            {/* Buttons - Mobile Stacked, Desktop Row */}
            <div className="animate-fade-in-up delay-300 opacity-0 flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-12">
              <button className="flex items-center justify-center space-x-2 bg-white text-black hover:bg-emerald-500 hover:text-white px-8 py-5 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-xl shadow-white/5">
                <span className="text-lg">Let's Talk</span>
                <ArrowRight size={22} />
              </button>
              <button className="flex items-center justify-center space-x-2 border border-slate-800 bg-slate-900/50 text-white hover:bg-slate-800 px-8 py-5 rounded-2xl font-bold transition-all duration-300 backdrop-blur-sm">
                <span className="text-lg">Download CV</span>
                <Download size={22} />
              </button>
            </div>

            {/* Socials - Desktop Hidden here */}
            <div className="animate-fade-in-up delay-500 opacity-0 hidden lg:flex items-center space-x-8 text-slate-500">
              <a href="#" className="hover:text-emerald-500 transition-colors"><Linkedin size={24} /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><Instagram size={24} /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><Github size={24} /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><Globe size={24} /></a>
            </div>
          </div>

          {/* Visual Side (Portrait) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center order-2 lg:order-2">
            
            <div className="relative animate-scale-in opacity-0 mb-12 lg:mb-16">
              {/* Decorative background glow - Adjusted to Blue to match the portrait's background */}
              <div className="absolute inset-0 bg-blue-600/20 blur-[120px] rounded-full -z-10 animate-pulse"></div>
              
              {/* Formal Portrait Image with professional styling */}
              <div className="relative group">
                {/* Border Gradient - Bridges the Blue image with the Emerald site theme */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/30 to-emerald-500/30 rounded-[44px] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Claint Dave"
                  className="relative w-64 h-80 sm:w-80 sm:h-[420px] lg:w-[420px] lg:h-[560px] rounded-[40px] object-cover shadow-2xl border border-white/10 transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Stats Row */}
            <div className="animate-fade-in-up delay-300 opacity-0 grid grid-cols-3 gap-8 md:gap-12 w-full max-w-lg lg:max-w-none">
              <StatItem number="07+" label="Years of experience" />
              <StatItem number="750+" label="Projects delivered" />
              <StatItem number="07+" label="Countries served" />
            </div>
          </div>

        </div>

        {/* Bottom Bar: Trusted By */}
        <div className="mt-16 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-6 opacity-0 animate-fade-in-up delay-500">
           <div className="flex items-center gap-4 text-slate-500">
              <span className="text-xs uppercase tracking-widest font-bold">Trusted by</span>
              <div className="flex items-center -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Client"
                    className="w-10 h-10 rounded-full border-2 border-[#030712]"
                  />
                ))}
                <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-[#030712] flex items-center justify-center text-[10px] font-bold">
                  +650
                </div>
              </div>
           </div>
           
           {/* Socials for Mobile */}
           <div className="lg:hidden flex items-center space-x-6 text-slate-500">
              <Linkedin size={20} />
              <Instagram size={20} />
              <Github size={20} />
              <Globe size={20} />
           </div>
        </div>
      </div>
    </section>
  );
};

const StatItem: React.FC<{ number: string; label: string }> = ({ number, label }) => (
  <div className="flex flex-col items-center lg:items-start space-y-1">
    <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter">
      {number}
    </span>
    <span className="text-[10px] sm:text-xs text-slate-500 uppercase font-bold tracking-widest text-center lg:text-left leading-tight">
      {label}
    </span>
  </div>
);

export default Hero;