'use client'

import { useTranslations } from 'next-intl'
import { Calendar, MapPin, GraduationCap, Award, Code, Users, Target, Lightbulb, Heart, Trophy, Sparkles, MapPinned, Smartphone } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function AboutSection() {
  const t = useTranslations('about')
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

    const section = document.getElementById('about')
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="relative py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-emerald-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 mb-4">
              <Users className="w-6 h-6 text-blue-400" />
              <span className="text-blue-400 font-semibold text-lg">About Me</span>
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">
                {t('title')}
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              {t('introduction')}
            </p>
          </div>
        </div>

        {/* ACHIEVEMENT HIGHLIGHT - Hackathon Winner */}
        <div className={`mb-20 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative bg-gradient-to-br from-black/60 via-black/40 to-black/60 backdrop-blur-xl p-8 md:p-10 rounded-3xl border-2 border-amber-500/30 group-hover:border-amber-500/60 hover-lift transition-all duration-500">
              {/* Trophy Badge */}
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <div className="px-6 py-3 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 rounded-2xl shadow-2xl flex items-center gap-3 animate-pulse">
                  <Trophy className="w-6 h-6 text-white" />
                  <span className="text-white font-bold text-lg">{t('achievements.hackathon.badge')}</span>
                  <Trophy className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="mt-6 grid md:grid-cols-[auto_1fr] gap-8 items-start">
                {/* Left: Trophy Icon */}
                <div className="hidden md:flex flex-col items-center gap-4">
                  <div className="p-6 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 rounded-3xl group-hover:scale-110 transition-transform duration-300">
                    <Trophy className="w-16 h-16 text-amber-400" strokeWidth={2} />
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-xl border border-blue-500/30">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    <span className="text-blue-400 text-sm font-bold">{t('achievements.hackathon.impact')}</span>
                  </div>
                </div>

                {/* Right: Content */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
                      {t('achievements.hackathon.name')}
                    </h3>
                    <p className="text-amber-400 font-semibold text-lg mb-1">{t('achievements.hackathon.organizer')}</p>
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPinned className="w-5 h-5" />
                      <span className="font-medium">{t('achievements.hackathon.location')}</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-slate-800/40 to-slate-900/40 p-6 rounded-2xl border border-slate-700/30">
                    <div className="flex items-center gap-3 mb-3">
                      <Code className="w-6 h-6 text-emerald-400" />
                      <h4 className="text-xl font-bold text-white">{t('achievements.hackathon.project')}</h4>
                    </div>
                    <p className="text-slate-300 leading-relaxed text-lg">
                      {t('achievements.hackathon.description')}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-400 rounded-xl text-sm font-bold border border-emerald-500/30 flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      Mobile App
                    </span>
                    <span className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-blue-600/20 text-blue-400 rounded-xl text-sm font-bold border border-blue-500/30">
                      {t('achievements.hackathon.category')}
                    </span>
                    <span className="px-4 py-2 bg-gradient-to-r from-amber-500/20 to-amber-600/20 text-amber-400 rounded-xl text-sm font-bold border border-amber-500/30">
                      2025
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Enhanced Story Section */}
          <div className={`space-y-8 transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <div className="bg-black/40 backdrop-blur-xl p-10 rounded-3xl border border-slate-700/30 hover:border-slate-500/50 hover-lift transition-all duration-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-2xl">
                  <Target className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-3xl font-bold text-white">
                  My Journey
                </h3>
              </div>
              <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                At just <span className="text-blue-400 font-semibold">18 years old</span>, I&apos;ve already spent 
                <span className="text-emerald-400 font-semibold"> 2+ years</span> building digital solutions that make a real impact. 
                What started as curiosity about how websites work has evolved into a passion for creating 
                comprehensive digital experiences.
              </p>
              <p className="text-slate-300 leading-relaxed text-lg">
                From building my first agency platform to developing <span className="text-blue-400 font-semibold">fintech solutions</span> and 
                <span className="text-emerald-400 font-semibold"> mobile apps</span>, I&apos;ve learned that great technology isn&apos;t just about code—it&apos;s about 
                <span className="text-white font-semibold"> solving real problems for real people</span>.
              </p>
            </div>

            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="group bg-black/40 backdrop-blur-xl p-8 rounded-2xl border border-slate-700/30 hover:border-blue-500/50 hover-lift transition-all duration-500">
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-3 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Code className="w-8 h-8 text-blue-400" />
                  </div>
                  <span className="text-3xl font-bold text-white">2+</span>
                </div>
                <p className="text-slate-300 font-medium">Years of Experience</p>
              </div>
              
              <div className="group bg-black/40 backdrop-blur-xl p-8 rounded-2xl border border-slate-700/30 hover:border-emerald-500/50 hover-lift transition-all duration-500">
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-3 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-8 h-8 text-emerald-400" />
                  </div>
                  <span className="text-3xl font-bold text-white">11</span>
                </div>
                <p className="text-slate-300 font-medium">Projects Completed</p>
              </div>
            </div>
          </div>

          {/* Enhanced Details Cards */}
          <div className={`space-y-8 transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            {/* Education Card */}
            <div className="group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-blue-500/50 hover-lift transition-all duration-500">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-8 h-8 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">Education</h4>
                  <p className="text-slate-300 mb-2 text-lg font-medium">High School Student</p>
                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin className="w-5 h-5" />
                    <span className="font-medium">Oakland, California</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-2">Balancing academics with professional development</p>
                </div>
              </div>
            </div>

            {/* Certifications Card */}
            <div className="group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-emerald-500/50 hover-lift transition-all duration-500">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-8 h-8 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors duration-300">Certifications & Learning</h4>
                  <ul className="space-y-3 text-slate-300">
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span>Introduction to Mobile Development</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span>AWS Cloud Fundamentals</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span>Currently learning MongoDB + Node.js</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Current Focus Card */}
            <div className="group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-blue-500/50 hover-lift transition-all duration-500">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="w-8 h-8 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">Currently Learning</h4>
                  <p className="text-slate-300 mb-4 text-lg leading-relaxed">
                    Expanding my backend skills with <span className="text-emerald-400 font-semibold">MongoDB</span> and 
                    <span className="text-blue-400 font-semibold"> Node.js</span> to become a more complete full-stack developer.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-400 rounded-xl text-sm font-bold border border-emerald-500/30 hover:scale-105 transition-transform duration-300">
                      MongoDB
                    </span>
                    <span className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-blue-600/20 text-blue-400 rounded-xl text-sm font-bold border border-blue-500/30 hover:scale-105 transition-transform duration-300">
                      Node.js
                    </span>
                    <span className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 text-emerald-400 rounded-xl text-sm font-bold border border-emerald-500/30 hover:scale-105 transition-transform duration-300">
                      Express.js
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Values Section */}
        <div className="text-center">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white flex items-center justify-center gap-3">
              <Heart className="w-8 h-8 text-red-400" />
              Why I Love What I Do
            </h3>
            <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
              My core values that drive every project and decision
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className={`group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-blue-500/50 hover-lift transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: '200ms' }}>
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-2xl w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb className="w-12 h-12 text-blue-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">Innovation First</h4>
              <p className="text-slate-300 leading-relaxed">
                I love exploring new technologies and finding creative ways to solve complex problems. 
                Every challenge is an opportunity to innovate.
              </p>
            </div>
            
            <div className={`group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-emerald-500/50 hover-lift transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: '400ms' }}>
              <div className="p-4 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-2xl w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-12 h-12 text-emerald-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors duration-300">Problem Solver</h4>
              <p className="text-slate-300 leading-relaxed">
                Every project is a puzzle waiting to be solved with the right combination of technology, 
                creativity, and strategic thinking.
              </p>
            </div>
            
            <div className={`group bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/30 hover:border-blue-500/50 hover-lift transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: '600ms' }}>
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-2xl w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-12 h-12 text-red-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">Impact Driven</h4>
              <p className="text-slate-300 leading-relaxed">
                Building solutions that make a real difference in how businesses operate, grow, 
                and connect with their customers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}