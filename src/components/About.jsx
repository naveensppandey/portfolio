import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaServer, 
  FaCode, 
  FaDatabase, 
  FaCheckCircle, 
  FaBrain, 
  FaGraduationCap,
  FaCheck,
  FaVial
} from 'react-icons/fa';
import { Sparkles } from 'lucide-react';

const iconMap = {
  Server: FaServer,
  Code2: FaCode,
  Database: FaDatabase,
  CheckCircle2: FaVial,
  Brain: FaBrain,
  Sparkles: Sparkles,
};

export const About = ({ personalInfo, aboutCards }) => {
  return (
    <section id="about" className="py-24 relative z-10 bg-section-about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>About My Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Software Engineering & <span className="gradient-text-emerald">Quality Automation</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Computer Science & Engineering student (AI/ML) with experience in software development, backend systems, automated testing, and data tools.
          </p>
        </div>

        {/* Top Bio Highlights Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Bio Overview Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-2xl border border-slate-700/80 space-y-4"
          >
            <h3 className="text-xl font-display font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-6 rounded-full bg-emerald-400"></span>
              Engineering Background & Technical Profile
            </h3>
            
            <div className="space-y-3 text-slate-200 text-sm sm:text-base leading-relaxed">
              {personalInfo.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-700/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
                <span className="text-slate-400 block">Degree</span>
                <span className="text-emerald-400 font-semibold">B.Tech CSE (AI/ML)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
                <span className="text-slate-400 block">Institution</span>
                <span className="text-white font-semibold">G.L. Bajaj, Greater Noida</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 col-span-2 sm:col-span-1">
                <span className="text-slate-400 block">Academic Score</span>
                <span className="text-emerald-400 font-semibold">CGPA: 8/10</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Pillars Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col space-y-4"
          >
            <div className="glass-card p-6 rounded-2xl border border-slate-700/80 space-y-4">
              <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-2 font-semibold">
                <FaGraduationCap className="text-base" /> Complete Technical Spectrum
              </h4>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <span className="p-1 rounded bg-emerald-500/10 text-emerald-400 mt-0.5"><FaCheck className="text-xs" /></span>
                  <span>Software Development using Java, Spring Boot, REST APIs, & MySQL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="p-1 rounded bg-emerald-500/10 text-emerald-400 mt-0.5"><FaCheck className="text-xs" /></span>
                  <span>Enterprise Software Testing & Automation (Selenium, REST Assured, JMeter, Jenkins)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="p-1 rounded bg-emerald-500/10 text-emerald-400 mt-0.5"><FaCheck className="text-xs" /></span>
                  <span>API Testing, Performance Load Testing, & CI/CD Pipeline Integration</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="p-1 rounded bg-emerald-500/10 text-emerald-400 mt-0.5"><FaCheck className="text-xs" /></span>
                  <span>AI/ML Projects (SmartShelfX Inventory & Ocean Hazard Intelligence)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="p-1 rounded bg-emerald-500/10 text-emerald-400 mt-0.5"><FaCheck className="text-xs" /></span>
                  <span>400+ Algorithmic Data Structures & Algorithms Problems Solved</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="p-1 rounded bg-purple-500/10 text-purple-300 mt-0.5"><FaCheck className="text-xs" /></span>
                  <span>Currently Learning Python Data Tools (Pandas, NumPy, PySpark, Power BI)</span>
                </li>
              </ul>
            </div>
          </motion.div>

        </div>

        {/* 6 Visual Feature Focus Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aboutCards.map((card, idx) => {
            const IconComponent = iconMap[card.icon] || FaServer;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-card glass-card-hover p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                  card.highlight
                    ? 'border-emerald-500/40 bg-slate-900/80 shadow-lg shadow-emerald-950/20'
                    : 'border-slate-700/80'
                }`}
              >
                {card.highlight && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    Core Capability
                  </span>
                )}

                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 text-emerald-400 flex items-center justify-center text-xl mb-4 group-hover:scale-110 group-hover:border-emerald-400 group-hover:bg-emerald-500/10 transition-all duration-300">
                  <IconComponent />
                </div>

                <h3 className="text-lg font-display font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
