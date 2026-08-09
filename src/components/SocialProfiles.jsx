import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaExternalLinkAlt } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export const SocialProfiles = ({ socialLinks, personalInfo }) => {
  const profiles = [
    {
      name: 'GitHub (Main)',
      handle: 'naveensppandey',
      url: socialLinks?.github || 'https://github.com/naveensppandey',
      icon: FaGithub,
      color: 'hover:border-slate-400 hover:text-white',
      badge: 'Primary Account'
    },
    {
      name: 'GitHub (Projects)',
      handle: 'pandeynaveen360',
      url: socialLinks?.githubSecondary || 'https://github.com/pandeynaveen360',
      icon: FaGithub,
      color: 'hover:border-emerald-400 hover:text-emerald-400',
      badge: 'Projects & Engineering'
    },
    {
      name: 'LinkedIn',
      handle: 'Naveen Pandey',
      url: socialLinks?.linkedin || 'https://www.linkedin.com/in/naveen-pandey-1a8b44282',
      icon: FaLinkedin,
      color: 'hover:border-blue-400 hover:text-blue-400',
      badge: 'Professional Network'
    },
    {
      name: 'LeetCode',
      handle: '400+ Solved',
      url: socialLinks?.leetcode || '',
      icon: SiLeetcode,
      color: 'hover:border-amber-400 hover:text-amber-400',
      badge: 'DSA & Algorithms'
    },
    {
      name: 'Email',
      handle: personalInfo.email,
      url: `mailto:${personalInfo.email}`,
      icon: FaEnvelope,
      color: 'hover:border-emerald-400 hover:text-emerald-400',
      badge: 'Direct Communication'
    }
  ];

  return (
    <section className="py-20 relative z-10 bg-section-social border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>Find Me Online</span>
          </div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Connect & <span className="gradient-text-emerald">Professional Profiles</span>
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Explore my GitHub accounts, professional LinkedIn profile, and problem-solving activity.
          </p>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-6xl mx-auto">
          {profiles.map((profile, idx) => {
            const IconComponent = profile.icon;
            const hasUrl = Boolean(profile.url && profile.url.trim() !== '');

            return (
              <motion.a
                key={profile.name}
                href={hasUrl ? profile.url : '#contact'}
                target={hasUrl ? '_blank' : '_self'}
                rel={hasUrl ? 'noopener noreferrer' : ''}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`glass-card glass-card-hover p-5 rounded-2xl border border-slate-700/80 flex flex-col items-center text-center space-y-3 group cursor-pointer ${profile.color}`}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 text-emerald-400 group-hover:scale-110 flex items-center justify-center text-2xl transition-transform">
                  <IconComponent />
                </div>
                <div>
                  <h3 className="text-sm font-display font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {profile.name}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-300 block mt-0.5">
                    {profile.badge}
                  </span>
                </div>

                <div className="pt-1 text-[11px] font-mono flex items-center gap-1.5">
                  {hasUrl ? (
                    <>
                      <span className="text-emerald-400 group-hover:underline">Visit Profile</span>
                      <FaExternalLinkAlt className="text-[9px] text-emerald-400" />
                    </>
                  ) : (
                    <span className="text-slate-500 italic">[LeetCode Placeholder]</span>
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>

      </div>
    </section>
  );
};
