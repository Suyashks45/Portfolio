import React, { useEffect, useState } from 'react'
import aboutPhoto from '../assets/about-photo.svg'

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const portraitSrc = '/profile-photo.jpeg'

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById('about-content')
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="flex items-center justify-center py-16 px-4">
      <div id="about-content" className={`max-w-4xl mx-auto ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
        <h2 className="text-5xl font-bold font-syne mb-8 text-center">About Me</h2>

        <div className="flex justify-center mb-10 bg-slate-950/80 p-4 rounded-[42px] shadow-[0_40px_100px_rgba(0,245,212,0.08)]">
          <img
            src={portraitSrc}
            onError={(event) => {
              event.currentTarget.onerror = null
              event.currentTarget.src = aboutPhoto
            }}
            alt="Professional portrait"
            className="w-full max-w-md rounded-[36px] border border-cyan-accent/20 shadow-[0_30px_80px_rgba(0,245,212,0.08)] object-cover"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-12">
          <div>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I'm a dedicated backend developer and QA automation engineer with a passion for building scalable, robust solutions.
              With expertise in Java, Spring Boot, and full-stack technologies, I transform complex problems into elegant, efficient code.
            </p>
            <div className="bg-gradient-to-r from-cyan-accent/20 to-transparent p-6 rounded-lg border border-cyan-accent/30">
              <p className="text-cyan-accent font-syne text-2xl font-bold">300+</p>
              <p className="text-gray-400">DSA Problems Solved on LeetCode & GeeksforGeeks</p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-syne font-bold mb-4">Education</h3>
            
            <div className="border-l-2 border-cyan-accent pl-6">
              <div className="mb-6">
                <p className="font-bold text-cyan-accent">B.Tech CSIT</p>
                <p className="text-gray-400">Dronacharya Group of Institutions</p>
                <p className="text-sm text-gray-500">2022–2026 | SGPA: 7.36</p>
              </div>
              
              <div className="mb-6">
                <p className="font-bold text-cyan-accent">Intermediate</p>
                <p className="text-gray-400">RPM Academy</p>
                <p className="text-sm text-gray-500">2021 | 78%</p>
              </div>
              
              <div>
                <p className="font-bold text-cyan-accent">High School</p>
                <p className="text-gray-400">Sacred Heart Sr. Secondary School</p>
                <p className="text-sm text-gray-500">2019 | 78.6%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
