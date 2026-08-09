import React from 'react';
import { portfolioData } from './data/portfolioData';
import { BackgroundGlow } from './components/BackgroundGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { CurrentlyLearning } from './components/CurrentlyLearning';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { SocialProfiles } from './components/SocialProfiles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#090e17] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Background Lighting & Grid */}
      <BackgroundGlow />

      {/* Main Sticky Navigation */}
      <Navbar
        personalInfo={portfolioData.personalInfo}
        socialLinks={portfolioData.socialLinks}
      />

      {/* Narrative Section Story Order */}
      <main className="relative z-10">
        {/* 1. Hero Section */}
        <Hero
          personalInfo={portfolioData.personalInfo}
          socialLinks={portfolioData.socialLinks}
        />

        {/* 2. About Me Section */}
        <About
          personalInfo={portfolioData.personalInfo}
          aboutCards={portfolioData.aboutCards}
        />

        {/* 3. Technical Skills / What I Work With */}
        <Skills
          skillCategories={portfolioData.skillCategories}
        />

        {/* 4. Currently Learning & Expanding */}
        <CurrentlyLearning
          learningList={portfolioData.currentlyLearning}
        />

        {/* 5. Professional Industry Experience */}
        <Experience
          experience={portfolioData.experience}
        />

        {/* 6. Featured Engineering Projects */}
        <Projects
          projects={portfolioData.projects}
        />

        {/* 7. Academic Background */}
        <Education
          education={portfolioData.education}
        />

        {/* 8. Certifications & Credentials */}
        <Certifications
          certifications={portfolioData.certifications}
        />

        {/* 9. Problem Solving & Achievements */}
        <Achievements
          achievements={portfolioData.achievements}
        />

        {/* 10. Social Profiles & Networks */}
        <SocialProfiles
          socialLinks={portfolioData.socialLinks}
          personalInfo={portfolioData.personalInfo}
        />

        {/* 11. Contact Section */}
        <Contact
          personalInfo={portfolioData.personalInfo}
          socialLinks={portfolioData.socialLinks}
        />
      </main>

      {/* Footer */}
      <Footer personalInfo={portfolioData.personalInfo} />
    </div>
  );
}

export default App;
