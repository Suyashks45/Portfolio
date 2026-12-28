import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, Eye, FileText, X } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { Reveal, SectionHeading } from './ui/MotionPrimitives'

export default function Resume() {
  const [viewerOpen, setViewerOpen] = useState(false)

  useEffect(() => {
    if (!viewerOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setViewerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [viewerOpen])

  return (
    <section id="resume" className="relative py-16 sm:py-20 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Curriculum Vitae"
          title="View or download"
          highlight="resume"
          description="ATS-ready PDF detailing experience, backend/QA skills, projects, and education."
        />

        {/* Horizontal Ticket Banner */}
        <Reveal>
          <div className="studio-card grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-8 p-6 sm:p-8 flex items-start gap-5">
              <div className="shrink-0 w-12 h-12 border border-[var(--border-strong)] bg-accent-soft text-accent grid place-items-center">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent-2">
                  {profile.resume.fileName} · {profile.resume.version}
                </p>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {profile.name} — Software Developer &amp; QA
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] max-w-2xl">
                  {profile.resume.summary}
                </p>
              </div>
            </div>

            {/* Dashed divider ticket stub */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-6 sm:p-8 flex flex-col justify-center gap-3">
              <button
                type="button"
                onClick={() => setViewerOpen(true)}
                className="btn-outline w-full px-5 py-3 rounded-lg text-sm cursor-pointer"
              >
                <Eye className="w-4 h-4 text-accent" />
                Preview PDF Inline
              </button>
              <a
                href={profile.resume.filePath}
                download={profile.resume.fileName}
                className="btn-solid w-full px-5 py-3 rounded-lg text-sm"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* In-App Resume PDF Viewer Modal */}
      <AnimatePresence>
        {viewerOpen && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Resume PDF viewer"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewerOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)]">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    {profile.resume.fileName}
                  </p>
                  <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase">
                    {profile.resume.version}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={profile.resume.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline px-3 py-2 rounded-lg text-xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Open Tab</span>
                  </a>
                  <a
                    href={profile.resume.filePath}
                    download={profile.resume.fileName}
                    className="btn-solid px-3 py-2 rounded-lg text-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume viewer"
                    className="grid place-items-center w-8 h-8 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-accent cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-neutral-900 relative">
                <object
                  data={profile.resume.filePath}
                  type="application/pdf"
                  className="w-full h-full"
                  aria-label="Embedded resume PDF"
                >
                  <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                    <FileText className="w-12 h-12 text-accent mb-4" />
                    <h4 className="text-lg font-semibold text-neutral-100">
                      Inline PDF preview is unavailable on this browser
                    </h4>
                    <p className="mt-2 text-sm text-neutral-400 max-w-md">
                      Open the resume in a new tab or download it directly.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={profile.resume.filePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline px-5 py-2.5 rounded-lg text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Open in New Tab
                      </a>
                      <a
                        href={profile.resume.filePath}
                        download={profile.resume.fileName}
                        className="btn-solid px-5 py-2.5 rounded-lg text-sm"
                      >
                        <Download className="w-4 h-4" />
                        Download PDF
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
