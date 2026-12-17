import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenLegal: (tab: 'terms' | 'privacy') => void;
  onBookClick: () => void;
}

export function Header({ onOpenLegal, onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <a
          href="#top"
          aria-label="Arsh.io Home"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/arsh-mark-zebra-cropped_e5ac5030.png`}
            alt=""
            aria-hidden="true"
            className="h-7 w-7 object-contain shrink-0"
          />
          <span className="inline-flex items-end gap-0.5">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/arsh-logo-white_c80894e7.png`}
              alt="Arsh.io"
              className="h-[18px] w-auto object-contain shrink-0"
            />
            <span className="font-display text-[13px] font-semibold text-zinc-300 leading-none -translate-y-[2.5px]">
              .io
            </span>
          </span>
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          <a
            href="#products"
            className="hover:text-zinc-100 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-zinc-500"
          >
            Products
          </a>
          <a
            href="#services"
            className="hover:text-zinc-100 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-zinc-500"
          >
            Services
          </a>
          <a
            href="#approach"
            className="hover:text-zinc-100 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-zinc-500"
          >
            Approach
          </a>
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="hover:text-zinc-100 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-zinc-500 cursor-pointer"
          >
            Legal
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            Book a Call
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800/80 bg-[#09090B] px-6 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNavClick('#products')}
            className="block w-full text-left py-2.5 text-sm font-medium text-zinc-300 hover:text-white"
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('#services')}
            className="block w-full text-left py-2.5 text-sm font-medium text-zinc-300 hover:text-white"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('#approach')}
            className="block w-full text-left py-2.5 text-sm font-medium text-zinc-300 hover:text-white"
          >
            Approach
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenLegal('terms');
            }}
            className="block w-full text-left py-2.5 text-sm font-medium text-zinc-300 hover:text-white"
          >
            Legal &amp; Privacy
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
            >
              Book a Call
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
