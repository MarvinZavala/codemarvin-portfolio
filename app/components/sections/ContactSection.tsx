'use client'

import { useTranslations } from 'next-intl'
import { Mail, MapPin, Github, Linkedin, Send, MessageCircle, Calendar, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function ContactSection() {
  const t = useTranslations('contact')
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById('contact')
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Simulate form submission - replace with actual service
      await new Promise(resolve => setTimeout(resolve, 2000))
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 mb-4">
              <MessageCircle className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold text-lg">Get In Touch</span>
              <MessageCircle className="w-6 h-6 text-emerald-400" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">
                {t('title')}
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Enhanced Contact Info */}
          <div className={`space-y-8 transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            {/* Email Card */}
            <div className="group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-slate-500/50 hover-lift transition-all duration-500">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">Email</h3>
                  <a 
                    href="mailto:hello@marvinzavala.dev" 
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-300 text-lg font-medium"
                  >
                    hello@marvinzavala.dev
                  </a>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-slate-500/50 hover-lift transition-all duration-500">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-8 h-8 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors duration-300">Location</h3>
                  <p className="text-slate-300 text-lg font-medium">Oakland, California</p>
                  <p className="text-slate-400 text-sm">Available for remote work</p>
                </div>
              </div>
            </div>

            {/* Availability Card */}
            <div className="group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-slate-500/50 hover-lift transition-all duration-500">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="w-8 h-8 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors duration-300">Availability</h3>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-emerald-400 font-semibold">Available for new projects</span>
                  </div>
                  <p className="text-slate-400 text-sm">Usually responds within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Enhanced Social Links */}
            <div className="bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-emerald-400" />
                Connect with me
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/marvzavala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-slate-800/60 rounded-2xl border border-slate-600 hover:border-blue-400 hover:bg-slate-700/60 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105"
                >
                  <Github className="w-8 h-8 text-slate-400 group-hover:text-blue-400 transition-colors duration-300" />
                </a>
                <a
                  href="https://www.linkedin.com/in/marvin-zavaladev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-slate-800/60 rounded-2xl border border-slate-600 hover:border-emerald-400 hover:bg-slate-700/60 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105"
                >
                  <Linkedin className="w-8 h-8 text-slate-400 group-hover:text-emerald-400 transition-colors duration-300" />
                </a>
              </div>
            </div>
          </div>

          {/* Enhanced Contact Form */}
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="bg-black/40 backdrop-blur-xl p-10 rounded-3xl border border-slate-700/30 hover:border-slate-500/50 transition-all duration-500">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-white mb-3 flex items-center justify-center gap-3">
                  <Send className="w-8 h-8 text-emerald-400" />
                  Send me a message
                </h3>
                <p className="text-slate-400">Let&apos;s discuss your next project</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-300 mb-3">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-slate-800/60 border-2 border-slate-600 rounded-2xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-lg"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-slate-300 mb-3">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-slate-800/60 border-2 border-slate-600 rounded-2xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-lg"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-slate-300 mb-3">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-6 py-4 bg-slate-800/60 border-2 border-slate-600 rounded-2xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 resize-none text-lg"
                    placeholder="Tell me about your project, timeline, and budget..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-8 py-5 bg-gradient-to-r from-blue-500 via-blue-600 to-emerald-500 hover:from-emerald-500 hover:via-emerald-600 hover:to-blue-500 text-white font-bold rounded-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 shadow-2xl hover:shadow-blue-500/25 text-lg ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  <span className="flex items-center justify-center gap-3">
                    {isSubmitting ? (
                      <>
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-6 h-6" />
                        Send Message
                      </>
                    )}
                  </span>
                </button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="p-4 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl text-emerald-400 text-center font-medium">
                    ✅ Message sent successfully! I&apos;ll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-2xl text-red-400 text-center font-medium">
                    ❌ Something went wrong. Please try again or email me directly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}