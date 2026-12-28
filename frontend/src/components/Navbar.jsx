import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { profile, siteConfig } from '../data/portfolioData'
import { BrandMark } from './ui/BrandMark'

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const scrollToSection = (sectionId) => {
    setMobileOpen(false)
    const element = document.getElementById(sectionId)
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border-subtle)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('home')
            }}
            className="shrink-0"
            aria-label={`${profile.name} — Home`}
          >
            <BrandMark monogram={profile.monogram} name={profile.name} />
          </a>

          {/* Editorial underlined navigation (distinct from pill wrapper) */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-7">
            {siteConfig.navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navUnderline"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="grid place-items-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-accent hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={profile.resume.filePath}
              download={profile.resume.fileName}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold btn-solid whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="xl:hidden grid place-items-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[72px] bg-black/60 backdrop-blur-sm xl:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-[72px] bottom-0 w-full max-w-xs border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] backdrop-blur-xl p-6 flex flex-col justify-between xl:hidden overflow-y-auto"
            >
              <div className="space-y-1">
                {siteConfig.navItems.map((item, idx) => {
                  const isActive = activeSection === item.id
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(item.id)
                      }}
                      className={`flex items-center justify-between px-3 py-3 border-b border-[var(--border-subtle)] text-sm font-medium transition-colors ${
                        isActive ? 'text-accent' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-[var(--text-faint)]">
                        0{idx + 1}
                      </span>
                    </a>
                  )
                })}
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={profile.resume.filePath}
                  download={profile.resume.fileName}
                  onClick={() => setMobileOpen(false)}
                  className="btn-solid px-4 py-3 rounded-lg text-sm w-full"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('contact')
                  }}
                  className="btn-outline px-4 py-3 rounded-lg text-sm w-full"
                >
                  Get in Touch
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
