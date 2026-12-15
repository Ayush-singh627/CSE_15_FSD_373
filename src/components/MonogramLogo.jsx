import React from 'react';

export default function MonogramLogo({ size = 'md' }) {
  const dimensions = size === 'sm' ? 'h-8 w-8 text-xs' : 'h-9 w-9 text-xs';

  return (
    <span
      className={`relative inline-flex ${dimensions} shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-gradient-to-br from-[#13182b] to-[#080a12] font-display font-bold tracking-wider text-white shadow-[0_0_20px_-6px_rgba(168,85,247,0.55)]`}
      aria-hidden="true"
    >
      <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
        AKS
      </span>
    </span>
  );
}
