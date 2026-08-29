import React, { useState } from 'react';
import { portfolioInfo } from '../data/portfolioData';
import { MapPin, Sparkles, Copy, Check, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';

interface HeroBentoCardProps {
  onShowToast: (msg: string) => void;
  onOpenContact: () => void;
}

export const HeroBentoCard: React.FC<HeroBentoCardProps> = ({ onShowToast, onOpenContact }) => {
  const [copied, setCopied] = useState(false);
  const [isBioExpanded, setIsBioExpanded] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioInfo.email);
    setCopied(true);
    onShowToast("Email copied to clipboard: " + portfolioInfo.email);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div id="hero-bio-bento-card" className="col-span-1 lg:col-span-2 row-span-2 bg-[#161617] border border-[#2D2D2E] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden group">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

      <div>
        {/* Top bar with monogram and location */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-700 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg shadow-blue-900/30 ring-1 ring-white/20">
              S
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>{portfolioInfo.location}</span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Open to Opportunities
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleCopyEmail}
            title="Copy email address"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#202022] hover:bg-[#28282b] border border-[#2D2D2E] text-gray-300 hover:text-white rounded-xl text-xs font-medium transition-all active:scale-95 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-mono text-[11px]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-gray-400" />
                <span className="font-mono text-[11px]">Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Name and titles */}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
          {portfolioInfo.name}
        </h1>
        <p className="text-blue-400 font-medium text-lg sm:text-xl mb-4 tracking-tight">
          {portfolioInfo.title}
        </p>

        {/* Bio paragraph with toggle */}
        <div className="text-gray-300/90 text-sm sm:text-base leading-relaxed max-w-xl space-y-3">
          <p>{portfolioInfo.shortBio}</p>
          {isBioExpanded && (
            <div className="pt-2 text-gray-400 text-xs sm:text-sm leading-relaxed border-t border-[#2D2D2E] animate-fadeIn">
              <p>{portfolioInfo.fullBio}</p>
            </div>
          )}
          <button
            onClick={() => setIsBioExpanded(!isBioExpanded)}
            className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-medium cursor-pointer transition-colors"
          >
            {isBioExpanded ? (
              <>
                <span>Show less</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span>Read detailed background & philosophy</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Bottom badges and quick actions */}
      <div className="pt-6 mt-6 border-t border-[#2D2D2E]/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {portfolioInfo.statusBadges.map((badge, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 bg-[#232324] border border-[#2D2D2E] rounded-full text-[11px] uppercase tracking-wider text-gray-300 font-semibold"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenContact}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold tracking-wide transition-all shadow-md shadow-blue-600/20 active:scale-95 cursor-pointer flex items-center gap-1.5"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
