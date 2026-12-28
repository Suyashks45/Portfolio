import React from 'react'
import { ArrowLeft, Compass } from 'lucide-react'
import { profile } from '../data/portfolioData'

export default function NotFound({ onGoHome }) {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-dot-matrix">
      <div className="studio-card p-8 sm:p-12 max-w-lg w-full text-center">
        <div className="w-12 h-12 mx-auto border border-[var(--border-strong)] bg-accent-soft text-accent grid place-items-center mb-5">
          <Compass className="w-6 h-6" />
        </div>
        <p className="font-mono text-5xl sm:text-6xl font-bold text-accent">404</p>
        <h1 className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
          Section or Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          The link you followed doesn&rsquo;t match a section on {profile.name}&rsquo;s portfolio.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-7 btn-solid px-6 py-3 rounded-lg text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </button>
      </div>
    </main>
  )
}
