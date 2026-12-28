import React from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, y = 18, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ index, eyebrow, title, highlight, description }) {
  return (
    <Reveal className="mb-12 md:mb-14">
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-accent whitespace-nowrap">
          {index ? `${index} / ${eyebrow}` : eyebrow}
        </span>
        <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
      </div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[var(--text-primary)] max-w-2xl">
          {title}{' '}
          {highlight && <span className="highlight-word">{highlight}</span>}
        </h2>
        {description && (
          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)] max-w-md lg:text-right">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  )
}
