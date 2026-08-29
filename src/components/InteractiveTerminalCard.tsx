import React, { useState } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, RefreshCw } from 'lucide-react';
import { terminalCommands } from '../data/portfolioData';

export const InteractiveTerminalCard: React.FC = () => {
  const [history, setHistory] = useState<Array<{ cmd: string; output: string }>>([
    {
      cmd: "whoami",
      output: terminalCommands["whoami"]
    }
  ]);
  const [inputVal, setInputVal] = useState("");

  const handleCommand = (commandToRun: string) => {
    const cleanCmd = commandToRun.trim().toLowerCase();
    if (!cleanCmd) return;

    if (cleanCmd === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    }

    let output = terminalCommands[cleanCmd];
    if (!output) {
      output = `Command not recognized: '${cleanCmd}'. Type 'help' to see list of valid commands.`;
    }

    setHistory(prev => [...prev.slice(-4), { cmd: commandToRun, output }]);
    setInputVal("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(inputVal);
  };

  const quickPills = ["skills", "whoami", "contact", "interests", "help"];

  return (
    <div id="interactive-terminal-card" className="bg-[#161617] border border-[#2D2D2E] rounded-3xl p-6 flex flex-col justify-between shadow-xl overflow-hidden relative group">
      {/* Terminal Title Bar */}
      <div>
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#2D2D2E]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
            </div>
            <span className="text-[11px] font-mono text-gray-400 ml-2 flex items-center gap-1.5">
              <TerminalIcon className="w-3 h-3 text-blue-400" />
              sanjay@arch-node:~
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setHistory([])}
              title="Clear terminal"
              className="p-1 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-[#232324] transition-colors text-[10px] font-mono"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Command outputs */}
        <div className="space-y-3 font-mono text-xs max-h-48 overflow-y-auto pr-1 select-text scrollbar-thin">
          <div className="text-gray-500 text-[11px]">
            Interactive shell v2.4. Type a command or select a quick action.
          </div>
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center gap-2 text-blue-400">
                <span className="text-gray-600">$</span>
                <span className="text-gray-200">{item.cmd}</span>
              </div>
              <div className="text-gray-400 pl-4 border-l border-[#2D2D2E] py-0.5 leading-relaxed break-words">
                {item.output}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Form & Quick Pills */}
      <div className="mt-4 pt-3 border-t border-[#2D2D2E]/80">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 mb-3">
          <span className="text-blue-500 font-mono text-xs">$</span>
          <input
            id="terminal-input"
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'skills', 'contact'..."
            className="flex-1 bg-transparent border-none text-xs font-mono text-white placeholder-gray-600 focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            aria-label="Execute command"
            className="p-1.5 bg-[#232324] hover:bg-blue-600 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 mr-1 flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-blue-400" />
            Try:
          </span>
          {quickPills.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => handleCommand(pill)}
              className="px-2.5 py-1 bg-[#1c1c1d] hover:bg-[#28282a] active:scale-95 border border-[#2D2D2E] rounded-md text-[10px] font-mono text-gray-300 transition-all cursor-pointer"
            >
              {pill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
