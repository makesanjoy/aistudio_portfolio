import React, { useState } from 'react';
import { portfolioInfo, socialLinks } from '../data/portfolioData';
import { X, Send, Mail, Copy, Check, ExternalLink, MessageSquare, CheckCircle2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', subject: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioInfo.email);
    setCopied(true);
    onShowToast("Email copied: " + portfolioInfo.email);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Construct mailto link as fallback/action
    const subject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:${portfolioInfo.email}?subject=${subject}&body=${body}`;
    
    setSubmitted(true);
    onShowToast("Message prepared! Opening default email client...");
    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#161617] border border-[#2D2D2E] rounded-3xl w-full max-w-xl max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close contact modal"
          className="absolute top-6 right-6 p-2 rounded-full bg-[#232324] hover:bg-[#2e2e30] text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-8 h-8 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
            <Mail className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Get in Touch</h2>
        </div>
        <p className="text-gray-400 text-xs sm:text-sm mb-6">
          Have an upcoming project, architecture challenge, or full-time opportunity? Let&apos;s build something exceptional together.
        </p>

        {/* Direct Email Pill */}
        <div className="bg-[#1c1c1d] border border-[#2D2D2E] rounded-2xl p-4 mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-[#232324] flex items-center justify-center text-blue-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="truncate">
              <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Direct Email</div>
              <div className="text-sm font-mono text-white font-medium truncate">{portfolioInfo.email}</div>
            </div>
          </div>

          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#232324] hover:bg-[#2a2a2c] text-gray-300 hover:text-white rounded-xl text-xs font-semibold shrink-0 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-bold text-white">Message Ready!</h4>
            <p className="text-xs text-gray-300">
              Your email client was triggered with your pre-filled inquiry. You can also write directly to <span className="text-emerald-400 font-mono">{portfolioInfo.email}</span>.
            </p>
            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="mt-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alex Mercer"
                  className="w-full bg-[#1c1c1d] border border-[#2D2D2E] focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Your Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full bg-[#1c1c1d] border border-[#2D2D2E] focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Subject / Project Scope</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Full-Stack Architecture & Development"
                className="w-full bg-[#1c1c1d] border border-[#2D2D2E] focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Message *</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hi Sanjay, we would love to discuss a project involving..."
                className="w-full bg-[#1c1c1d] border border-[#2D2D2E] focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-[#2D2D2E] flex items-center justify-between text-xs text-gray-500">
          <span>Social profiles:</span>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/makesanjoy"
              target="_blank"
              rel="noreferrer noopener"
              className="text-gray-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span className="text-gray-700">•</span>
            <a
              href="https://www.linkedin.com/in/sanjay-01-singha/"
              target="_blank"
              rel="noreferrer noopener"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
