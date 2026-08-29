import React from 'react';
import { portfolioInfo, skillCategories, experienceTimeline } from '../data/portfolioData';
import { X, Download, Printer, CheckCircle, Award, GraduationCap, MapPin, Mail, ExternalLink, Globe } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, onShowToast }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    onShowToast("Generating resume print view...");
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#161617] border border-[#2D2D2E] rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Controls */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#2D2D2E]">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#232324] hover:bg-[#2c2c2e] text-gray-300 hover:text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold transition-colors shadow-md shadow-blue-600/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save as PDF</span>
            </button>
          </div>

          <button
            onClick={onClose}
            aria-label="Close resume modal"
            className="p-2 rounded-full bg-[#232324] hover:bg-[#2e2e30] text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Resume Content Container */}
        <div className="space-y-8 print:text-black">
          {/* Header section */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-white">{portfolioInfo.name}</h1>
            <p className="text-blue-400 font-semibold text-lg">{portfolioInfo.title}</p>
            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-gray-400 font-mono pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                {portfolioInfo.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                {portfolioInfo.email}
              </span>
              <span>•</span>
              <a
                href="https://github.com/makesanjoy"
                target="_blank"
                rel="noreferrer noopener"
                className="text-blue-400 hover:underline flex items-center gap-1"
              >
                github.com/makesanjoy
              </a>
              <span>•</span>
              <a
                href="https://www.linkedin.com/in/sanjay-01-singha/"
                target="_blank"
                rel="noreferrer noopener"
                className="text-blue-400 hover:underline flex items-center gap-1"
              >
                linkedin.com/in/sanjay-01-singha
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 border-b border-[#2D2D2E] pb-1">
              Executive Summary
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Software Engineer and Technical Architect with 6+ years of experience engineering high-performance web applications, distributed microservices, and resilient cloud architectures. Proven expertise in React 19, TypeScript, Go, containerized deployments, and zero-downtime database optimization.
            </p>
          </div>

          {/* Core Competencies */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 border-b border-[#2D2D2E] pb-1">
              Technical Arsenal & Core Competencies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.name} className="bg-[#1c1c1d] p-3 rounded-xl border border-[#2D2D2E]">
                  <div className="font-semibold text-blue-400 mb-1.5">{cat.name}</div>
                  <div className="text-gray-300 leading-normal">
                    {cat.skills.map(s => s.name).join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 border-b border-[#2D2D2E] pb-1">
              Professional Work Experience
            </h3>
            <div className="space-y-5">
              {experienceTimeline.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between text-xs sm:text-sm">
                    <span className="font-bold text-white">{exp.role}</span>
                    <span className="font-mono text-gray-400 text-xs">{exp.period}</span>
                  </div>
                  <div className="text-xs text-blue-400 font-medium">
                    {exp.company} — {exp.location}
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed pt-1">{exp.summary}</p>
                  <ul className="list-disc list-inside text-xs text-gray-400 space-y-1 pt-1 pl-1">
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx} className="leading-normal">{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Credentials */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 border-b border-[#2D2D2E] pb-1">
              Education & Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
              <div className="bg-[#1c1c1d] p-3 rounded-xl border border-[#2D2D2E]">
                <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                  <GraduationCap className="w-4 h-4 text-blue-400" />
                  B.S. in Computer Science
                </div>
                <div className="text-gray-400">Focus on Distributed Systems & Algorithms</div>
              </div>
              <div className="bg-[#1c1c1d] p-3 rounded-xl border border-[#2D2D2E]">
                <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                  <Award className="w-4 h-4 text-emerald-400" />
                  AWS Certified Solutions Architect
                </div>
                <div className="text-gray-400">Associate & Cloud Security Standards</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
