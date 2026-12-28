import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from './ui/SocialIcons'

const bentoStats = profile.heroHighlights

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    if (!profile.animatedRoles?.length || profile.animatedRoles.length <= 1) return
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.animatedRoles.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Dot matrix backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-matrix [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_25%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-emerald-500/[0.06] blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-80px] w-[380px] h-[380px] rounded-full bg-amber-500/[0.05] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-3 mb-6 font-mono text-xs text-[var(--text-muted)]"
            >
              <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for opportunities
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent-2" />
                Maharajganj, UP · India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="text-4xl sm:text-6xl xl:text-[4.6rem] font-extrabold tracking-tight leading-[0.98] text-[var(--text-primary)]"
            >
              Suyash
              <br />
              <span className="highlight-word">Kumar</span>
              <span className="text-accent-2">.</span>
            </motion.h1>

            {/* Clean inline role switcher */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-6 flex items-center gap-3 font-mono text-sm sm:text-base border-l-2 border-[var(--accent)] pl-4 h-7"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="text-[var(--text-primary)] font-medium"
                >
                  {profile.animatedRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-6 text-[15px] sm:text-base lg:text-[1.08rem] leading-relaxed text-[var(--text-muted)] max-w-xl"
            >
              {profile.heroTagline}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="btn-solid px-6 py-3 rounded-lg text-sm cursor-pointer"
              >
                Explore Projects
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <a
                href={profile.resume.filePath}
                download={profile.resume.fileName}
                className="btn-outline px-5 py-3 rounded-lg text-sm"
              >
                <Download className="w-4 h-4" />
                Resume PDF
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[var(--text-secondary)] hover:text-accent transition-colors cursor-pointer"
              >
                Let&rsquo;s talk
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Social bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-faint)]">
                Connect
              </span>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-accent transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-accent transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-accent-2 transition-colors"
              >
                <LeetcodeIcon className="w-4 h-4" />
                LeetCode
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.name}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
            </motion.div>
          </div>

          {/* Right Bento Portrait + Stat Tiles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 grid grid-cols-2 gap-3"
          >
            {/* Tall Portrait Tile spanning both columns */}
            <div className="col-span-2 studio-card overflow-hidden p-2">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[5/4] w-full overflow-hidden bg-[var(--bg-secondary)]">
                {!imgError ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`Portrait of ${profile.name}`}
                    className="w-full h-full object-cover object-[50%_32%]"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-dot-matrix">
                    <span className="font-display text-6xl font-extrabold text-accent">
                      {profile.monogram}
                    </span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white/90">
                  <span>{profile.name.toUpperCase()}</span>
                  <span className="text-emerald-300">QA · AUTOMATION</span>
                </div>
              </div>
            </div>

            {/* 4 Compact Stat Tiles */}
            {bentoStats.map((stat, idx) => (
              <div key={stat.label} className="studio-card studio-card-hover p-4">
                <p
                  className={`font-display text-2xl sm:text-[1.7rem] font-bold leading-none ${
                    idx % 2 === 1 ? 'text-accent-2' : 'text-accent'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-semibold text-[var(--text-primary)]">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[var(--text-faint)]">
                  {stat.sub}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
