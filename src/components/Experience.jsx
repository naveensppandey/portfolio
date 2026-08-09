import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle, FaVial } from 'react-icons/fa';

export const Experience = ({ experience }) => {
  return (
    <section id="experience" className="py-24 relative z-10 bg-section-experience">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>Industry Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Professional <span className="gradient-text-emerald">Experience</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Enterprise software testing, test automation, performance evaluation, and quality engineering practices.
          </p>
        </div>

        {/* Experience Timeline Stream */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Bar */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-8 w-0.5 bg-slate-800"></div>

          <div className="space-y-12">
            {experience.map((exp, idx) => (
              <motion.div
                key={exp.id || idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative pl-12 sm:pl-20"
              >
                {/* Timeline Icon Badge */}
                <div className="absolute left-0 top-0.5 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-slate-900 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center text-sm sm:text-base shadow-lg shadow-emerald-950/40 z-10">
                  <FaVial />
                </div>

                {/* Main Content Card */}
                <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-700/80 space-y-4 hover:border-emerald-500/40 transition-all duration-300">
                  
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/80 pb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-display font-bold text-white">
                          {exp.role}
                        </h3>
                        {exp.status && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold">
                            {exp.status}
                          </span>
                        )}
                      </div>
                      <p className="text-emerald-400 font-mono text-sm font-semibold mt-1 flex items-center gap-2">
                        <span>{exp.company}</span>
                        <span className="text-slate-500">|</span>
                        <span className="text-blue-400 font-mono font-medium">{exp.domainType || "Testing & Automation Focus"}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 w-fit">
                      <FaCalendarAlt className="text-emerald-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Primary Work Focus Banner */}
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-blue-500/30 text-xs font-mono text-blue-300 flex items-center justify-between">
                    <span>Focus Area: Manual & Automated Software Quality Engineering</span>
                    <span className="text-[10px] text-slate-400">SDLC / STLC</span>
                  </div>

                  {/* Key Responsibilities List */}
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                      Key Responsibilities & Deliverables:
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-200">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3 leading-relaxed">
                          <FaCheckCircle className="text-emerald-400 text-xs mt-1 shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Pills */}
                  {exp.technologies && (
                    <div className="pt-4 border-t border-slate-700/80 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-slate-400 mr-2">Tools & Skills:</span>
                      {exp.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
