import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaJava, 
  FaServer, 
  FaDatabase, 
  FaTools, 
  FaBrain, 
  FaCheckCircle, 
  FaPython, 
  FaTerminal,
  FaBookOpen,
  FaVial
} from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiApachemaven, SiJenkins, SiPostman, SiJira, SiSelenium } from 'react-icons/si';

const getSkillIcon = (name) => {
  switch (name) {
    case 'Java': return <FaJava className="text-amber-500 text-lg" />;
    case 'Spring Boot': return <SiSpringboot className="text-emerald-400 text-lg" />;
    case 'REST APIs': return <FaServer className="text-cyan-400 text-lg" />;
    case 'MySQL': return <SiMysql className="text-cyan-400 text-lg" />;
    case 'Python': return <FaPython className="text-blue-400 text-lg" />;
    case 'Maven': return <SiApachemaven className="text-red-400 text-lg" />;
    case 'Jenkins': return <SiJenkins className="text-red-400 text-lg" />;
    case 'Postman': return <SiPostman className="text-orange-400 text-lg" />;
    case 'Jira': return <SiJira className="text-blue-500 text-lg" />;
    case 'Selenium WebDriver': return <SiSelenium className="text-blue-400 text-lg" />;
    case 'REST Assured': return <FaVial className="text-emerald-400 text-lg" />;
    default: return <FaCheckCircle className="text-emerald-400 text-base" />;
  }
};

export const Skills = ({ skillCategories }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categoriesList = ['ALL', ...skillCategories.map((c) => c.category)];

  const filteredCategories = selectedCategory === 'ALL'
    ? skillCategories
    : skillCategories.filter((c) => c.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative z-10 bg-section-skills border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>Professional Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            What I Work With & <span className="gradient-text-emerald">Technical Expertise</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Hands-on technical competencies across software development, quality engineering, databases, tools, and computer science foundations.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categoriesList.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900 text-slate-300 border border-slate-700 hover:text-white hover:border-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIdx * 0.08 }}
              className={`glass-card p-6 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
                cat.isPrimary
                  ? 'border-emerald-500/40 bg-slate-900/90 shadow-xl shadow-emerald-950/20'
                  : cat.isLearning
                  ? 'border-purple-500/40 bg-slate-900/70'
                  : 'border-slate-700/80'
              }`}
            >
              {/* Category Title & Badge */}
              <div className="space-y-3 mb-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-display font-semibold text-white flex items-center gap-2">
                    {cat.category === 'Software Development' && <FaServer className="text-emerald-400 text-lg" />}
                    {cat.category === 'Testing & Automation' && <FaVial className="text-blue-400 text-lg" />}
                    {cat.isLearning && <FaBookOpen className="text-purple-400 text-lg" />}
                    {cat.category}
                  </h3>
                  {cat.isPrimary && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold">
                      Core Discipline
                    </span>
                  )}
                  {cat.isLearning && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/40 font-semibold">
                      Currently Learning
                    </span>
                  )}
                </div>
                {cat.description && (
                  <p className="text-xs text-slate-400 font-mono">{cat.description}</p>
                )}
              </div>

              {/* Skill Badges List */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {cat.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className={`px-3 py-2 rounded-xl text-xs font-mono flex items-center gap-2 transition-all duration-200 ${
                      skill.featured
                        ? 'bg-slate-900 border border-emerald-500/30 text-white shadow-sm hover:border-emerald-400 hover:bg-emerald-500/10'
                        : 'bg-slate-900 border border-slate-700 text-slate-200 hover:text-white hover:border-slate-600'
                    }`}
                  >
                    {getSkillIcon(skill.name)}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
