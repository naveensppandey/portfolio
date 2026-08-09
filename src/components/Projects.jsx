import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaServer, FaEye, FaPlusCircle } from 'react-icons/fa';
import { ProjectModal } from './ProjectModal';

export const Projects = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  const filterOptions = ['ALL', 'Java / Spring Boot', 'AI / ML', 'Testing / Automation', 'React UI', 'MySQL'];

  const filteredProjects = projects.filter((proj) => {
    if (selectedFilter === 'ALL') return true;
    if (selectedFilter === 'Java / Spring Boot') {
      return proj.technologies.some((t) => t.includes('Java') || t.includes('Spring'));
    }
    if (selectedFilter === 'AI / ML') {
      return proj.technologies.some((t) => t.includes('ML') || t.includes('AI') || t.includes('Python'));
    }
    if (selectedFilter === 'Testing / Automation') {
      return proj.category.includes('Testing') || proj.technologies.some((t) => t.includes('Selenium') || t.includes('REST Assured'));
    }
    if (selectedFilter === 'React UI') {
      return proj.technologies.some((t) => t.includes('React'));
    }
    if (selectedFilter === 'MySQL') {
      return proj.technologies.some((t) => t.includes('MySQL'));
    }
    return true;
  });

  return (
    <section id="projects" className="py-24 relative z-10 bg-section-projects border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>Engineering Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Featured <span className="gradient-text-emerald">Projects</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Real-world systems spanning backend REST microservices, AI/ML demand forecasting, automated hazard analytics pipelines, and testing harnesses.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterOptions.map((filter, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer ${
                selectedFilter === filter
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900 text-slate-300 border border-slate-700 hover:text-white hover:border-slate-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-card glass-card-hover rounded-2xl overflow-hidden border flex flex-col justify-between group ${
                project.isPlaceholder
                  ? 'border-dashed border-slate-700 bg-slate-900/50 opacity-90'
                  : 'border-slate-700/80 hover:border-emerald-500/40'
              }`}
            >
              {/* Card Image Banner */}
              <div className="relative h-48 w-full bg-slate-950 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 mix-blend-luminosity group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Top Category Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-slate-900/90 backdrop-blur-md text-emerald-400 border border-emerald-500/30 font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Quick View Button on Image */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="absolute bottom-3 right-3 p-2.5 rounded-xl bg-slate-900/90 hover:bg-emerald-500 text-slate-300 hover:text-slate-950 border border-slate-700 hover:border-emerald-400 transition-all duration-300 cursor-pointer shadow-md"
                  title="View Project Details"
                >
                  <FaEye className="text-sm" />
                </button>
              </div>

              {/* Card Content Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-emerald-400 font-medium">
                    {project.subtitle}
                  </p>
                  <p className="text-slate-300 text-xs sm:text-sm line-clamp-3 leading-relaxed pt-1">
                    {project.summary}
                  </p>
                </div>

                {/* Technologies List */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-2.5 py-0.5 rounded text-[11px] font-mono border ${
                          tech.includes('Java') || tech.includes('Spring')
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                            : 'bg-slate-900 border-slate-700 text-slate-300'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-400">
                        +{project.technologies.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Card Bottom CTA Actions */}
                  <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 cursor-pointer group-hover:underline"
                    >
                      <span>View Project Details</span>
                      <span className="text-sm">→</span>
                    </button>

                    <div className="flex items-center gap-2 text-slate-300 text-sm">
                      <a
                        href={project.github || "https://github.com/pandeynaveen360"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                        title="GitHub Code"
                      >
                        <FaGithub />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Helpful Info Notice for User Extensibility */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-slate-400 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700">
            <FaPlusCircle className="text-emerald-400" />
            <span>Edit <code className="text-emerald-300 font-bold">src/data/portfolioData.js</code> to add your future projects</span>
          </p>
        </div>

        {/* Render Details Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

      </div>
    </section>
  );
};
