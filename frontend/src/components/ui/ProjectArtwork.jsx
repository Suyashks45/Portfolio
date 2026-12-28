import React from 'react'
import { Activity, Gavel, Layers, Smartphone, UtensilsCrossed, Wallet } from 'lucide-react'

const themes = {
  ooredoo: {
    bg: 'bg-[#1a1112]',
    accent: 'text-rose-400 border-rose-500/35 bg-rose-500/10',
    line: 'bg-rose-400/50',
    Icon: Smartphone,
    label: 'RECHARGE · EN/AR RTL · GAMIFICATION',
    nodes: ['Plans', 'EN/AR', 'Banners', 'Rewards'],
  },
  zamtel: {
    bg: 'bg-[#111913]',
    accent: 'text-emerald-400 border-emerald-500/35 bg-emerald-500/10',
    line: 'bg-emerald-400/50',
    Icon: Wallet,
    label: 'ZAMTEL MONEY · B2B · B2C · C2C',
    nodes: ['Onboard', 'Bundles', 'Wallet', 'Ledger'],
  },
  recipe: {
    bg: 'bg-[#101815]',
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    line: 'bg-emerald-400/50',
    Icon: UtensilsCrossed,
    label: 'DJANGO · ORM · MEDIA CRUD',
    nodes: ['Auth', 'Recipes', 'Search', 'Media'],
  },
  medical: {
    bg: 'bg-[#181611]',
    accent: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    line: 'bg-amber-400/50',
    Icon: Activity,
    label: 'SCIKIT-LEARN · PREDICTION PIPELINE',
    nodes: ['Input', 'Clean', 'Model', 'Score'],
  },
  auction: {
    bg: 'bg-[#121619]',
    accent: 'text-teal-300 border-teal-400/30 bg-teal-500/10',
    line: 'bg-teal-400/50',
    Icon: Gavel,
    label: 'MERN · WEBSOCKETS · RBAC',
    nodes: ['Buyer', 'WS', 'Seller', 'Mongo'],
  },
  default: {
    bg: 'bg-[#141715]',
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    line: 'bg-emerald-400/50',
    Icon: Layers,
    label: 'SYSTEM ARCHITECTURE',
    nodes: ['UI', 'API', 'Core', 'DB'],
  },
}

export function ProjectArtwork({ visual = 'default', className = '' }) {
  const t = themes[visual] || themes.default
  const { Icon } = t

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${t.bg} bg-dot-matrix flex flex-col items-center justify-center p-6 select-none ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-4 border border-white/10 pointer-events-none" />
      <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-emerald-400/60" />
      <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-amber-400/60" />

      <div className="relative w-full max-w-[300px] flex flex-col items-center gap-4">
        <div
          className={`w-12 h-12 rounded-lg border grid place-items-center transition-transform duration-300 group-hover:scale-110 ${t.accent}`}
        >
          <Icon className="w-6 h-6" />
        </div>

        <div className="w-full flex items-center justify-between gap-1.5">
          {t.nodes.map((node, i) => (
            <React.Fragment key={node}>
              <span className="flex-1 py-1.5 px-1 text-center font-mono text-[10px] tracking-wide text-[#e7e8e2] bg-white/5 border border-white/15">
                {node}
              </span>
              {i < t.nodes.length - 1 && <span className={`w-2.5 h-px shrink-0 ${t.line}`} />}
            </React.Fragment>
          ))}
        </div>

        <p className="font-mono text-[10px] tracking-[0.16em] text-[#a9ada5] text-center">
          {t.label}
        </p>
      </div>
    </div>
  )
}
