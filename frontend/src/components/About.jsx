import React from 'react'
import { CheckCircle2, Code2, Cpu, Globe, GraduationCap, Server, ShieldCheck } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { Reveal, SectionHeading } from './ui/MotionPrimitives'

const focusIcons = {
  server: Server,
  shield: ShieldCheck,
  globe: Globe,
  cpu: Cpu,
  code: Code2,
  check: CheckCircle2,
}

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24 bg-[var(--bg-secondary)]/70 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Built for reliability,"
          highlight="clarity & scale"
          description="Computer science fundamentals paired with production QA automation and full-stack development."
        />

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Bio Block */}
          <Reveal className="lg:col-span-7 studio-card p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-x-8 gap-y-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                  Focus
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  Playwright (TS) · Postman · Jira
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                  Based in
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  Uttar Pradesh, India
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: DSA Highlight + Education Stack */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <Reveal delay={0.05} className="studio-card p-6 bg-accent-soft border-[var(--border-strong)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                    QA Impact · Paytm
                  </p>
                  <p className="mt-2 font-display text-4xl font-extrabold text-[var(--text-primary)]">
                    {profile.dsaStats.count}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {profile.dsaStats.label} — {profile.dsaStats.detail}
                  </p>
                </div>
                <Code2 className="w-7 h-7 text-accent shrink-0" />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="studio-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-4 h-4 text-accent-2" />
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent-2">
                  Education
                </p>
              </div>
              <div className="space-y-3.5">
                {profile.education.history.map((edu, i) => (
                  <div
                    key={edu.level}
                    className={`flex items-start justify-between gap-4 ${
                      i < profile.education.history.length - 1
                        ? 'pb-3.5 border-b border-[var(--border-subtle)]'
                        : ''
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{edu.level}</p>
                      <p className="text-xs text-[var(--text-muted)]">{edu.school}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-faint)] text-right shrink-0">
                      {edu.detail}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* 2x2 / 4-col Focus Areas Strip */}
          {profile.coreFocusAreas.map((area, idx) => {
            const Icon = focusIcons[area.icon] || Server
            return (
              <Reveal key={area.title} delay={idx * 0.05} className="lg:col-span-3">
                <div className="studio-card studio-card-hover p-5 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="grid place-items-center w-9 h-9 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-accent">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-faint)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-bold text-[var(--text-primary)]">{area.title}</h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[var(--text-muted)]">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Connected Horizontal Journey Track */}
        <Reveal className="mt-14 pt-10 border-t border-[var(--border-subtle)]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              Timeline <span className="text-accent">2019 → Present</span>
            </h3>
            <span className="font-mono text-[11px] text-[var(--text-faint)]">4 Milestones</span>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
            {/* Horizontal connecting line on desktop */}
            <div
              className="hidden lg:block absolute top-[7px] left-0 right-0 h-px bg-[var(--border-subtle)]"
              aria-hidden="true"
            />
            {profile.careerTimeline.map((item, idx) => (
              <div key={item.title} className="relative pt-0 lg:pt-7">
                <span
                  className={`hidden lg:block absolute top-[2px] left-0 w-3 h-3 rounded-full border-2 border-[var(--bg-secondary)] ${
                    idx === profile.careerTimeline.length - 1 ? 'bg-[var(--accent)]' : 'bg-[var(--accent-2)]'
                  }`}
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] text-accent">{item.period}</p>
                <h4 className="mt-1.5 text-[15px] font-bold text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                  {item.subtitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
