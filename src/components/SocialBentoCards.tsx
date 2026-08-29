import React, { useState } from 'react';
import { ExternalLink, Copy, Check } from 'lucide-react';

interface SocialBentoCardsProps {
  onShowToast: (msg: string) => void;
}

export const SocialBentoCards: React.FC<SocialBentoCardsProps> = ({ onShowToast }) => {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, text: string, label: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedLink(label);
    onShowToast(`${label} link copied to clipboard!`);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* GitHub Bento Card */}
      <a
        id="github-bento-card"
        href="https://github.com/makesanjoy"
        target="_blank"
        rel="noreferrer noopener"
        className="col-span-1 bg-[#161617] border border-[#2D2D2E] hover:border-gray-500 rounded-3xl p-6 flex flex-col justify-between hover:bg-[#1c1c1d] transition-all cursor-pointer group shadow-xl relative overflow-hidden"
      >
        <div className="flex items-center justify-between w-full">
          <div className="w-12 h-12 bg-[#232324] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </div>
          <button
            onClick={(e) => handleCopy(e, "https://github.com/makesanjoy", "GitHub")}
            title="Copy GitHub URL"
            className="p-1.5 rounded-lg bg-[#232324] hover:bg-[#2e2e30] text-gray-400 hover:text-white transition-colors"
          >
            {copiedLink === "GitHub" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-1.5 text-white font-bold text-base group-hover:text-blue-400 transition-colors">
            <span>GitHub</span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-blue-400" />
          </div>
          <span className="text-xs text-gray-400 font-mono">@makesanjoy</span>
          <p className="text-[11px] text-gray-500 mt-1">40+ Repos • Open Source</p>
        </div>
      </a>

      {/* LinkedIn Bento Card */}
      <a
        id="linkedin-bento-card"
        href="https://www.linkedin.com/in/sanjay-01-singha/"
        target="_blank"
        rel="noreferrer noopener"
        className="col-span-1 bg-[#161617] border border-[#2D2D2E] hover:border-gray-500 rounded-3xl p-6 flex flex-col justify-between hover:bg-[#1c1c1d] transition-all cursor-pointer group shadow-xl relative overflow-hidden"
      >
        <div className="flex items-center justify-between w-full">
          <div className="w-12 h-12 bg-[#232324] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#0A66C2" className="w-6 h-6">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </div>
          <button
            onClick={(e) => handleCopy(e, "https://www.linkedin.com/in/sanjay-01-singha/", "LinkedIn")}
            title="Copy LinkedIn URL"
            className="p-1.5 rounded-lg bg-[#232324] hover:bg-[#2e2e30] text-gray-400 hover:text-white transition-colors"
          >
            {copiedLink === "LinkedIn" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-1.5 text-white font-bold text-base group-hover:text-blue-400 transition-colors">
            <span>LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-blue-400" />
          </div>
          <span className="text-xs text-gray-400 font-mono">/in/sanjay-01-singha</span>
          <p className="text-[11px] text-gray-500 mt-1">Professional Network</p>
        </div>
      </a>

      {/* Philosophy / Quote Bento Card (Spans 2 columns on desktop) */}
      <div className="col-span-1 sm:col-span-2 bg-[#161617] border border-[#2D2D2E] rounded-3xl p-6 sm:p-7 flex items-center justify-between gap-6 relative overflow-hidden shadow-xl">
        <div className="relative z-10">
          <p className="text-gray-300 text-base sm:text-lg italic leading-relaxed font-serif">
            &ldquo;Code is poetry written for machines to understand human dreams.&rdquo;
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            <span className="text-[11px] text-gray-400 font-mono uppercase tracking-widest">
              Engineering Philosophy & Craft
            </span>
          </div>
        </div>

        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#232324] rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-inner border border-[#2D2D2E]">
          ☁️
        </div>

        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>
    </div>
  );
};
