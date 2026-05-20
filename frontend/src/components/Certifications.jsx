import React, { useEffect, useState } from 'react'

export default function Certifications() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById('certifications-content')
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const certifications = [
    {
      title: 'Cybersecurity Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'January 2024'
    },
    {
      title: 'Google AI Essentials',
      issuer: 'Google',
      date: 'February 2025'
    },
    {
      title: 'Python Essentials 1',
      issuer: 'Cisco',
      date: 'February 2025'
    },
    {
      title: 'Data Analytics Essentials',
      issuer: 'Google',
      date: 'March 2025'
    },
    {
      title: 'C Training Certificate',
      issuer: 'Various',
      date: 'January 2024'
    }
  ]

  return (
    <section className="flex items-center justify-center py-16 px-4">
      <div id="certifications-content" className={`max-w-5xl mx-auto w-full ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
        <h2 className="text-5xl font-bold font-syne mb-12 text-center">Certifications</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="card-hover bg-gradient-to-r from-cyan-accent/10 to-transparent rounded-lg border border-cyan-accent/30 p-6"
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl">🎖️</div>
                <div>
                  <h3 className="text-lg font-syne font-bold text-cyan-accent mb-2">{cert.title}</h3>
                  <p className="text-gray-400">{cert.issuer}</p>
                  <p className="text-sm text-gray-500 mt-2">{cert.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
