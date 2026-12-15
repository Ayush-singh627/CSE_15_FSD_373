import React from 'react';

export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base deep obsidian-to-midnight vertical wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(88,28,135,0.18),transparent_65%),radial-gradient(ellipse_60%_50%_at_85%_20%,rgba(56,189,248,0.10),transparent_60%),linear-gradient(180deg,#05060a_0%,#090c16_50%,#05060a_100%)]" />

      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_30%,#000_40%,transparent_100%)]" />

      {/* Soft lower-page ambient glow */}
      <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-purple-600/8 blur-[120px]" />
      <div className="absolute right-1/5 bottom-1/4 h-80 w-80 rounded-full bg-sky-500/7 blur-[120px]" />
    </div>
  );
}
