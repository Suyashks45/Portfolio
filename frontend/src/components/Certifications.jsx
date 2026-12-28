import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  BarChart3,
  Code2,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
  X,
} from 'lucide-react'
import { certifications, isValidHttpUrl } from '../data/portfolioData'
import { Reveal, SectionHeading } from './ui/MotionPrimitives'

const certIcons = {
  award: Award,
  shield: ShieldCheck,
  code: Code2,
  barChart: BarChart3,
  graduation: GraduationCap,
}

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null)

  useEffect(() => {
    if (!previewCert) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [previewCert])

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 bg-[var(--bg-secondary)]/70 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          title="Certifications &"
          highlight="milestones"
          description="Verified coursework, technical credentials, and competitive programming achievements."
        />

        {/* 2-column compact editorial credential ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert, idx) => {
            const Icon = certIcons[cert.icon] || Award
            const hasImage = !!cert.imageUrl
            const hasLink = isValidHttpUrl(cert.credentialUrl)

            return (
              <Reveal key={cert.id} delay={idx * 0.05}>
                <article className="studio-card studio-card-hover p-5 sm:p-6 flex items-start gap-4 h-full">
                  <div className="w-11 h-11 shrink-0 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-accent grid place-items-center">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col h-full">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-accent-2">
                          {cert.category}
                        </span>
                        <h3 className="mt-0.5 text-base sm:text-[17px] font-bold text-[var(--text-primary)] leading-snug">
                          {cert.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-faint)] whitespace-nowrap shrink-0">
                        {cert.date}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-accent">{cert.issuer}</p>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[var(--text-muted)] flex-1">
                      {cert.description}
                    </p>

                    {(hasImage || hasLink) && (
                      <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-center gap-4">
                        {hasImage && (
                          <button
                            type="button"
                            onClick={() => setPreviewCert(cert)}
                            className="text-xs font-mono text-accent hover:underline cursor-pointer"
                          >
                            Preview Certificate
                          </button>
                        )}
                        {hasLink && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:underline"
                          >
                            Verify / Profile
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Certificate Image Lightbox Modal */}
      <AnimatePresence>
        {previewCert && previewCert.imageUrl && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewCert(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-3xl w-full overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-subtle)]">
                <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  {previewCert.title}
                </p>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="grid place-items-center w-8 h-8 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-accent cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img
                src={previewCert.imageUrl}
                alt={previewCert.title}
                className="w-full max-h-[75vh] object-contain bg-black"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
