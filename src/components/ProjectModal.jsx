import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';
import { FaGithub, FaExternalLinkAlt, FaServer, FaLightbulb, FaCheckCircle, FaExclamationTriangle, FaGraduationCap } from 'react-icons/fa';
import { SiSpringboot, SiMysql } from 'react-icons/si';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Banner */}
          <div className="relative h-48 sm:h-64 w-full bg-slate-950 overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover opacity-40 mix-blend-luminosity scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors z-20 cursor-pointer"
              aria-label="Close Project Details"
            >
              <HiX className="text-xl" />
            </button>

            {/* Title Overlay */}
            <div className="absolute bottom-4 left-6 right-6">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  {project.category}
                </span>
                {project.isPlaceholder && (
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    Template / Placeholder
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                {project.title}
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm font-mono mt-0.5">
                {project.subtitle}
              </p>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto custom-scrollbar flex-1 text-slate-200">
            
            {/* Tech Badges */}
            <div className="flex flex-wrap items-center gap-2 pb-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                    tech.includes('Java') || tech.includes('Spring')
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-semibold'
                      : 'bg-slate-800/80 border-slate-700 text-slate-300'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-950/70 border border-red-500/20 space-y-2">
                <h4 className="text-xs font-mono text-red-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <FaExclamationTriangle /> Problem Statement
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-emerald-500/20 space-y-2">
                <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <FaLightbulb /> Architecture Solution
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Java Backend Architecture Deep Dive */}
            {project.backendArchitecture && (
              <div className="p-5 rounded-xl bg-slate-950/90 border border-emerald-500/30 space-y-2">
                <h3 className="text-sm font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-2 font-semibold">
                  <FaServer className="text-emerald-400" /> Java / Spring Boot Backend Architecture
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono">
                  {project.backendArchitecture}
                </p>
              </div>
            )}

            {/* Features List */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider font-semibold">
                Key Platform Features:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
                    <FaCheckCircle className="text-emerald-400 text-xs mt-1 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* My Contribution */}
            {project.myContribution && (
              <div className="space-y-2">
                <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  My Contribution:
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 bg-slate-950/50 p-4 rounded-xl border border-slate-800 leading-relaxed">
                  {project.myContribution}
                </p>
              </div>
            )}

            {/* Challenges & Learnings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.challenges && (
                <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 space-y-2">
                  <h4 className="text-xs font-mono text-amber-400 uppercase tracking-wider font-semibold">
                    Technical Challenges
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {project.challenges}
                  </p>
                </div>
              )}

              {project.learnings && (
                <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 space-y-2">
                  <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                    <FaGraduationCap /> Key Learnings
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {project.learnings}
                  </p>
                </div>
              )}
            </div>

          </div>

          {/* Modal Footer Actions */}
          <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <FaGithub className="text-sm" /> GitHub Repository
                </a>
              ) : (
                <span className="text-xs font-mono text-slate-500 italic">
                  [GitHub URL configurable in portfolioData.js]
                </span>
              )}

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <FaExternalLinkAlt className="text-xs" /> Live Demo
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors cursor-pointer"
            >
              Close Window
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
