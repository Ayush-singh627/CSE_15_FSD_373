import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, ExternalLink, Mail, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const CODE_TABS = {
  profile: {
    filename: 'ayush.profile.js',
    lines: [
      { key: 'const', text: ' student = {', color: 'text-purple-300' },
      { key: '  name:', text: ' "Ayush Kumar Singh",', color: 'text-sky-300' },
      { key: '  role:', text: ' "Aspiring Frontend Developer",', color: 'text-sky-300' },
      { key: '  college:', text: ' "ABES Engineering College",', color: 'text-emerald-300' },
      { key: '  department:', text: ' "CSE (2nd Year)",', color: 'text-emerald-300' },
      { key: '  coreStack:', text: ' ["HTML", "CSS", "JS", "C++"],', color: 'text-amber-200' },
      { key: '  currentlyLearning:', text: ' "React"', color: 'text-purple-300' },
      { key: '};', text: '', color: 'text-slate-300' },
    ],
  },
  focus: {
    filename: 'focus.json',
    lines: [
      { key: '{', text: '', color: 'text-slate-300' },
      { key: '  "goal":', text: ' "Frontend Craft & CSE Foundations",', color: 'text-sky-300' },
      { key: '  "building":', text: ' ["E-commerce Website", "Amazon Clone"],', color: 'text-emerald-300' },
      { key: '  "learning":', text: ' "Component-based UI with React",', color: 'text-purple-300' },
      { key: '  "seeking":', text: ' "Academic Review & Future Internships"', color: 'text-amber-200' },
      { key: '}', text: '', color: 'text-slate-300' },
    ],
  },
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState('profile');
  const currentCode = CODE_TABS[activeTab];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left content column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-widest text-purple-200 uppercase sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{PERSONAL_INFO.roleLabel}</span>
          </div>

          <p className="mb-2 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase sm:text-sm">
            {PERSONAL_INFO.fullName.toUpperCase()}
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Building the{' '}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-sky-400 bg-clip-text text-transparent">
              Future
            </span>
            , One Line of Code at a Time.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* Primary CTA group */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(147,51,234,0.7)] transition duration-200 hover:-translate-y-0.5 hover:from-purple-500 hover:to-blue-500 active:translate-y-0"
            >
              <span>Explore My Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/50 hover:bg-purple-500/10"
            >
              <Mail className="h-4 w-4 text-purple-300" aria-hidden="true" />
              <span>Get In Touch</span>
            </a>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/10 bg-[#0b0e18] px-4 py-3 text-sm font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-white"
            >
              <span>View GitHub</span>
              <ExternalLink className="h-4 w-4 text-sky-400" aria-hidden="true" />
            </a>
          </div>

          {/* Honest quick summary bar */}
          <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">Institution</p>
              <p className="mt-1 text-sm font-medium text-slate-100">ABES Engineering College</p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">Program</p>
              <p className="mt-1 text-sm font-medium text-slate-100">B.Tech CSE • 2nd Year</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">Core &amp; Learning</p>
              <p className="mt-1 text-sm font-medium text-slate-100">HTML, CSS, JS, C++ &rarr; React</p>
            </div>
          </div>
        </motion.div>

        {/* Right visual composition (No fake portrait — bespoke 3D code & UI architecture) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="perspective-stage relative min-w-0 lg:col-span-5"
        >
          {/* Glowing layered orb backdrop */}
          <div
            className="pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full bg-purple-600/25 blur-[80px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-10 -left-8 h-56 w-56 rounded-full bg-sky-500/20 blur-[80px]"
            aria-hidden="true"
          />

          {/* Main 3D tilted code studio panel */}
          <div className="hero-tilt-card glass-panel relative min-w-0 max-w-full overflow-hidden rounded-2xl p-1">
            <div className="min-w-0 rounded-[14px] bg-[#070911]/95 p-4 sm:p-5">
              {/* Window chrome & interactive tabs */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5" role="tablist" aria-label="Profile code view">
                  {Object.entries(CODE_TABS).map(([key, tab]) => {
                    const selected = activeTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(key)}
                        className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                          selected
                            ? 'bg-purple-500/25 text-purple-200 shadow-[inset_0_0_0_1px_rgba(168,85,247,0.4)]'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {tab.filename}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Code lines */}
              <pre className="max-w-full overflow-x-auto font-mono text-[11px] leading-6 sm:text-[13px]">
                <code>
                  {currentCode.lines.map((line, index) => (
                    <div key={`${activeTab}-${index}`} className="flex gap-3 rounded px-1.5 hover:bg-white/[0.03]">
                      <span className="w-4 shrink-0 text-right text-slate-600 select-none">
                        {index + 1}
                      </span>
                      <span className="whitespace-pre">
                        <span className="text-slate-300">{line.key}</span>
                        <span className={line.color}>{line.text}</span>
                      </span>
                    </div>
                  ))}
                </code>
              </pre>

              {/* Interactive preview footer */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span className="font-mono">status: building_projects</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  active
                </span>
              </div>
            </div>
          </div>

          {/* Floating UI micro-panels */}
          <div className="animate-float-slow glass-panel mt-4 flex items-center justify-between gap-3 rounded-xl px-4 py-3 sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:w-64">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/20 text-purple-300">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Currently Learning</p>
                <p className="font-mono text-[11px] text-sky-300">React Components &amp; UI</p>
              </div>
            </div>
          </div>

          <div className="animate-float-delayed glass-panel mt-3 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:absolute sm:-top-5 sm:-right-4 sm:mt-0 sm:flex">
            <span className="h-2 w-2 rounded-full bg-purple-400" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium text-slate-200">
              HTML • CSS • JS • C++
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
