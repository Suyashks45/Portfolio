import React from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { experiences } from '../data/portfolioData'
import { Reveal, SectionHeading } from './ui/MotionPrimitives'

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Where I&rsquo;ve"
          highlight="built & shipped"
          description="End-to-end QA testing across Paytm, Ooredoo, and Zamtel plus full-stack and ML internships."
        />

        {/* Editorial numbered row ledger (distinct from vertical node rail) */}
        <div className="border-t border-[var(--border-subtle)]">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.06}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 border-b border-[var(--border-subtle)] group hover:bg-[var(--bg-subtle)] transition-colors -mx-4 px-4 sm:mx-0 sm:px-4">
                {/* Left Meta Column */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-2xl font-semibold text-accent-2">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-mono text-xs text-[var(--text-muted)]">{exp.duration}</p>
                      <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-faint)]">
                        <MapPin className="w-3 h-3" />
                        {exp.location} · {exp.employmentType}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-accent transition-colors">
                      {exp.position}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">{exp.company}</p>
                    {exp.current && (
                      <span className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-[var(--border-strong)] bg-accent-soft text-accent">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {exp.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Detail Column */}
                <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {exp.summary}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {exp.points.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                        >
                          <ArrowRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 font-mono text-[11px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
