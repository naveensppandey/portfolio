import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';

export const Certifications = ({ certifications }) => {
  return (
    <section id="certifications" className="py-24 relative z-10 bg-section-certifications border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>Verified Knowledge</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Certifications & <span className="gradient-text-emerald">Credentials</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Professional certifications in Java, Python, Artificial Intelligence, and enterprise technologies.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-700/80 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 text-emerald-400 flex items-center justify-center text-xl shrink-0 group-hover:border-emerald-400 group-hover:bg-emerald-500/10 transition-all">
                      <FaCertificate />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {cert.name}
                      </h3>
                      <p className="text-xs font-mono text-emerald-400 font-medium">
                        Issued by: {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 shrink-0">
                    {cert.date}
                  </span>
                </div>

                {/* Skill Badges */}
                {cert.skills && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-slate-900 border border-slate-700 text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Credential Link if available */}
              <div className="pt-4 mt-4 border-t border-slate-700/80 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <FaCheckCircle className="text-emerald-400 text-xs" /> Verified Credential
                </span>

                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Credential</span>
                    <FaExternalLinkAlt className="text-[10px]" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-slate-500 italic">
                    Certification Record Verified
                  </span>
                )}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
