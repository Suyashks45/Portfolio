import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Cloud, Code2, Database, Globe, ShieldCheck, Users, Wrench } from 'lucide-react'
import { qaSkillGroups, skillCategoryMeta } from '../data/portfolioData'
import { SectionHeading } from './ui/MotionPrimitives'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

const categoryIcons = {
  code: Code2,
  globe: Globe,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
  wrench: Wrench,
  check: CheckCircle2,
  users: Users,
}

export default function Skills() {
  const [skillGroups, setSkillGroups] = useState(qaSkillGroups)
  const [loading, setLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    let active = true
    const fetchSkills = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/skills`)
        if (!res.ok) return
        const data = await res.json()
        if (!active || !Array.isArray(data)) return
        // Keep QA resume skill groups first, append any extra non-overlapping skills from backend
        const qaExisting = new Set(
          qaSkillGroups.flatMap((g) => g.skills.map((s) => s.toLowerCase()))
        )
        const extraWeb = data.find((g) => g.category === 'Web')
        const extraCloud = data.find((g) => g.category === 'Cloud')
        const extras = []
        if (extraWeb) {
          const unique = extraWeb.skills.filter((s) => !qaExisting.has(s.toLowerCase()))
          if (unique.length) {
            extras.push({
              category: 'Web & Cloud',
              title: 'Web & Cloud',
              description: 'Additional web and cloud platforms from full-stack & academic projects.',
              icon: 'globe',
              skills: [
                ...unique,
                ...(extraCloud?.skills || []).filter((s) => !qaExisting.has(s.toLowerCase())),
              ],
            })
          }
        }
        setSkillGroups([...qaSkillGroups, ...extras])
      } catch {
        if (active) setSkillGroups(qaSkillGroups)
      } finally {
        if (active) setLoading(false)
      }
    }
    fetchSkills()
    return () => {
      active = false
    }
  }, [])

  const visibleGroups =
    selectedCategory === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.category === selectedCategory)

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 bg-[var(--bg-secondary)]/70 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Technical Stack"
          title="Tools, languages &"
          highlight="frameworks"
          description="Testing types, FRS practices, Playwright automation, Postman, Jira, programming, and databases."
        />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="studio-card p-6 animate-pulse space-y-4" aria-hidden="true">
                <div className="h-4 w-1/2 bg-[var(--bg-subtle)]" />
                <div className="h-3 w-full bg-[var(--bg-subtle)]" />
                <div className="flex gap-2">
                  <div className="h-7 w-16 bg-[var(--bg-subtle)]" />
                  <div className="h-7 w-20 bg-[var(--bg-subtle)]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Underlined Tab Filter Bar (distinct from rounded pill buttons) */}
            <div
              role="tablist"
              aria-label="Skill category filter"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-subtle)] mb-10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`relative pb-3 text-sm font-medium transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'text-accent'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                All ({skillGroups.length})
                {selectedCategory === 'all' && (
                  <motion.span
                    layoutId="skillFilterLine"
                    className="absolute left-0 right-0 -bottom-px h-[2px] bg-[var(--accent)]"
                  />
                )}
              </button>

              {skillGroups.map((group) => {
                const isActive = selectedCategory === group.category
                return (
                  <button
                    key={group.category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(group.category)}
                    className={`relative pb-3 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-accent'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {group.category}
                    {isActive && (
                      <motion.span
                        layoutId="skillFilterLine"
                        className="absolute left-0 right-0 -bottom-px h-[2px] bg-[var(--accent)]"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Sharp Bordered Bento Grid */}
            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${
                visibleGroups.length === 1 ? 'lg:grid-cols-1 max-w-2xl' : 'lg:grid-cols-3'
              } gap-4`}
            >
              {visibleGroups.map((group, idx) => {
                const meta = group.title
                  ? group
                  : skillCategoryMeta[group.category] || {
                      title: group.category,
                      description: 'Applied technical capabilities and tools.',
                      icon: 'code',
                    }
                const Icon = categoryIcons[meta.icon] || Code2

                return (
                  <motion.article
                    layout
                    key={group.category}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="studio-card studio-card-hover p-6 flex flex-col h-full"
                  >
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <span className="grid place-items-center w-10 h-10 border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-accent shrink-0">
                          <Icon className="w-5 h-5" />
                        </span>
                        <div>
                          <h3 className="text-base font-bold text-[var(--text-primary)]">
                            {meta.title}
                          </h3>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-faint)]">
                            {group.skills.length} tools
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-accent-2">0{idx + 1}</span>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed mb-5">
                      {meta.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[var(--border-subtle)]">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-accent transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
