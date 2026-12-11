import { useEffect } from 'react';
import { X } from 'lucide-react';
import { PRIVACY_SECTIONS, TERMS_SECTIONS } from '../data/arshData';

interface LegalModalProps {
  activeTab: 'terms' | 'privacy' | null;
  onChangeTab: (tab: 'terms' | 'privacy') => void;
  onClose: () => void;
}

export function LegalModal({ activeTab, onChangeTab, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  const sections = activeTab === 'terms' ? TERMS_SECTIONS : PRIVACY_SECTIONS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl border border-zinc-800 bg-[#111114] text-zinc-100 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-zinc-800/80 bg-[#111114]">
          <div className="flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800 rounded-xl">
            <button
              type="button"
              onClick={() => onChangeTab('terms')}
              className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-blue-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('privacy')}
              className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-blue-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Privacy Policy
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal document"
            className="w-9 h-9 rounded-lg border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          <div className="border-b border-zinc-800/80 pb-6 space-y-2">
            <h2
              id="legal-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50"
            >
              {activeTab === 'terms' ? 'Terms & Conditions' : 'Privacy Policy'}
            </h2>
            <p className="text-xs text-zinc-400 font-mono tabular-nums">
              Arsh.io · Effective December 2026 · Applies to Curiosity.Box, Office.Studio, ArshMind &amp; Neo Financial Planner
            </p>
          </div>

          <div className="space-y-7">
            {sections.map((section) => (
              <section key={section.id} className="space-y-2.5">
                <h3 className="font-display text-base font-semibold text-zinc-100">
                  {section.heading}
                </h3>
                <div className="space-y-2.5">
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-relaxed text-zinc-300 max-w-[72ch]"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-zinc-800/80 bg-zinc-950/60 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
          <span>
            Questions? Write to{' '}
            <a
              href={
                activeTab === 'terms'
                  ? 'mailto:legal@arsh.io'
                  : 'mailto:privacy@arsh.io'
              }
              className="text-zinc-200 underline underline-offset-2 hover:text-white"
            >
              {activeTab === 'terms' ? 'legal@arsh.io' : 'privacy@arsh.io'}
            </a>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
          >
            Done Reading
          </button>
        </div>
      </div>
    </div>
  );
}
