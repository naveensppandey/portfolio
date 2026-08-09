import React from 'react';
import { FaCode, FaArrowUp, FaHeart } from 'react-icons/fa';

export const Footer = ({ personalInfo }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative z-10 bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Copyright */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-900 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <FaCode />
            </div>
            <div>
              <span className="text-sm font-display font-bold text-white tracking-wide">
                Naveen<span className="text-emerald-400">.dev</span>
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                © {new Date().getFullYear()} Naveen Pandey. All rights reserved.
              </p>
            </div>
          </div>

          {/* Core Tagline */}
          <div className="text-center md:text-left text-slate-400 text-xs">
            Built with <span className="text-emerald-400 font-semibold">React, Spring Boot mindset & Tailwind CSS</span>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-emerald-400 border border-slate-800 hover:border-emerald-500/40 transition-all cursor-pointer flex items-center gap-2"
            title="Back to Top"
          >
            <span>Back to Top</span>
            <FaArrowUp className="text-xs" />
          </button>

        </div>
      </div>
    </footer>
  );
};
