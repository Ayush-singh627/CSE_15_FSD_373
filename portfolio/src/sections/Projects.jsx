import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink, Maximize2, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectPreview from '../components/ProjectPreview';
import ProjectModal from '../components/ProjectModal';
import { PROJECTS_DATA } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(PROJECTS_DATA.map((p) => p.category))];
  const filteredProjects =
    filter === 'All' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Projects Showcase"
            title="Academic &amp; Frontend Practice Projects"
            subtitle="Selected college and frontend practice work. Conceptual previews and honest repository states are shown until live links are added."
          />

          {/* Subtle filter tabs */}
          <div
            className="mb-12 inline-flex w-fit items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-purple-500/25 text-white shadow-[inset_0_0_0_1px_rgba(168,85,247,0.45)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
                  <ProjectPreview project={project} />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-purple-200">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{project.status}</span>
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.description}
                </p>

                {project.disclaimer && (
                  <p className="mt-3 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 text-xs text-slate-400">
                    {project.disclaimer}
                  </p>
                )}

                {/* Technology tags (only shown when verified, otherwise honest config notice) */}
                <div className="mt-4">
                  {project.verifiedTech.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {project.verifiedTech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-slate-400">
                      <Info className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <span>Tech tags editable in portfolioData.js once repo is linked</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600/90 to-blue-600/90 px-4 py-2 text-xs font-semibold text-white transition hover:from-purple-500 hover:to-blue-500 sm:text-sm"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>Project Details</span>
                </button>

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-purple-400/50 hover:text-white sm:text-sm"
                  >
                    <Code2 className="h-4 w-4 text-purple-300" aria-hidden="true" />
                    <span>View Code</span>
                  </a>
                ) : (
                  <span
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-slate-500"
                    title="Repository URL not added yet"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    <span>Code Pending</span>
                  </span>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20 sm:text-sm"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
