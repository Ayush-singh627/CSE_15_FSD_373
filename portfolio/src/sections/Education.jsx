import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION_DATA } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Formal engineering coursework paired with self-driven frontend development practice."
        />

        <div className="relative border-l border-purple-500/30 pl-6 sm:pl-8">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover relative rounded-2xl p-6 sm:p-8"
            >
              {/* Timeline marker */}
              <span
                className="absolute top-8 -left-[33px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-purple-400 bg-[#05060a] sm:-left-[41px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-gradient-to-br from-purple-500/20 to-sky-500/15 text-purple-300">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">{edu.institution}</h3>
                    <p className="mt-1 text-base font-medium text-sky-300">
                      {edu.degree} — {edu.field}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 font-mono text-xs font-medium text-sky-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                  {edu.status}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
                <MapPin className="h-4 w-4 text-purple-400" aria-hidden="true" />
                <span>Ghaziabad</span>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  <BookOpen className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                  Current Academic &amp; Technical Focus
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {edu.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5 text-sm text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" aria-hidden="true" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
