import React, { useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { profile } from '../data/portfolioData'
import { Reveal, SectionHeading } from './ui/MotionPrimitives'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from './ui/SocialIcons'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot anti-spam field
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [feedback, setFeedback] = useState('')
  const [copied, setCopied] = useState(false)

  const validate = () => {
    const next = {}
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    if (!EMAIL_RE.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim() || 'Portfolio Inquiry')
    const body = encodeURIComponent(
      `Name: ${formData.name.trim() || '-'}\nEmail: ${formData.email.trim() || '-'}\n\n${formData.message.trim()}`
    )
    return `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status === 'error') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFeedback('')
    if (formData.website.trim() !== '') return
    if (!validate()) return

    const mailtoHref = buildMailtoHref()
    setStatus('success')
    setFeedback("Your email draft is ready. Send it from your email client, and I'll get back to you soon.")
    window.location.assign(mailtoHref)
  }

  const inputClass =
    'w-full px-0 py-3 bg-transparent border-0 border-b border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none transition-colors rounded-none'

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 bg-[var(--bg-secondary)]/70 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Start a"
          highlight="conversation"
          description="Open to QA Engineer, QA Automation, API testing, and software engineering opportunities."
        />

        {/* Flipped layout: Form on LEFT, Direct Contact on RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Form (Left) */}
          <Reveal className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="studio-card p-6 sm:p-8 space-y-6">
              {/* Hidden Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange('website')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1"
                  >
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                    className={inputClass}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1"
                  >
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1"
                >
                  Subject <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange('subject')}
                  placeholder="QA Engineer role, automation opportunity, or collaboration"
                  aria-invalid={!!errors.subject}
                  className={inputClass}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1"
                >
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange('message')}
                  placeholder="Tell me a little about the role, project, or timeline..."
                  aria-invalid={!!errors.message}
                  className={`${inputClass} resize-y min-h-[115px]`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`px-4 py-3 text-sm flex items-start gap-2.5 border ${
                    status === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-solid px-6 py-3 rounded-lg text-sm cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
                <a href={buildMailtoHref()} className="btn-outline px-5 py-3 rounded-lg text-sm">
                  <Mail className="w-4 h-4 text-accent-2" />
                  Open in Email Client
                </a>
              </div>
            </form>
          </Reveal>

          {/* Direct Contact Column (Right) */}
          <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="border-t border-[var(--border-subtle)]">
              {/* Email row + copy */}
              <div className="py-5 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block text-sm sm:text-[15px] font-semibold text-[var(--text-primary)] hover:text-accent transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-accent transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone row */}
              <div className="py-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                    Phone
                  </p>
                  <a
                    href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
                    className="mt-1 block text-sm sm:text-[15px] font-semibold text-[var(--text-primary)] hover:text-accent transition-colors"
                  >
                    {profile.phone}
                  </a>
                </div>
                <Phone className="w-4 h-4 text-accent-2 shrink-0" />
              </div>

              {/* WhatsApp row */}
              <div className="py-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                    WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hi Suyash, I found your portfolio and would like to start a conversation.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm sm:text-[15px] font-semibold text-[var(--text-primary)] hover:text-accent transition-colors"
                  >
                    Start a WhatsApp chat
                  </a>
                </div>
                <MessageCircle className="w-4 h-4 text-accent-2 shrink-0" />
              </div>

              {/* Location row */}
              <div className="py-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                    Location
                  </p>
                  <p className="mt-1 text-sm sm:text-[15px] font-semibold text-[var(--text-primary)]">
                    {profile.location}
                  </p>
                </div>
                <MapPin className="w-4 h-4 text-accent shrink-0" />
              </div>
            </div>

            {/* Social Directory Links */}
            <div className="pt-2">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)] mb-3">
                Developer Profiles
              </p>
              <div className="grid grid-cols-1 gap-2">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card studio-card-hover px-4 py-3 flex items-center justify-between text-sm font-medium text-[var(--text-primary)]"
                >
                  <span className="inline-flex items-center gap-3">
                    <GithubIcon className="w-4 h-4 text-accent" />
                    GitHub
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-faint)]" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card studio-card-hover px-4 py-3 flex items-center justify-between text-sm font-medium text-[var(--text-primary)]"
                >
                  <span className="inline-flex items-center gap-3">
                    <LinkedinIcon className="w-4 h-4 text-accent" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-faint)]" />
                </a>
                <a
                  href={profile.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card studio-card-hover px-4 py-3 flex items-center justify-between text-sm font-medium text-[var(--text-primary)]"
                >
                  <span className="inline-flex items-center gap-3">
                    <LeetcodeIcon className="w-4 h-4 text-accent-2" />
                    LeetCode
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-faint)]" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
