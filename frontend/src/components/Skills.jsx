import React, { useEffect, useState } from 'react'

const skillIcons = {
  Languages: '💻',
  Web: '🌐',
  Databases: '🗄️',
  Cloud: '☁️',
  Testing: '✅',
  Tools: '🛠️'
}

export default function Skills() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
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

    const section = document.getElementById('skills-content')
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch('/api/skills')
        const data = await response.json()
        setSkills(data)
      } catch (error) {
        console.error('Error fetching skills:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSkills()
  }, [])

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="text-center">
          <p className="text-gray-400">Loading skills...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4">
      <div id="skills-content" className={`max-w-5xl mx-auto w-full ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
        <h2 className="text-5xl font-bold font-syne mb-16 text-center">Skills</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {skills.map((skillGroup, index) => (
            <div key={index} className="card-hover bg-gradient-to-br from-cyan-accent/10 to-transparent rounded-lg border border-cyan-accent/30 p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{skillIcons[skillGroup.category] || '⚡'}</span>
                <h3 className="text-xl font-syne font-bold text-cyan-accent">{skillGroup.category}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {skillGroup.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-cyan-accent/10 text-cyan-accent text-sm rounded-full border border-cyan-accent/50 hover:bg-cyan-accent/20 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
