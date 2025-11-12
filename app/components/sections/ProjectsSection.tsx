'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight, Star, ExternalLink, Github } from 'lucide-react'
import { projects, getFeaturedProjects } from '@/data/projects'
import ProjectCard from '@/components/projects/ProjectCard'
import { useState, useEffect, useMemo } from 'react'

export default function ProjectsSection() {
  const t = useTranslations('projects')
  const locale = useLocale()
  const [isVisible, setIsVisible] = useState(false)
  
  // Memoize project filtering to prevent recalculation
  const homeProjects = useMemo(() => {
    const featuredProjects = getFeaturedProjects()
    const otherProjects = projects.filter(p => !p.featured).slice(0, 6 - featuredProjects.length)
    return [...featuredProjects, ...otherProjects].slice(0, 6)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById('projects')
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 mb-4">
              <Star className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold text-lg">Featured Work</span>
              <Star className="w-6 h-6 text-emerald-400" />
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

        {/* Enhanced Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {homeProjects.map((project, index) => (
            <div
              key={project.slug}
              className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <div className="text-center">
          <div className={`transition-all duration-1000 delay-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-600/30 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">
                Want to see more of my work?
              </h3>
              <p className="text-slate-300 mb-6">
                Explore my complete portfolio with detailed case studies and live demos
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`/${locale}/projects`}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 via-blue-600 to-emerald-500 hover:from-emerald-500 hover:via-emerald-600 hover:to-blue-500 text-white font-bold rounded-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 shadow-2xl hover:shadow-blue-500/25"
                >
                  <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  {t('viewAllProjects')}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
                
                <a
                  href="https://github.com/marvzavala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-slate-800/80 backdrop-blur-xl text-white font-bold rounded-2xl border-2 border-slate-600/50 hover:border-emerald-400/80 hover:bg-slate-700/80 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 shadow-xl hover:shadow-emerald-500/10"
                >
                  <Github className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}