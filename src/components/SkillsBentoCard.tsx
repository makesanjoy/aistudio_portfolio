import React, { useState } from 'react';
import { skillCategories, allSkillsList } from '../data/portfolioData';
import { Cpu, Layers, Server, Cloud, ShieldCheck } from 'lucide-react';

export const SkillsBentoCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend & UI": return <Layers className="w-3.5 h-3.5" />;
      case "Backend & Systems": return <Server className="w-3.5 h-3.5" />;
      case "Cloud & DevOps": return <Cloud className="w-3.5 h-3.5" />;
      default: return <ShieldCheck className="w-3.5 h-3.5" />;
    }
  };

  const displayedSkills = activeTab === "All"
    ? skillCategories.flatMap(c => c.skills.map(s => ({ ...s, category: c.name })))
    : skillCategories.find(c => c.name === activeTab)?.skills.map(s => ({ ...s, category: activeTab })) || [];

  return (
    <div id="skills-bento-card" className="col-span-1 lg:col-span-2 row-span-1 bg-[#161617] border border-[#2D2D2E] rounded-3xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-blue-400" />
            <h3 className="text-[11px] uppercase tracking-widest text-gray-400 font-bold">
              Technical Arsenal
            </h3>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-[#0F0F10] p-1 rounded-xl border border-[#2D2D2E]">
            {["All", "Frontend & UI", "Backend & Systems", "Cloud & DevOps"].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedSkill(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold tracking-wider transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-[#1c1c1d]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Skill badges grid */}
        <div className="flex flex-wrap gap-2">
          {displayedSkills.map((skill) => {
            const isSelected = selectedSkill === skill.name;
            return (
              <div
                key={skill.name}
                onClick={() => setSelectedSkill(isSelected ? null : skill.name)}
                className={`group px-3 py-2 rounded-xl border text-xs font-medium transition-all duration-200 cursor-pointer relative ${
                  isSelected
                    ? 'bg-blue-600/20 border-blue-500 text-white shadow-md shadow-blue-900/20'
                    : 'bg-[#1c1c1d] hover:bg-[#252527] border-[#2D2D2E] text-gray-200 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span>{skill.name}</span>
                  <span className="text-[10px] font-mono text-blue-400 opacity-80">{skill.level}%</span>
                </div>

                {/* Progress Mini Bar */}
                <div className="w-full h-1 bg-[#2D2D2E] rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected skill tooltip info */}
      {selectedSkill && (
        <div className="mt-4 p-3 rounded-2xl bg-[#0F0F10] border border-blue-500/30 flex items-center justify-between text-xs text-gray-300 animate-fadeIn">
          <div>
            <span className="font-semibold text-blue-400 mr-2">{selectedSkill}:</span>
            <span>
              {displayedSkills.find(s => s.name === selectedSkill)?.description || "High-level production competency"}
            </span>
          </div>
          <button
            onClick={() => setSelectedSkill(null)}
            className="text-[10px] text-gray-500 hover:text-gray-300 ml-2"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};
