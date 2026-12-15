import React from 'react';
import { ArrowUp, Mail, ExternalLink } from 'lucide-react';
import MonogramLogo from './MonogramLogo';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-white/10 bg-[#05060a]/90 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <MonogramLogo size="sm" />
              <span className="font-display text-base font-bold text-white">
                {PERSONAL_INFO.fullName}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{PERSONAL_INFO.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email to Ayush Kumar Singh"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-purple-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-xs font-medium text-slate-200 transition hover:border-purple-400/50 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.fullName}. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px]">ABES Engineering College, Ghaziabad • CSE</p>
        </div>
      </div>
    </footer>
  );
}
