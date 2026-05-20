import React, { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setMessage('✅ Message received! I\'ll get back to you soon.')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setMessage(''), 5000)
      } else {
        setMessage('❌ Error sending message. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      setMessage('❌ Error sending message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-5xl font-bold font-syne mb-4 text-center">Get In Touch</h2>
        <p className="text-gray-400 text-center mb-16">Have a project in mind or want to collaborate? Feel free to reach out!</p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-cyan-accent/10 to-transparent rounded-lg border border-cyan-accent/30 p-8">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-cyan-accent mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-dark-bg border border-cyan-accent/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-accent transition-colors"
                placeholder="Your name"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-cyan-accent mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-dark-bg border border-cyan-accent/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-accent transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-cyan-accent mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full bg-dark-bg border border-cyan-accent/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-accent transition-colors resize-none"
                placeholder="Your message here..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-accent text-dark-bg font-bold py-3 rounded-lg hover:scale-105 transition-transform disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {message && (
              <p className="mt-4 text-center text-sm">{message}</p>
            )}
          </form>

          {/* Direct Contact Info */}
          <div className="space-y-8">
            <div className="card-hover bg-gradient-to-r from-cyan-accent/10 to-transparent rounded-lg border border-cyan-accent/30 p-6">
              <div className="flex items-start gap-4">
                <div className="text-2xl">✉️</div>
                <div>
                  <h3 className="text-lg font-syne font-bold text-cyan-accent mb-2">Email</h3>
                  <a href="mailto:suyashkumar.273311@gmail.com" className="text-gray-400 hover:text-cyan-accent transition-colors">
                    suyashkumar.273311@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="card-hover bg-gradient-to-r from-cyan-accent/10 to-transparent rounded-lg border border-cyan-accent/30 p-6">
              <div className="flex items-start gap-4">
                <div className="text-2xl">📱</div>
                <div>
                  <h3 className="text-lg font-syne font-bold text-cyan-accent mb-2">Phone</h3>
                  <p className="text-gray-400">+91-8756654223</p>
                </div>
              </div>
            </div>

            <div className="card-hover bg-gradient-to-r from-cyan-accent/10 to-transparent rounded-lg border border-cyan-accent/30 p-6">
              <div className="flex items-start gap-4">
                <div className="text-2xl">📍</div>
                <div>
                  <h3 className="text-lg font-syne font-bold text-cyan-accent mb-2">Location</h3>
                  <p className="text-gray-400">Maharajganj, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>

            <div className="card-hover bg-gradient-to-r from-cyan-accent/10 to-transparent rounded-lg border border-cyan-accent/30 p-6">
              <div className="flex items-start gap-4">
                <div className="text-2xl">🔗</div>
                <div>
                  <h3 className="text-lg font-syne font-bold text-cyan-accent mb-2">LinkedIn</h3>
                  <a href="https://www.linkedin.com/in/suyash-kumar-781114263/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-accent transition-colors">
                    Connect with me
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
