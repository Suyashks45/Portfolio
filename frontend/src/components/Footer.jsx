import React from 'react'
import { Mail } from 'lucide-react'
import { profile, siteConfig } from '../data/portfolioData'
import { BrandMark } from './ui/BrandMark'
import { FacebookIcon, GithubIcon, LeetcodeIcon, LinkedinIcon } from './ui/SocialIcons'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <BrandMark monogram={profile.monogram} name={profile.name} />
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {profile.title} — crafting reliable backend APIs, automated testing suites, and full-stack software.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.id)
                }}
                className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-accent transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Large subtle editorial signature */}
        <p
          className="mt-10 font-display font-extrabold text-[clamp(2.5rem,11vw,8.5rem)] leading-none tracking-tight text-[var(--text-primary)] opacity-[0.045] select-none pointer-events-none"
          aria-hidden="true"
        >
          SUYASH KUMAR
        </p>

        <div className="mt-4 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-[var(--text-faint)] text-center sm:text-left">
            &copy; {year} {profile.name}. React · Vite · Tailwind · Spring Boot.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-[var(--text-muted)] hover:text-accent transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-[var(--text-muted)] hover:text-accent transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={profile.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="text-[var(--text-muted)] hover:text-accent-2 transition-colors"
            >
              <LeetcodeIcon className="w-4 h-4" />
            </a>
            <a
              href={profile.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook profile"
              className="text-[var(--text-muted)] hover:text-accent transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
              className="text-[var(--text-muted)] hover:text-accent transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
