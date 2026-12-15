import React, { useEffect, useRef } from 'react';
import { X, ExternalLink, Code2, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import ProjectPreview from './ProjectPreview';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0a0e1a] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[11px] text-purple-200">
                {project.category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                {project.status}
              </span>
            </div>
            <h3 id="project-modal-title" className="text-2xl font-bold text-white">
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-purple-400/40 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <ProjectPreview project={project} />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.description}
        </p>

        {/* Project scope highlights */}
        <div className="mt-6">
          <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Project Focus
          </h4>
          <ul className="mt-3 space-y-2">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified tech tags or honest pending state */}
        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.025] p-4">
          <p className="font-mono text-xs font-semibold tracking-wider text-purple-300 uppercase">
            Technology Information
          </p>
          {project.verifiedTech.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.verifiedTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-slate-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <span>{project.techNote}</span>
            </p>
          )}
        </div>

        {project.disclaimer && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{project.disclaimer}</span>
          </div>
        )}

        {/* Action links with honest empty states */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>View Code</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[42px] cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-500"
              title="Add repoUrl in src/data/portfolioData.js to enable"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>View Code (Repo URL Not Added)</span>
            </button>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/25"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[42px] cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-500"
              title="Add liveUrl in src/data/portfolioData.js when deployed"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo Unavailable</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
