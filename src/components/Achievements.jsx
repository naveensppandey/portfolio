import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaTrophy, FaGitAlt, FaTerminal, FaCheckCircle } from 'react-icons/fa';
import { Brain } from 'lucide-react';

const statIcons = {
  Code: FaCode,
  Terminal: FaTerminal,
  Trophy: FaTrophy,
  GitCommit: FaGitAlt
};

export const Achievements = ({ achievements }) => {
  return (
    <section id="achievements" className="py-24 relative z-10 bg-section-achievements border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>Problem Solving Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            DSA & <span className="gradient-text-emerald">Achievements</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Algorithmic problem-solving milestones across Data Structures & Algorithms challenges.
          </p>
        </div>

        {/* Top Featured DSA Stat Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-12 glass-card p-8 rounded-3xl border border-emerald-500/40 bg-slate-900/90 text-center relative overflow-hidden shadow-2xl shadow-emerald-950/30"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-3xl mx-auto shadow-inner">
              <Brain />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-semibold">
                Core Problem Solving Milestone
              </span>
              <h3 className="text-4xl sm:text-5xl font-display font-extrabold text-white">
                {achievements.dsaHeadline}
              </h3>
            </div>

            <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {achievements.dsaSubtext}
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-200">
              <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 flex items-center gap-1.5 font-semibold">
                <FaCheckCircle className="text-xs" /> Arrays & Strings
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 flex items-center gap-1.5 font-semibold">
                <FaCheckCircle className="text-xs" /> Trees & Graphs
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 flex items-center gap-1.5 font-semibold">
                <FaCheckCircle className="text-xs" /> Dynamic Programming
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 flex items-center gap-1.5 font-semibold">
                <FaCheckCircle className="text-xs" /> Recursion & Backtracking
              </span>
            </div>
          </div>
        </motion.div>

        {/* 4 Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {achievements.stats.map((stat, idx) => {
            const IconComponent = statIcons[stat.icon] || FaCode;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`glass-card p-6 rounded-2xl border text-center space-y-3 transition-all duration-300 ${
                  stat.highlight
                    ? 'border-emerald-500/40 bg-slate-900/90 shadow-lg shadow-emerald-950/20'
                    : 'border-slate-700/80 bg-slate-900/70'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-700 text-emerald-400 flex items-center justify-center text-xl mx-auto">
                  <IconComponent />
                </div>
                <div>
                  <div className="text-2xl font-display font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono text-slate-300 mt-1">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
