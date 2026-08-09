import React from 'react';
import { motion } from 'framer-motion';
import { FaBookOpen, FaChartBar, FaDatabase, FaLayerGroup, FaChartPie } from 'react-icons/fa';
import { SiPython } from 'react-icons/si';

const getLearningIcon = (name) => {
  switch (name) {
    case 'Pandas': return <SiPython className="text-blue-400 text-xl" />;
    case 'NumPy': return <FaLayerGroup className="text-cyan-400 text-xl" />;
    case 'PySpark': return <FaDatabase className="text-orange-400 text-xl" />;
    case 'Power BI': return <FaChartPie className="text-amber-400 text-xl" />;
    default: return <FaChartBar className="text-emerald-400 text-xl" />;
  }
};

export const CurrentlyLearning = ({ learningList }) => {
  return (
    <section className="py-20 relative z-10 bg-section-learning border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider">
            <FaBookOpen className="text-xs" />
            <span>Expanding Technical Horizons</span>
          </div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Currently <span className="gradient-text-accent">Learning & Expanding</span>
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Continuously broadening my skillset into data analysis, big data processing, and business analytics tools alongside core engineering.
          </p>
        </div>

        {/* Learning Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {learningList.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-700/80 space-y-3 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getLearningIcon(item.name)}
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {item.level}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-display font-bold text-white group-hover:text-purple-300 transition-colors">
                  {item.name}
                </h3>
                <span className="text-xs font-mono text-emerald-400 block mt-0.5">
                  {item.category}
                </span>
              </div>

              <p className="text-slate-300 text-xs leading-relaxed pt-1">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
