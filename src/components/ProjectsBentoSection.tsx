import React, { useState } from 'react';
import { projectsList } from '../data/portfolioData';
import { Project } from '../types';
import { ArrowUpRight, FolderGit2, Sparkles, Layers } from 'lucide-react';

interface ProjectsBentoSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsBentoSection: React.FC<ProjectsBentoSectionProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Full Stack", "Cloud & Systems", "AI & Data", "Frontend"];
  
  const filteredProjects = selectedCategory === "All"
    ? projectsList
    : projectsList.filter(p => p.category === selectedCategory);

  const nexusDash = projectsList.find(p => p.id === 'nexus-dash') || projectsList[0];
  const cloudScale = projectsList.find(p => p.id === 'cloudscale') || projectsList[1];
  const secondaryProjects = projectsList.filter(p => p.id !== 'nexus-dash' && p.id !== 'cloudscale');

  return (
    <div className="space-y-4">
      {/* Featured Primary 2-Tile Row matching Bento Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Nexus Dash Card */}
        <div
          onClick={() => onSelectProject(nexusDash)}
          id="project-nexus-dash-card"
          className="col-span-1 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group shadow-lg shadow-blue-900/25 min-h-[170px] cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:shadow-blue-600/30"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="px-2.5 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-[10px] uppercase font-bold tracking-wider">
              {nexusDash.category}
            </span>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1 group-hover:text-blue-100 transition-colors">
              {nexusDash.title}
            </h3>
            <p className="text-blue-100/90 text-xs sm:text-sm font-medium mb-3">
              {nexusDash.tagline}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
              {nexusDash.technologies.slice(0, 4).map(tech => (
                <span key={tech} className="text-[10px] bg-black/20 text-white/90 px-2 py-0.5 rounded-md font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Decorative background circle */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
        </div>

        {/* CloudScale Card */}
        <div
          onClick={() => onSelectProject(cloudScale)}
          id="project-cloudscale-card"
          className="col-span-1 bg-[#161617] border border-[#2D2D2E] rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group shadow-xl min-h-[170px] cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:border-gray-500 hover:bg-[#1a1a1c]"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-[10px] uppercase font-bold tracking-wider">
              {cloudScale.category}
            </span>
            <div className="w-8 h-8 rounded-full bg-[#232324] flex items-center justify-center text-gray-400 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1 group-hover:text-emerald-400 transition-colors">
              {cloudScale.title}
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm font-medium mb-3">
              {cloudScale.tagline}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#2D2D2E]">
              {cloudScale.technologies.slice(0, 4).map(tech => (
                <span key={tech} className="text-[10px] bg-[#232324] text-gray-300 px-2 py-0.5 rounded-md font-mono border border-[#2D2D2E]">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Projects Showcase (DevPulse, Synapse AI, FlowCraft) */}
      <div className="bg-[#161617] border border-[#2D2D2E] rounded-3xl p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-blue-400" />
            <h3 className="text-[11px] uppercase tracking-widest text-gray-400 font-bold">
              More Engineered Systems & Repositories
            </h3>
          </div>
          <span className="text-xs text-gray-500 font-mono">
            {projectsList.length} Total Projects
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {secondaryProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-[#1c1c1d] hover:bg-[#232325] border border-[#2D2D2E] hover:border-gray-600 rounded-2xl p-4.5 flex flex-col justify-between transition-all duration-200 cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-blue-400 font-mono uppercase">
                    {project.category}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-bold text-sm text-white mb-1 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed mb-3">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1 pt-2 border-t border-[#2D2D2E]">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span key={tech} className="text-[9px] bg-[#161617] text-gray-300 px-1.5 py-0.5 rounded border border-[#2D2D2E]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
