import React from 'react';
import { motion } from 'framer-motion';
import { Atom, Braces, Cpu, FileCode2, Palette, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SKILLS_DATA } from '../data/portfolioData';

const SKILL_ICONS = {
  html: FileCode2,
  css: Palette,
  javascript: Braces,
  cpp: Cpu,
  react: Atom,
};

function SkillCard({ skill, isLearning = false, index }) {
  const Icon = SKILL_ICONS[skill.id] || FileCode2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl p-6 ${
        isLearning ? 'border-sky-400/30' : ''
      }`}
    >
      {/* Subtle hover corner glow */}
      <div
        className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${skill.accent} opacity-40 blur-2xl transition-opacity duration-300 group-hover:opacity-80`}
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
            isLearning
              ? 'border-sky-400/30 bg-sky-500/15 text-sky-300'
              : 'border-purple-400/25 bg-purple-500/10 text-purple-300'
          }`}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
            isLearning
              ? 'border border-sky-400/35 bg-sky-500/15 text-sky-200'
              : 'border border-white/10 bg-white/[0.04] text-slate-300'
          }`}
        >
          {isLearning && <Sparkles className="h-3 w-3 text-sky-300" aria-hidden="true" />}
          {skill.badge}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold text-white">{skill.name}</h3>
      <p className="mt-1 font-mono text-xs text-purple-300">{skill.category}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{skill.description}</p>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Foundations &amp; Active Learning Stack"
          subtitle="Clear distinction between my established technical foundation and the modern framework I am currently learning."
        />

        {/* Core established skills */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-mono text-xs font-semibold tracking-widest text-slate-300 uppercase">
              Core Technologies
            </h3>
            <span className="font-mono text-xs text-slate-500">4 foundational skills</span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS_DATA.established.map((skill, idx) => (
              <SkillCard key={skill.id} skill={skill} index={idx} />
            ))}
          </div>
        </div>

        {/* Currently learning section */}
        <div className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-mono text-xs font-semibold tracking-widest text-sky-300 uppercase">
              Currently Learning
            </h3>
            <span className="font-mono text-xs text-slate-500">Active exploration</span>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {SKILLS_DATA.learning.map((skill, idx) => (
              <SkillCard key={skill.id} skill={skill} isLearning index={idx} />
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="glass-panel flex flex-col justify-center rounded-2xl p-6"
            >
              <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                How I Learn
              </p>
              <h4 className="mt-2 text-lg font-semibold text-white">
                Bridging Fundamentals with Modern UI
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                I pair C++ problem-solving with hands-on HTML, CSS, and JavaScript builds, gradually
                adopting React to structure reusable components and cleaner state flows.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
