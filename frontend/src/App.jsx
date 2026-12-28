import React, { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { siteConfig } from './data/portfolioData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import NotFound from './components/NotFound'

const validHashes = new Set([...siteConfig.navItems.map((i) => i.id), 'resume', ''])

function isInvalidHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').trim()
  return hash ? !validHashes.has(hash) : false
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('sk-theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch {
      // Ignore storage access errors
    }
    return siteConfig.defaultTheme
  })
  const [activeSection, setActiveSection] = useState('home')
  const [notFound, setNotFound] = useState(isInvalidHash)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('sk-theme', theme)
    } catch {
      // Ignore storage access errors
    }
  }, [theme])

  useEffect(() => {
    const onHashChange = () => setNotFound(isInvalidHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (notFound) return
    const elements = siteConfig.navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.25, 0.5, 0.75] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [notFound])

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleGoHome = () => {
    window.location.hash = '#home'
    setNotFound(false)
  }

  if (notFound) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFound onGoHome={handleGoHome} />
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content" className="flex-1">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Resume />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}

export default App
