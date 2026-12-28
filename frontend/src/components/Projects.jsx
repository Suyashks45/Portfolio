import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  GitFork,
  Layers,
  Star,
  UserCheck,
  X,
} from 'lucide-react'
import {
  fallbackProjects,
  isValidHttpUrl,
  projectEnrichment,
  qaProjects,
  siteConfig,
} from '../data/portfolioData'
import { SectionHeading } from './ui/MotionPrimitives'
import { ProjectArtwork } from './ui/ProjectArtwork'
import { GithubIcon } from './ui/SocialIcons'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

function GitHubReposDirectory() {
  const username = siteConfig.github.username?.trim()
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (!username) return
    const cacheKey = `sk-gh-repos-${username}`

    try {
      const cached = sessionStorage.getItem(cacheKey)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (Date.now() - parsed.ts < 10 * 60 * 1000 && Array.isArray(parsed.data)) {
          setRepos(parsed.data)
          setStatus('ready')
          return
        }
      }
    } catch {
      // Ignore storage errors
    }

    const controller = new AbortController()
    setStatus('loading')

    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=18`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`)
        return res.json()
      })
      .then((data) => {
        const list = (Array.isArray(data) ? data : []).filter((r) => !r.fork)
        const featured = siteConfig.github.featuredRepos || []
        const ordered =
          featured.length > 0
            ? [
                ...featured
                  .map((name) => list.find((r) => r.name.toLowerCase() === name.toLowerCase()))
                  .filter(Boolean),
                ...list.filter((r) => !featured.some((f) => f.toLowerCase() === r.name.toLowerCase())),
              ]
            : list
        const finalRepos = ordered.slice(0, siteConfig.github.maxRepos)
        setRepos(finalRepos)
        setStatus('ready')
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: finalRepos }))
        } catch {
          // Ignore quota errors
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error')
      })

    return () => controller.abort()
  }, [username])

  if (!username || status === 'error') return null

  return (
    <div className="mt-16 pt-12 border-t border-[var(--border-subtle)]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-2 mb-1">
            Live Index · @{username}
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
            <GithubIcon className="w-5 h-5 text-accent" />
            Public Repositories
          </h3>
        </div>
        <a
          href={`https://github.com/${encodeURIComponent(username)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
        >
          Browse GitHub
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Editorial directory list (distinct from 3-col card grid) */}
      {status === 'loading' ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 bg-[var(--bg-subtle)] animate-pulse" aria-hidden="true" />
          ))}
        </div>
      ) : repos.length > 0 ? (
        <div className="border-t border-[var(--border-subtle)]">
          {repos.map((repo, idx) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center py-4 px-2 border-b border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] transition-colors group"
            >
              <div className="md:col-span-4 flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] text-[var(--text-faint)] shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-mono text-sm font-semibold text-[var(--text-primary)] group-hover:text-accent transition-colors truncate">
                  {repo.name}
                </span>
              </div>
              <p className="md:col-span-5 text-xs text-[var(--text-muted)] line-clamp-1">
                {repo.description || 'Public repository on GitHub.'}
              </p>
              <div className="md:col-span-3 flex items-center md:justify-end gap-4 font-mono text-[11px] text-[var(--text-muted)]">
                <span className="text-accent-2">{repo.language || 'Code'}</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3 text-amber-400" />
                  {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="w-3 h-3" />
                  {repo.forks_count}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  const hasGithub = project && isValidHttpUrl(project.githubLink)
  const hasLive = project && isValidHttpUrl(project.liveUrl)

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-lg">
              <div className="flex items-center gap-3 min-w-0 font-mono text-xs">
                <span className="px-2.5 py-0.5 bg-accent-soft border border-[var(--border-strong)] text-accent shrink-0">
                  {project.category}
                </span>
                <span className="truncate text-[var(--text-muted)]">{project.period}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="grid place-items-center w-9 h-9 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-accent hover:border-[var(--accent)] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Banner Artwork */}
            <div className="aspect-[16/7] w-full overflow-hidden border-b border-[var(--border-subtle)]">
              <ProjectArtwork visual={project.visual} />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-7">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack?.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.contribution && (
                <div className="border-l-2 border-[var(--accent)] bg-accent-soft p-5">
                  <h4 className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent mb-2">
                    <UserCheck className="w-4 h-4" />
                    My Contribution
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.contribution}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.details?.length > 0 && (
                  <div className="border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
                    <h4 className="text-sm font-bold text-[var(--text-primary)] mb-3">
                      Key Features &amp; Scope
                    </h4>
                    <ul className="space-y-2.5">
                      {project.details.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.architectureHighlights?.length > 0 && (
                  <div className="border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
                    <h4 className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)] mb-3">
                      <Layers className="w-4 h-4 text-accent-2" />
                      Engineering &amp; Architecture
                    </h4>
                    <ul className="space-y-2.5">
                      {project.architectureHighlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-2)] shrink-0 mt-2" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2.5">
                  {hasGithub && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid px-4 py-2.5 rounded-lg text-sm"
                    >
                      <GithubIcon className="w-4 h-4" />
                      Source Code
                    </a>
                  )}
                  {hasLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline px-4 py-2.5 rounded-lg text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                  {!hasGithub && !hasLive && (
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      Internship QA engagement — public repository not attached.
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-outline px-4 py-2.5 rounded-lg text-sm cursor-pointer"
                >
                  Close Details
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    let active = true
    const fetchProjects = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/projects`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        const raw = Array.isArray(data) && data.length > 0 ? data : fallbackProjects
        const backendMapped = raw.map((p) => {
          const extra = projectEnrichment[p.id] || {}
          return {
            ...p,
            category: extra.category || 'Software Project',
            period: extra.period || 'Featured Project',
            visual: extra.visual || 'default',
            contribution: extra.contribution || '',
            architectureHighlights: extra.architectureHighlights || [],
            liveUrl: extra.liveUrl || '',
          }
        })
        if (active) {
          // Showcase QA resume projects (Ooredoo & Zamtel) first, followed by dev projects from backend
          setProjects([...qaProjects, ...backendMapped])
        }
      } catch {
        if (active) {
          const backendMapped = fallbackProjects.map((p) => ({
            ...p,
            ...(projectEnrichment[p.id] || {}),
          }))
          setProjects([...qaProjects, ...backendMapped])
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    fetchProjects()
    return () => {
      active = false
    }
  }, [])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  )

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [projects, selectedCategory]
  )

  return (
    <section id="projects" className="relative py-20 sm:py-24 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Selected Work"
          title="Featured"
          highlight="projects"
          description="QA testing case studies (Ooredoo & Zamtel) alongside full-stack and ML projects."
        />

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {[0, 1].map((i) => (
              <div key={i} className="studio-card h-80 animate-pulse" aria-hidden="true" />
            ))}
          </div>
        ) : (
          <>
            {/* Underlined Filter Tabs */}
            <div
              role="tablist"
              aria-label="Project category filter"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-subtle)] mb-10"
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative pb-3 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-accent'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat}
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterLine"
                        className="absolute left-0 right-0 -bottom-px h-[2px] bg-[var(--accent)]"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Editorial Featured-First Grid (first item spans full width horizontally!) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredProjects.map((project, idx) => {
                const isFeatured = idx === 0 && filteredProjects.length >= 3
                const hasGithub = isValidHttpUrl(project.githubLink)
                const hasLive = isValidHttpUrl(project.liveUrl)

                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className={`studio-card studio-card-hover overflow-hidden group flex flex-col ${
                      isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                    }`}
                  >
                    {/* Preview */}
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Open detailed view for ${project.title}`}
                      className={`relative overflow-hidden border-b ${
                        isFeatured
                          ? 'lg:col-span-5 lg:border-b-0 lg:border-r min-h-[240px]'
                          : 'aspect-[16/9]'
                      } border-[var(--border-subtle)] text-left cursor-pointer block w-full`}
                    >
                      <ProjectArtwork visual={project.visual} />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider bg-black/70 text-emerald-300 border border-white/15">
                        0{idx + 1} · {project.category}
                      </span>
                    </button>

                    {/* Details */}
                    <div
                      className={`p-6 sm:p-7 flex flex-col flex-1 ${
                        isFeatured ? 'lg:col-span-7 lg:p-8' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] text-accent-2">
                          {project.period}
                        </span>
                      </div>

                      <h3
                        className={`font-bold text-[var(--text-primary)] group-hover:text-accent transition-colors ${
                          isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
                        {project.description}
                      </p>

                      {project.details?.length > 0 && (
                        <ul className="mt-4 space-y-1.5">
                          {project.details.slice(0, isFeatured ? 3 : 2).map((d, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--text-secondary)]"
                            >
                              <span className="w-1 h-1 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack?.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 font-mono text-[11px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="btn-solid px-4 py-2.5 rounded-lg text-xs sm:text-[13px] cursor-pointer"
                        >
                          Case Study
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                        {hasGithub && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline px-3.5 py-2.5 rounded-lg text-xs sm:text-[13px]"
                          >
                            <GithubIcon className="w-4 h-4" />
                            GitHub
                          </a>
                        )}
                        {hasLive && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline px-3.5 py-2.5 rounded-lg text-xs sm:text-[13px]"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </div>

            {/* Live GitHub Directory List */}
            <GitHubReposDirectory />
          </>
        )}
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
