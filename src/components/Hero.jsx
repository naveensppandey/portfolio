import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFileDownload, FaArrowRight, FaMapMarkerAlt, FaCode } from 'react-icons/fa';
import { SiSpringboot, SiSelenium, SiMysql, SiPython } from 'react-icons/si';
import { TerminalVisual } from './TerminalVisual';

export const Hero = ({ personalInfo, socialLinks }) => {
  const githubMain = socialLinks?.github || "https://github.com/naveensppandey";
  const githubSecondary = socialLinks?.githubSecondary || "https://github.com/pandeynaveen360";

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-section-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column - Introduction & Call to Actions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col space-y-6 text-left"
          >
            {/* Status & Location Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 text-xs font-mono w-fit backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Software & Quality Engineering</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-300 flex items-center gap-1">
                <FaMapMarkerAlt className="text-emerald-400 text-[10px]" /> Greater Noida, IN
              </span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                Hello, I'm
              </h2>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
                Naveen <span className="gradient-text-emerald">Pandey</span>
              </h1>
              <div className="flex items-center gap-3 pt-1">
                <span className="text-base sm:text-lg lg:text-xl font-semibold text-slate-200 font-mono flex items-center gap-2">
                  <FaCode className="text-emerald-400 text-lg" />
                  Software Engineer | Backend | Testing & Automation
                </span>
              </div>
            </div>

            {/* Short Tagline Bio */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-xl font-normal">
              "{personalInfo.shortBio}"
            </p>

            {/* Tech Pill Highlights */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-200 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Java & Spring Boot
              </span>
              <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-200 font-mono flex items-center gap-1.5">
                <SiSelenium className="text-blue-400" /> Selenium & REST Assured
              </span>
              <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-200 font-mono flex items-center gap-1.5">
                <SiMysql className="text-cyan-400" /> MySQL & REST APIs
              </span>
              <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-200 font-mono flex items-center gap-1.5">
                <SiPython className="text-amber-400" /> AI / ML & Data Tools
              </span>
            </div>

            {/* Action Buttons & Social Links */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all duration-300 flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <FaArrowRight className="text-xs" />
              </a>

              <a
                href={personalInfo.resumePath}
                download
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-100 font-semibold text-sm border border-slate-700 hover:border-emerald-500/40 transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
              >
                <FaFileDownload className="text-emerald-400" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                className="px-5 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white font-medium text-sm border border-slate-700 transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            {/* Both GitHub Accounts & LinkedIn Icons */}
            <div className="pt-2 flex items-center gap-3 text-slate-300 text-lg">
              <span className="text-xs font-mono text-slate-400">GitHubs:</span>
              <a
                href={githubMain}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono"
                title="Primary GitHub: naveensppandey"
              >
                <FaGithub className="text-base" /> naveensppandey
              </a>
              <a
                href={githubSecondary}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono"
                title="Projects GitHub: pandeynaveen360"
              >
                <FaGithub className="text-base text-emerald-400" /> pandeynaveen360
              </a>
              <a
                href={socialLinks?.linkedin || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 border border-slate-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-all cursor-pointer"
                title="LinkedIn Profile"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>

          {/* Right Hero Column - Interactive Terminal Visualizer */}
          <div className="lg:col-span-6 w-full">
            <TerminalVisual />
          </div>

        </div>
      </div>
    </section>
  );
};
