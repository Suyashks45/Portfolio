import React from 'react'

export function BrandMark({ monogram = 'SK', name = 'Suyash Kumar' }) {
  return (
    <span className="inline-flex items-center gap-3 select-none group">
      <span className="relative grid place-items-center w-9 h-9 rounded-lg border border-[var(--border-strong)] bg-accent-soft text-xs font-display font-extrabold tracking-tight text-accent transition-transform group-hover:-rotate-3">
        {monogram}
        <span
          className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[var(--accent-2)]"
          aria-hidden="true"
        />
      </span>
      <span className="font-display font-bold text-sm sm:text-[15px] text-[var(--text-primary)] tracking-tight">
        {name}
      </span>
    </span>
  )
}
