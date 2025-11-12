'use client'

import { useTranslations } from 'next-intl'
import { useState, useEffect } from 'react'
import React from 'react'
import {
  Code2,
  Smartphone,
  Server,
  Brain,
  Star,
  Code,
  Rocket,
  Database,
  FileCode2,
  Hexagon,
  Flame,
  Plug,
  Apple,
  Bot,
  Sparkles,
  MessageSquare,
  Triangle
} from 'lucide-react'

// Enhanced StatsCard component with animations
const StatsCard = React.memo(function StatsCard({ icon: IconComponent, number, label, color, delay }: {
  icon: React.ComponentType<{ className?: string }>
  number: string
  label: string
  color: string
  delay: number
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay * 100)
    return () => clearTimeout(timer)
  }, [delay])

  useEffect(() => {
    if (isVisible) {
      const target = parseInt(number.replace(/\D/g, ''))
      const duration = 2000
      const steps = 60
      const increment = target / steps
      let current = 0

      const counter = setInterval(() => {
        current += increment
        if (current >= target) {
          setCount(target)
          clearInterval(counter)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(counter)
    }
  }, [isVisible, number])

  return (
    <div className={`group text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
      <div className="relative p-6 rounded-2xl bg-black/40 backdrop-blur-sm border border-slate-700/30 group-hover:border-slate-500/50 hover-lift group-hover:bg-black/60 transition-all duration-500">
        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${color} mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
          <IconComponent className="w-6 h-6 text-white" />
        </div>

        <div className="text-3xl font-bold text-white mb-2">
          {number.includes('%') ? `${count}%` : `${count}+`}
        </div>

        <div className="text-sm text-slate-400 font-medium">
          {label}
        </div>

        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}></div>
      </div>
    </div>
  )
})

// PROFESSIONAL SKILL CATEGORIES - Icon-based design
const skillCategories = [
  {
    id: 'frontend',
    icon: Code2,
    gradient: 'from-blue-500 via-blue-600 to-blue-700', // Professional Blue
    skills: [
      { name: 'React', icon: Code2 },
      { name: 'Next.js', icon: Triangle },
      { name: 'TypeScript', icon: FileCode2 },
      { name: 'Tailwind', icon: Code2 }
    ]
  },
  {
    id: 'backend',
    icon: Server,
    gradient: 'from-emerald-500 via-emerald-600 to-emerald-700', // Success Green
    skills: [
      { name: 'Node.js', icon: Hexagon },
      { name: 'Firebase', icon: Flame },
      { name: 'Supabase', icon: Database },
      { name: 'APIs', icon: Plug }
    ]
  },
  {
    id: 'mobile',
    icon: Smartphone,
    gradient: 'from-blue-500 via-blue-600 to-blue-700', // Professional Blue
    skills: [
      { name: 'React Native', icon: Smartphone },
      { name: 'Expo', icon: Rocket },
      { name: 'iOS', icon: Apple },
      { name: 'Android', icon: Bot }
    ]
  },
  {
    id: 'ai',
    icon: Brain,
    gradient: 'from-emerald-500 via-emerald-600 to-emerald-700', // Success Green
    skills: [
      { name: 'OpenAI', icon: Bot },
      { name: 'Claude', icon: Brain },
      { name: 'Replicate', icon: Sparkles },
      { name: 'Prompting', icon: MessageSquare }
    ]
  }
]

export default function SkillsSection() {
  const t = useTranslations('skills')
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

    const section = document.getElementById('skills')
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">
                {t('title')}
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Enhanced Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <div
                key={category.id}
                className={`group transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="relative p-6 md:p-8 rounded-3xl bg-black/40 backdrop-blur-sm border border-slate-700/30 group-hover:border-slate-500/50 hover-lift group-hover:bg-black/60 transition-all duration-500 h-full">
                  {/* Category Icon & Title */}
                  <div className="text-center mb-6">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${category.gradient} mb-4 group-hover:scale-110 transition-transform duration-300 shadow-2xl`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                      {t(`categories.${category.id}`)}
                    </h3>
                  </div>

                  {/* Skills Grid with Enhanced Design */}
                  <div className="grid grid-cols-2 gap-3">
                    {category.skills.map((skill, skillIndex) => {
                      const SkillIcon = skill.icon
                      return (
                        <div
                          key={skill.name}
                          className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-800/40 group-hover:bg-slate-700/60 border border-slate-700/30 group-hover:border-slate-600/50 transition-all duration-300 hover:scale-105"
                          style={{ transitionDelay: `${skillIndex * 100}ms` }}
                        >
                          <div className="p-2 rounded-lg bg-gradient-to-br from-slate-700/50 to-slate-800/50 group-hover:from-slate-600/60 group-hover:to-slate-700/60 transition-all duration-300">
                            <SkillIcon className="w-5 h-5 text-slate-200 group-hover:text-white transition-colors duration-300" strokeWidth={2} />
                          </div>
                          <span className="text-sm text-slate-300 text-center font-medium group-hover:text-white transition-colors duration-300">{skill.name}</span>
                        </div>
                      )
                    })}
                  </div>

                  {/* Enhanced glow effect */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none blur-xl`}></div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Enhanced Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatsCard
            icon={Rocket}
            number="11"
            label={t('stats.projects')}
            color="from-blue-500 to-blue-600"
            delay={0}
          />
          <StatsCard
            icon={Code}
            number="25"
            label={t('stats.technologies')}
            color="from-emerald-500 to-emerald-600"
            delay={1}
          />
          <StatsCard
            icon={Smartphone}
            number="4"
            label={t('stats.mobileApps')}
            color="from-blue-500 to-blue-600"
            delay={2}
          />
          <StatsCard
            icon={Star}
            number="100"
            label={t('stats.satisfaction')}
            color="from-emerald-500 to-emerald-600"
            delay={3}
          />
        </div>
      </div>
    </section>
  )
}