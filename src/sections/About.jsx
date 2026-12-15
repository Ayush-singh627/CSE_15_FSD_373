import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code2, Cpu, FileText, Layers, Sparkles, Download } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ABOUT_CONTENT, RESUME_CONFIG } from '../data/portfolioData';

const THEME_ICONS = {
  learning: BookOpen,
  'problem-solving': Cpu,
  'practical-apps': Layers,
  craft: Sparkles,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={ABOUT_CONTENT.heading}
          subtitle="A truthful look at my academic background, current skill focus, and how I approach frontend engineering."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left column: Narrative + Resume status */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-6"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Honest Resume block — never shows a broken link */}
              <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.025] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-purple-400/25 bg-purple-500/10 text-purple-300">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Curriculum Vitae / Resume</p>
                      <p className="font-mono text-xs text-slate-400">
                        {RESUME_CONFIG.available ? 'PDF ready to download' : 'Placeholder — PDF not attached yet'}
                      </p>
                    </div>
                  </div>

                  {RESUME_CONFIG.available && RESUME_CONFIG.filePath ? (
                    <a
                      href={RESUME_CONFIG.filePath}
                      download={RESUME_CONFIG.fileName}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-purple-500"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download Resume</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-slate-400">
                      Coming Soon
                    </span>
                  )}
                </div>

                {!RESUME_CONFIG.available && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    {RESUME_CONFIG.helperText}
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right column: Core themes + Learning timeline */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.themes.map((theme, idx) => {
                const Icon = THEME_ICONS[theme.id] || Code2;
                return (
                  <motion.div
                    key={theme.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-gradient-to-br from-purple-500/15 to-sky-500/15 text-sky-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{theme.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{theme.description}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Subtle code-inspired learning progression */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="glass-panel rounded-2xl p-6"
            >
              <p className="mb-4 font-mono text-xs font-medium tracking-wider text-purple-300 uppercase">
                Learning Trajectory
              </p>
              <ol className="relative space-y-4 border-l border-white/12 pl-5">
                {ABOUT_CONTENT.learningFocus.map((item, idx) => (
                  <li key={item.stage} className="relative">
                    <span
                      className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#090d18] ${
                        idx === ABOUT_CONTENT.learningFocus.length - 1
                          ? 'bg-sky-400'
                          : 'bg-purple-400'
                      }`}
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-white">{item.stage}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
