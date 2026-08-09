import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaCheckCircle, FaAward } from 'react-icons/fa';

export const Education = ({ education }) => {
  return (
    <section id="education" className="py-24 relative z-10 bg-section-education border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Education & <span className="gradient-text-emerald">Academics</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Bachelor of Technology degree in Computer Science Engineering (AI/ML) and academic background.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {/* Primary B.Tech Degree Card */}
          {education.filter(e => e.isPrimary).map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-emerald-500/40 bg-slate-900/90 shadow-xl shadow-emerald-950/20 relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold">
                Primary Degree
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-2xl shrink-0">
                  <FaGraduationCap />
                </div>

                <div className="space-y-4 flex-1">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-emerald-400 font-mono text-sm font-semibold mt-1">
                      {edu.field}
                    </p>
                    <p className="text-slate-300 text-sm mt-0.5">
                      {edu.institution} <span className="text-slate-500">|</span> {edu.location}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-200">
                    <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-700">
                      <FaCalendarAlt className="text-emerald-400" /> {edu.period}
                    </span>
                    <span className="flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/30 text-emerald-300 font-bold">
                      <FaAward /> {edu.grade}
                    </span>
                  </div>

                  {edu.highlights && (
                    <div className="pt-3 border-t border-slate-700/80 space-y-2">
                      {edu.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <FaCheckCircle className="text-emerald-400 text-xs mt-1 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Secondary Schooling Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {education.filter(e => !e.isPrimary).map((edu, idx) => (
              <motion.div
                key={edu.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 rounded-2xl border border-slate-700/80 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">School Education</span>
                  <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-emerald-400 text-xs font-mono font-bold">
                    Score: {edu.grade}
                  </span>
                </div>
                <h3 className="text-lg font-display font-semibold text-white">
                  {edu.degree}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  {edu.field}
                </p>
                <p className="text-xs text-slate-300 mt-2">
                  {edu.institution} <span className="text-slate-500">|</span> <span className="font-mono text-emerald-400">{edu.period}</span>
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
