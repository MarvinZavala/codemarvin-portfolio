'use client'

import { useTranslations } from 'next-intl'
import { ArrowDown, Github, Linkedin, Mail, MapPin, Sparkles, Code2, Rocket } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { useThrottle } from '@/lib/hooks/useThrottle'

export default function HeroSection() {
  const t = useTranslations('hero')
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setIsVisible(true)
    })
    return () => cancelAnimationFrame(timer)
  }, [])

  // Throttle mouse move handler to improve performance
  const handleMouseMove = useThrottle((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY })
  }, 16) // ~60fps

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  // Memoize scroll handlers
  const scrollToProjects = useCallback(() => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const scrollToContact = useCallback(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Interactive Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Code Elements */}
        <div className="absolute top-1/4 left-1/4 opacity-10 animate-float">
          <Code2 className="w-8 h-8 text-blue-400" />
        </div>
        <div className="absolute top-1/3 right-1/4 opacity-10 animate-float-delayed">
          <Rocket className="w-6 h-6 text-emerald-400" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 opacity-10 animate-float">
          <Sparkles className="w-7 h-7 text-blue-400" />
        </div>
        
        {/* Mouse Follower Effect - Only update when throttled */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/5 to-emerald-500/5 rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Enhanced Profile Avatar */}
          <div className={`inline-block relative mb-8 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 mx-auto group">
              {/* Outer rotating ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-600 rounded-full animate-spin-slow opacity-80"></div>
              {/* Middle ring */}
              <div className="absolute inset-2 bg-gradient-to-r from-emerald-500 via-blue-500 to-emerald-600 rounded-full animate-reverse-spin opacity-60"></div>
              {/* Inner avatar */}
              <div className="absolute inset-4 bg-slate-900 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-300">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">MZ</span>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
            </div>
          </div>

          {/* Enhanced Greeting with Animation */}
          <div className={`transition-all duration-1000 delay-200 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-blue-400 animate-pulse"></div>
              <p className="text-lg sm:text-xl text-blue-400 font-medium">
                {t('greeting')}
              </p>
              <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-blue-400 animate-pulse"></div>
            </div>
          </div>

          {/* Enhanced Name with Gradient */}
          <div className={`transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-500 bg-clip-text text-transparent animate-gradient-x">
                {t('name')}
              </span>
            </h1>
          </div>

          {/* Enhanced Title Badge */}
          <div className={`transition-all duration-1000 delay-400 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-800/90 via-slate-700/90 to-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-600/50 mb-6 shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 group">
              <div className="relative">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping opacity-20"></div>
              </div>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-300">
                {t('title')}
              </p>
              <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
            </div>
          </div>

          {/* Enhanced Subtitle */}
          <div className={`transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <p className="text-xl sm:text-2xl lg:text-3xl text-slate-300 font-light mb-6 max-w-4xl mx-auto leading-relaxed">
              <span className="text-blue-400 font-medium">Building the future</span> of web applications with{' '}
              <span className="text-emerald-400 font-medium">React & Next.js</span>
            </p>
          </div>

          {/* Enhanced Description */}
          <div className={`transition-all duration-1000 delay-600 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed">
              {t('description')}
            </p>
          </div>

          {/* Location */}
          <div className={`transition-all duration-1000 delay-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 text-slate-400 mb-8">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">Oakland, California</span>
            </div>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className={`transition-all duration-1000 delay-800 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <button
                onClick={scrollToProjects}
                className="group relative px-10 py-5 bg-gradient-to-r from-blue-500 via-blue-600 to-emerald-500 text-white font-bold rounded-2xl shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-2 hover:scale-105 transition-all duration-500 overflow-hidden"
                aria-label="Scroll to view my projects"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-emerald-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center gap-3 text-lg">
                  <Rocket className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                  {t('cta.primary')}
                  <ArrowDown className="w-5 h-5 group-hover:animate-bounce" />
                </span>
              </button>
              
              <button
                onClick={scrollToContact}
                className="group px-10 py-5 bg-slate-800/80 backdrop-blur-xl text-white font-bold rounded-2xl border-2 border-slate-600/50 hover:border-emerald-400/80 hover:bg-slate-700/80 transform hover:-translate-y-2 hover:scale-105 transition-all duration-500 shadow-xl hover:shadow-emerald-500/10"
                aria-label="Scroll to contact section"
              >
                <span className="flex items-center gap-3 text-lg">
                  <Mail className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  {t('cta.secondary')}
                </span>
              </button>
            </div>
          </div>

          {/* Social Links - MINIMAL STYLE */}
          <div className={`transition-all duration-1000 delay-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex justify-center gap-6">
              <a
                href="https://github.com/marvzavala"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 bg-slate-800/90 backdrop-blur-sm rounded-full border border-slate-600 hover:border-blue-400 transform hover:-translate-y-1 transition-all duration-300"
                aria-label="Visit my GitHub profile"
              >
                <Github className="w-6 h-6 text-slate-400 group-hover:text-blue-400 transition-colors" />
              </a>
              
              <a
                href="https://linkedin.com/in/marvin-zavala"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 bg-slate-800/90 backdrop-blur-sm rounded-full border border-slate-600 hover:border-blue-400 transform hover:-translate-y-1 transition-all duration-300"
                aria-label="Visit my LinkedIn profile"
              >
                <Linkedin className="w-6 h-6 text-slate-400 group-hover:text-blue-400 transition-colors" />
              </a>
              
              <a
                href="mailto:hello@marvinzavala.dev"
                className="group p-3 bg-slate-800/90 backdrop-blur-sm rounded-full border border-slate-600 hover:border-emerald-400 transform hover:-translate-y-1 transition-all duration-300"
                aria-label="Send me an email"
              >
                <Mail className="w-6 h-6 text-slate-400 group-hover:text-emerald-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex flex-col items-center gap-2 text-slate-500">
              <span className="text-sm font-medium">Scroll to explore</span>
              <ArrowDown className="w-5 h-5 animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}