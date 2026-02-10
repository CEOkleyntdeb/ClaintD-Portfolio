
import React from 'react';
import { Linkedin, Instagram, Github, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const socialLinks = [
    { icon: <Linkedin size={20} />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <Instagram size={20} />, href: 'https://instagram.com', label: 'Instagram' },
    { icon: <Github size={20} />, href: 'https://github.com', label: 'GitHub' },
  ];

  return (
    <footer className="relative py-16 px-6 md:px-20 border-t border-white/5 bg-black">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo/Brand */}
        <div className="text-2xl font-bold tracking-tight hover:text-green-500 transition-all duration-300 cursor-pointer group">
          Claint<span className="text-white/70 group-hover:text-green-400 transition-all duration-300">D</span>
        </div>

        {/* Copyright */}
        <div className="text-white/30 text-sm text-center order-3 md:order-2">
          <p>&copy; {new Date().getFullYear()} ClaintD. Reimagined by Senior Frontend Engineer.</p>
        </div>

        {/* Socials & Back to Top */}
        <div className="flex items-center space-x-6 order-2 md:order-3">
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
          
          <div className="w-[1px] h-8 bg-white/10 hidden md:block"></div>

          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-2 text-white/40 hover:text-white transition-colors duration-300"
            aria-label="Back to top"
          >
            <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">Back to top</span>
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-green-500 group-hover:text-black transition-all duration-500">
              <ArrowUp size={18} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
