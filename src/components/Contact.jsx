import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaPhone } from 'react-icons/fa';

export const Contact = ({ personalInfo, socialLinks }) => {
  const githubMain = socialLinks?.github || "https://github.com/naveensppandey";
  const githubSecondary = socialLinks?.githubSecondary || "https://github.com/pandeynaveen360";

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Software Engineering Opportunity',
    message: '',
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    submitted: false,
    error: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formStatus.error) setFormStatus({ ...formStatus, error: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({ ...formStatus, error: 'Please fill in all required fields (Name, Email, Message).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({ ...formStatus, error: 'Please enter a valid email address.' });
      return;
    }

    setFormStatus({ submitting: true, submitted: false, error: '' });

    setTimeout(() => {
      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        formData.subject + ' - from ' + formData.name
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;

      window.location.href = mailtoUrl;

      setFormStatus({
        submitting: false,
        submitted: true,
        error: '',
      });

      setFormData({ name: '', email: '', subject: 'Software Engineering Opportunity', message: '' });
    }, 800);
  };

  return (
    <section id="contact" className="py-24 relative z-10 bg-section-contact border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Let's Connect & <span className="gradient-text-emerald">Collaborate</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Open to software engineering roles, backend development, automated testing projects, or technical inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card p-8 rounded-2xl border border-slate-700/80 space-y-6">
              <h3 className="text-xl font-display font-bold text-white">
                Contact Details
              </h3>

              <div className="space-y-4 text-sm text-slate-200">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-start gap-4 p-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-emerald-500/40 hover:text-emerald-400 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform">
                    <FaEnvelope />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Email Address</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold">{personalInfo.email}</span>
                  </div>
                </a>

                {personalInfo.phone && (
                  <div className="flex items-start gap-4 p-3.5 rounded-xl bg-slate-900 border border-slate-700">
                    <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 flex items-center justify-center text-lg shrink-0">
                      <FaPhone />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-slate-400 block">Phone</span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-white">{personalInfo.phone}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4 p-3.5 rounded-xl bg-slate-900 border border-slate-700">
                  <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 flex items-center justify-center text-lg shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Location</span>
                    <span className="text-xs sm:text-sm font-semibold text-white">{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              {/* Direct Profile Links */}
              <div className="pt-4 border-t border-slate-700/80 space-y-3">
                <span className="text-xs font-mono text-slate-400 block">Official Profiles:</span>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={githubMain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 hover:text-white hover:border-emerald-500/40 flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FaGithub /> GitHub 1
                  </a>
                  <a
                    href={githubSecondary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 hover:text-white hover:border-emerald-500/40 flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FaGithub className="text-emerald-400" /> GitHub 2
                  </a>
                  <a
                    href={socialLinks?.linkedin || "https://www.linkedin.com/in/naveen-pandey-1a8b44282"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 hover:text-white hover:border-emerald-500/40 flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FaLinkedin /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 rounded-2xl border border-slate-700/80 space-y-5"
            >
              <h3 className="text-xl font-display font-bold text-white mb-2">
                Send a Direct Message
              </h3>

              {formStatus.error && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-mono flex items-center gap-2">
                  <FaExclamationCircle className="text-sm shrink-0" />
                  <span>{formStatus.error}</span>
                </div>
              )}

              {formStatus.submitted && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2">
                  <FaCheckCircle className="text-sm shrink-0" />
                  <span>Message prepared in your mail client! Press send to dispatch.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Smith"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300">Your Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Engineering Role / Project Inquiry"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={formStatus.submitting}
                className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 cursor-pointer disabled:opacity-50"
              >
                {formStatus.submitting ? (
                  <span>Opening Mail Client...</span>
                ) : (
                  <>
                    <FaPaperPlane className="text-xs" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
