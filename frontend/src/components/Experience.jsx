import React, { useEffect, useState } from 'react'

export default function Experience() {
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

    const section = document.getElementById('experience-content')
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      company: 'Paytm (One97 Communications Ltd.)',
      position: 'QA Automation Intern',
      duration: 'April 2025 - October 2025',
      location: 'Noida',
      points: [
        'Automated mobile app testing using Robot Framework and Appium',
        'Created end-to-end test scenarios for payment flows',
        'Improved test coverage by 25%',
        'Collaborated with cross-functional teams on bug identification'
      ]
    },
    {
      company: 'AICTE (TechSaksham)',
      position: 'AI Intern',
      duration: 'February - March 2025',
      location: 'Greater Noida',
      points: [
        'Developed ML models for predictive analytics',
        'Implemented data preprocessing pipelines',
        'Documented technical findings and presented to stakeholders',
        'Gained expertise in scikit-learn and data analysis'
      ]
    },
    {
      company: 'AICTE (TechSaksham)',
      position: 'Full Stack Web Development Intern',
      duration: 'February - March 2025',
      location: 'Remote',
      points: [
        'Built responsive web applications using React and Django',
        'Implemented REST APIs and database schemas',
        'Deployed applications to production environments',
        'Mentored peers on web development best practices'
      ]
    }
  ]

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4">
      <div id="experience-content" className={`max-w-4xl mx-auto w-full ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
        <h2 className="text-5xl font-bold font-syne mb-16 text-center">Experience</h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative card-hover">
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-24 bg-gradient-to-b from-cyan-accent to-transparent" />
              )}

              <div className="flex gap-6">
                {/* Timeline dot */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-cyan-accent rounded-full flex items-center justify-center text-dark-bg font-bold">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow bg-gradient-to-r from-cyan-accent/10 to-transparent p-6 rounded-lg border border-cyan-accent/30">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-2xl font-syne font-bold text-cyan-accent">{exp.position}</h3>
                      <p className="text-gray-400 font-semibold">{exp.company}</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 mb-4">{exp.duration} • {exp.location}</p>

                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="text-gray-300 flex items-start">
                        <span className="text-cyan-accent mr-3 mt-1">▸</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
