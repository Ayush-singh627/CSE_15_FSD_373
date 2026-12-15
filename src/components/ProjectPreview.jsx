import React from 'react';
import { ShoppingBag, Search, Star, Tag, LayoutGrid } from 'lucide-react';

/**
 * Renders a genuine screenshot if configured in `portfolioData.js`,
 * otherwise renders an original CSS-based conceptual UI preview clearly
 * labeled so it is never mistaken for a live running application.
 */
export default function ProjectPreview({ project }) {
  if (project.screenshot) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070a13]">
        <img
          src={project.screenshot}
          alt={`${project.title} project preview`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  const isAmazonClone = project.previewType === 'amazon-clone';

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0b0f1d] via-[#070912] to-[#0f1123] p-3 sm:p-4">
      {/* Subtle decorative glow */}
      <div
        className={`pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full blur-3xl ${
          isAmazonClone ? 'bg-sky-500/20' : 'bg-purple-500/20'
        }`}
        aria-hidden="true"
      />

      {/* Conceptual Wireframe Window */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#060810]/90">
        {/* Mockup top bar */}
        <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.02] px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-slate-600" />
            <span className="h-2 w-2 rounded-full bg-slate-600" />
            <span className="h-2 w-2 rounded-full bg-slate-600" />
          </div>

          <div className="flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-slate-400">
            <Search className="h-2.5 w-2.5 text-slate-500" aria-hidden="true" />
            <span className="font-mono">
              {isAmazonClone ? 'storefront-layout-preview' : 'ecommerce-ui-concept'}
            </span>
          </div>

          <ShoppingBag
            className={`h-3.5 w-3.5 ${isAmazonClone ? 'text-sky-400' : 'text-purple-400'}`}
            aria-hidden="true"
          />
        </div>

        {/* Mockup body */}
        <div className="flex flex-1 flex-col gap-2.5 p-3">
          {isAmazonClone ? (
            <>
              {/* Storefront hero banner wireframe */}
              <div className="flex items-center justify-between rounded-md border border-sky-400/20 bg-gradient-to-r from-sky-500/15 via-indigo-500/10 to-purple-500/15 px-3 py-2">
                <div>
                  <div className="h-2 w-24 rounded bg-sky-300/60" />
                  <div className="mt-1.5 h-1.5 w-32 rounded bg-slate-500/50" />
                </div>
                <span className="rounded bg-sky-400/20 px-2 py-0.5 font-mono text-[9px] text-sky-200">
                  Featured Grid
                </span>
              </div>

              {/* 3-column category/product grid wireframe */}
              <div className="grid flex-1 grid-cols-3 gap-2">
                {[1, 2, 3].map((card) => (
                  <div
                    key={card}
                    className="flex flex-col justify-between rounded-md border border-white/8 bg-white/[0.02] p-2"
                  >
                    <div className="h-8 rounded bg-gradient-to-br from-white/[0.07] to-white/[0.02]" />
                    <div className="mt-2 space-y-1">
                      <div className="h-1.5 w-4/5 rounded bg-slate-400/40" />
                      <div className="flex items-center gap-0.5 text-amber-300/70">
                        <Star className="h-2 w-2 fill-current" aria-hidden="true" />
                        <Star className="h-2 w-2 fill-current" aria-hidden="true" />
                        <Star className="h-2 w-2 fill-current" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Filter chips + layout header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded bg-purple-500/20 px-2 py-0.5 font-mono text-[9px] text-purple-200">
                    <LayoutGrid className="h-2.5 w-2.5" aria-hidden="true" />
                    Catalog
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-0.5 font-mono text-[9px] text-slate-400">
                    <Tag className="h-2.5 w-2.5" aria-hidden="true" />
                    Featured
                  </span>
                </div>
                <div className="h-1.5 w-14 rounded bg-slate-600/60" />
              </div>

              {/* Organized 2x2 product card wireframe */}
              <div className="grid flex-1 grid-cols-2 gap-2">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="flex flex-col justify-between rounded-md border border-white/8 bg-white/[0.025] p-2.5"
                  >
                    <div className="h-10 rounded bg-gradient-to-br from-purple-500/15 to-sky-500/10" />
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="space-y-1">
                        <div className="h-1.5 w-16 rounded bg-slate-300/45" />
                        <div className="h-1.5 w-10 rounded bg-purple-400/45" />
                      </div>
                      <span className="h-4 w-8 rounded bg-purple-500/25" />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Honest Conceptual Preview label */}
      <div className="pointer-events-none absolute right-5 bottom-5 rounded-md border border-white/15 bg-[#05060a]/90 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
        {project.previewCaption}
      </div>
    </div>
  );
}
