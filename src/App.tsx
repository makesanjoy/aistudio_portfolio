import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroBentoCard } from './components/HeroBentoCard';
import { SkillsBentoCard } from './components/SkillsBentoCard';
import { ProjectsBentoSection } from './components/ProjectsBentoSection';
import { TimelineBentoCard } from './components/TimelineBentoCard';
import { SocialBentoCards } from './components/SocialBentoCards';
import { InteractiveTerminalCard } from './components/InteractiveTerminalCard';
import { StatsBentoCard } from './components/StatsBentoCard';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';
import { Project } from './types';
import { portfolioInfo } from './data/portfolioData';
import { Sparkles, ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <Header
        onOpenContact={() => setIsContactOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Bento Grid Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Section 1: Hero Profile & Technical Arsenal + Primary Bento Grid */}
        <section aria-label="Hero and Core Overview" className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Bio / Profile Card (spans 2 cols, 2 rows on large) */}
          <HeroBentoCard
            onShowToast={showToast}
            onOpenContact={() => setIsContactOpen(true)}
          />

          {/* Technical Arsenal Card (spans 2 cols on large) */}
          <SkillsBentoCard />

          {/* Interactive Shell / Terminal Card (spans 2 cols on large) */}
          <div className="col-span-1 lg:col-span-2">
            <InteractiveTerminalCard />
          </div>
        </section>

        {/* Section 2: Key Stats / Metrics Row */}
        <section aria-label="Key Stats and Metrics">
          <StatsBentoCard />
        </section>

        {/* Section 3: Featured Projects Showcase */}
        <section aria-label="Featured Projects Showcase">
          <ProjectsBentoSection onSelectProject={(project) => setSelectedProject(project)} />
        </section>

        {/* Section 4: Career Timeline & Experience */}
        <section aria-label="Career Timeline and Professional Experience">
          <TimelineBentoCard />
        </section>

        {/* Section 5: Professional Profiles & Quote Bento */}
        <section aria-label="Professional Profiles and Philosophy">
          <SocialBentoCards onShowToast={showToast} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2D2D2E] bg-[#0C0C0D] py-8 text-center text-xs text-gray-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xs text-white">
              S
            </div>
            <span className="text-gray-400 font-medium">
              © {new Date().getFullYear()} {portfolioInfo.name}. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-4 text-gray-400">
            <a
              href="https://github.com/makesanjoy"
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span className="text-gray-700">•</span>
            <a
              href="https://www.linkedin.com/in/sanjay-01-singha/"
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-blue-400 transition-colors flex items-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span className="text-gray-700">•</span>
            <button
              onClick={() => setIsContactOpen(true)}
              className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onShowToast={showToast}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onShowToast={showToast}
      />

      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}
