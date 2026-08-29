import React, { useState, useEffect } from 'react';
import { portfolioInfo } from '../data/portfolioData';
import { Sparkles, FileText, Send, Clock, Globe } from 'lucide-react';

interface HeaderProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact, onOpenResume }) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0A0B]/80 backdrop-blur-md border-b border-[#2D2D2E]/60 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center font-black text-lg text-white shadow-md shadow-blue-900/30">
            S
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm sm:text-base text-white tracking-tight leading-tight flex items-center gap-2">
              {portfolioInfo.name}
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Available
              </span>
            </span>
            <span className="text-xs text-gray-400 hidden xs:inline">{portfolioInfo.title}</span>
          </div>
        </div>

        {/* Action controls & live status */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Time indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#161617] border border-[#2D2D2E] rounded-full text-xs text-gray-400 font-mono">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>{time || 'LIVE'}</span>
            <span className="text-gray-600">|</span>
            <Globe className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-300">UTC-7</span>
          </div>

          {/* Resume button */}
          <button
            id="view-resume-header-btn"
            onClick={onOpenResume}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-[#161617] hover:bg-[#202022] active:scale-95 border border-[#2D2D2E] text-gray-300 hover:text-white rounded-xl text-xs font-semibold tracking-wide transition-all shadow-sm cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Resume</span>
          </button>

          {/* Contact button */}
          <button
            id="contact-header-btn"
            onClick={onOpenContact}
            className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white rounded-xl text-xs font-semibold tracking-wide transition-all shadow-md shadow-blue-600/20 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </button>
        </div>
      </div>
    </header>
  );
};
