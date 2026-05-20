import React, { useState, useEffect } from 'react'

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  const texts = ['Backend Developer', 'QA Automation Engineer', 'Full Stack Developer']
  const currentText = texts[textIndex]

  useEffect(() => {
    if (charIndex < currentText.length) {
      const timer = setTimeout(() => {
        setDisplayText(displayText + currentText[charIndex])
        setCharIndex(charIndex + 1)
      }, 100)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => {
        setDisplayText('')
        setCharIndex(0)
        setTextIndex((textIndex + 1) % texts.length)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [charIndex, textIndex, currentText, displayText])

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-7xl font-bold font-syne mb-6 fade-in-up">
          Hi, I'm Suyash Kumar
        </h1>
        
        <div className="text-2xl md:text-3xl text-cyan-accent font-syne mb-8 h-12">
          <span>{displayText}</span>
          <span className="animate-pulse">|</span>
        </div>

        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Passionate backend developer and QA automation engineer crafting robust, scalable solutions with Java, Spring Boot, and full-stack technologies.
        </p>

        <div className="flex gap-6 justify-center mb-12 flex-wrap">
          <button
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-cyan-accent text-dark-bg font-bold rounded-lg hover:scale-105 transition-transform"
          >
            View Projects
          </button>
          <a
            href="/My_Resume.pdf"
            download
            className="px-8 py-3 border-2 border-cyan-accent text-cyan-accent font-bold rounded-lg hover:bg-cyan-accent/10 transition-colors"
          >
            Download Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 justify-center">
          <a href="https://github.com/Suyashks45" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-accent transition-colors">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/suyash-kumar-781114263/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-accent transition-colors">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
          <a href="https://www.facebook.com/suyash.kumar.7739814/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-accent transition-colors">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.333v21.333C0 23.403.597 24 1.325 24h11.497V14.708h-3.13v-3.62h3.13V8.412c0-3.1 1.894-4.787 4.66-4.787 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.62h-3.12V24h6.116c.73 0 1.325-.597 1.325-1.333V1.333C24 .597 23.403 0 22.675 0z" />
            </svg>
          </a>
          <a href="https://leetcode.com/u/SuyashKumar45/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-accent transition-colors">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16.102 17.93h2.746v-5.686h4.306l-1.104-3.852h-3.202V8.5c0-.918.231-1.953 1.988-1.953h1.992V2.738h-2.746c-3.446 0-4.232 2.313-4.232 4.828v3.053H9.41l1.104 3.852h3.588v5.686Z" />
            </svg>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-cyan-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
