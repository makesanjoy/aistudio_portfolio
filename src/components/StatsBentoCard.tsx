import React from 'react';
import { statItems } from '../data/portfolioData';
import { Clock, Rocket, GitBranch, Zap } from 'lucide-react';

export const StatsBentoCard: React.FC = () => {
  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return <Clock className="w-4 h-4 text-blue-400" />;
      case 'Rocket': return <Rocket className="w-4 h-4 text-emerald-400" />;
      case 'GitBranch': return <GitBranch className="w-4 h-4 text-indigo-400" />;
      case 'Zap': return <Zap className="w-4 h-4 text-amber-400" />;
      default: return <Zap className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div id="stats-bento-grid" className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {statItems.map((stat) => (
        <div
          key={stat.id}
          className="bg-[#161617] border border-[#2D2D2E] rounded-3xl p-5 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-gray-600 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
              {stat.label}
            </span>
            <div className="w-7 h-7 rounded-xl bg-[#232324] flex items-center justify-center">
              {getStatIcon(stat.icon)}
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight group-hover:text-blue-400 transition-colors">
              {stat.value}
            </div>
            {stat.change && (
              <div className="text-[11px] text-gray-400 mt-1 font-medium">
                {stat.change}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
