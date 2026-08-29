import React, { useState } from 'react';
import { experienceTimeline } from '../data/portfolioData';
import { Briefcase, Calendar, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

export const TimelineBentoCard: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>("exp-1");

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div id="career-timeline-bento-card" className="bg-[#161617] border border-[#2D2D2E] rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xl">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-400" />
            <h3 className="text-[11px] uppercase tracking-widest text-gray-400 font-bold">
              Career Timeline & Milestones
            </h3>
          </div>
          <span className="text-xs font-mono text-gray-500">6+ Yrs Exp</span>
        </div>

        <div className="space-y-5">
          {experienceTimeline.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => toggleExpand(item.id)}
                className="flex gap-4 sm:gap-5 group cursor-pointer transition-all"
              >
                <div className="text-[11px] text-gray-500 w-24 pt-1 font-mono uppercase tracking-tight shrink-0 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-gray-600 group-hover:text-blue-400 transition-colors" />
                  <span>{item.period}</span>
                </div>

                <div className="flex-1 border-l-2 border-[#2D2D2E] group-hover:border-blue-500/50 pl-4 sm:pl-5 pb-2 transition-colors">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">
                      {item.role}
                    </h4>
                    <span className="text-gray-500 group-hover:text-gray-300 transition-colors">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </div>

                  <p className="text-[11px] text-gray-400 mt-0.5 tracking-wide">
                    <span className="text-gray-300 font-medium">{item.company}</span>
                    <span className="mx-1.5 text-gray-600">•</span>
                    <span>{item.location}</span>
                  </p>

                  {/* Expandable summary & key achievements */}
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-[#2D2D2E] text-xs text-gray-300 space-y-2.5 animate-fadeIn">
                      <p className="leading-relaxed text-gray-400">{item.summary}</p>
                      <div className="space-y-1.5 pt-1">
                        {item.achievements.map((ach, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-gray-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 bg-[#1c1c1d] border border-[#2D2D2E] text-gray-300 rounded text-[10px] font-mono"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
