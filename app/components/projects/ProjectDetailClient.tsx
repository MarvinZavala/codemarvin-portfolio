'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  Star,
  CheckCircle,
  Zap,
  Target,
  Lightbulb,
  ArrowRight,
  Play,
  Code2,
  Sparkles,
  Rocket,
  Trophy
} from 'lucide-react'
import type { Project } from '@/types/project'
import { ImageWithSkeleton } from '@/components/ui/ImageWithSkeleton'

interface ProjectDetailClientProps {
  project: Project
  locale: string
}

function ProjectDetailClient({ project, locale }: ProjectDetailClientProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setIsVisible(true)
    })
    return () => cancelAnimationFrame(timer)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      'Mobile App': '📱',
      'SaaS': '🚀',
      'AI Platform': '🤖',
      'E-commerce': '🛒',
      'Fintech': '💳',
      'Agency Website': '🎨',
      'Marketing Platform': '📊',
      'IoT Platform': '🔗',
      'Service Platform': '🔧'
    }
    return icons[category] || '🌐'
  }

  return (
    <div className="min-h-screen pt-20 relative overflow-hidden bg-slate-900">
      {/* Interactive Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 opacity-5 animate-float">
          <Code2 className="w-12 h-12 text-blue-400" />
        </div>
        <div className="absolute top-1/3 right-1/4 opacity-5 animate-float-delayed">
          <Rocket className="w-10 h-10 text-emerald-400" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 opacity-5 animate-float">
          <Sparkles className="w-14 h-14 text-blue-400" />
        </div>
        
        {/* Mouse Follower Effect */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/3 to-emerald-500/3 rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
        
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-500/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-emerald-500/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Back Navigation */}
        <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <Link
            href={`/${locale}/projects`}
            className="group inline-flex items-center gap-3 text-slate-400 hover:text-white transition-all duration-300 mb-8 hover:-translate-x-2"
          >
            <ArrowLeft className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span className="font-medium">
              {locale === 'es' ? 'Volver a Proyectos' : 'Back to Projects'}
            </span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="mb-16">
          {/* Status & Category Badges */}
          <div className={`flex flex-wrap items-center gap-4 mb-6 transition-all duration-1000 delay-200 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Award Badge - Highest Priority */}
            {project.award && (
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-white rounded-xl border-2 border-amber-400/50 backdrop-blur-sm shadow-2xl animate-pulse">
                <Trophy className="w-5 h-5" strokeWidth={2.5} />
                <span className="font-bold text-sm">
                  {locale === 'es' ? '🏆 Proyecto Premiado' : '🏆 Award Winning'}
                </span>
              </div>
            )}

            {project.featured && !project.award && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30 backdrop-blur-sm">
                <Star className="w-4 h-4 animate-pulse" />
                <span className="font-bold text-sm">
                  {locale === 'es' ? 'Destacado' : 'Featured'}
                </span>
              </div>
            )}

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30 backdrop-blur-sm">
              <span className="text-lg">{getCategoryIcon(project.category)}</span>
              <span className="font-bold text-sm">{project.category}</span>
            </div>

            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border backdrop-blur-sm ${
              project.status === 'completed' 
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
            }`}>
              <CheckCircle className="w-4 h-4" />
              <span className="font-bold text-sm">
                {project.status === 'completed' 
                  ? (locale === 'es' ? 'Completado' : 'Completed')
                  : (locale === 'es' ? 'En Progreso' : 'In Progress')
                }
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/60 text-slate-300 rounded-xl border border-slate-600/30 backdrop-blur-sm">
              <Calendar className="w-4 h-4" />
              <span className="font-medium text-sm">{formatDate(project.date)}</span>
            </div>
          </div>

          {/* Title */}
          <div className={`transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-500 bg-clip-text text-transparent animate-gradient-x">
                {project.title[locale as 'en' | 'es']}
              </span>
            </h1>
          </div>

          {/* Description */}
          <div className={`transition-all duration-1000 delay-400 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <p className="text-xl sm:text-2xl text-slate-300 mb-8 max-w-4xl leading-relaxed">
              {project.longDescription[locale as 'en' | 'es']}
            </p>
          </div>

          {/* Action Buttons */}
          <div className={`flex flex-col sm:flex-row gap-6 mb-12 transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 via-blue-600 to-emerald-500 text-white font-bold rounded-2xl shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-2 hover:scale-105 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-emerald-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center gap-3 text-lg">
                  <Play className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  {locale === 'es' ? 'Ver Demo en Vivo' : 'View Live Demo'}
                  <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                </span>
              </a>
            )}
            
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-slate-800/80 backdrop-blur-xl text-white font-bold rounded-2xl border-2 border-slate-600/50 hover:border-emerald-400/80 hover:bg-slate-700/80 transform hover:-translate-y-2 hover:scale-105 transition-all duration-500 shadow-xl hover:shadow-emerald-500/10"
              >
                <span className="flex items-center gap-3 text-lg">
                  <Github className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  {locale === 'es' ? 'Ver Código' : 'View Code'}
                </span>
              </a>
            )}
          </div>
        </div>

        {/* Project Gallery */}
        {project.images && project.images.length > 0 && (
          <div className={`mb-16 transition-all duration-1000 delay-600 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-600/30">
              <h2 className="text-3xl font-bold text-white mb-8 text-center">
                {locale === 'es' ? 'Galería del Proyecto' : 'Project Gallery'}
              </h2>
              
              {/* Main Image Display */}
              <div className="relative h-96 bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl overflow-hidden mb-6 group">
                {project.images[activeImageIndex] ? (
                  <ImageWithSkeleton
                    src={project.images[activeImageIndex]}
                    alt={`${project.title[locale as 'en' | 'es']} - Image ${activeImageIndex + 1}`}
                    fill
                    priority={activeImageIndex === 0}
                    loading={activeImageIndex === 0 ? undefined : "lazy"}
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
                    project={project}
                  />
                ) : (
                  /* Fallback when no image */
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-2xl">
                        <span className="text-4xl filter drop-shadow-lg">
                          {getCategoryIcon(project.category)}
                        </span>
                      </div>
                      <p className="text-lg text-slate-400 font-medium">
                        {locale === 'es' ? 'Vista previa del proyecto' : 'Project Preview'}
                      </p>
                    </div>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Image Thumbnails */}
              <div className="flex gap-4 justify-center overflow-x-auto pb-2">
                {project.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl border-2 transition-all duration-300 ${
                      activeImageIndex === index
                        ? 'border-blue-400 scale-110 shadow-lg shadow-blue-400/25'
                        : 'border-slate-600 hover:border-slate-400 hover:scale-105'
                    }`}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center">
                      <span className="text-sm">{index + 1}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tech Stack */}
        <div className={`mb-16 transition-all duration-1000 delay-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-600/30">
            <div className="flex items-center gap-3 mb-8">
              <Code2 className="w-8 h-8 text-blue-400" />
              <h2 className="text-3xl font-bold text-white">
                {locale === 'es' ? 'Tecnologías Utilizadas' : 'Technologies Used'}
              </h2>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {project.tech.map((tech, index) => (
                <div
                  key={index}
                  className="group p-4 bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-600/30 hover:border-blue-400/50 hover:bg-slate-700/60 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 rounded-xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Zap className="w-6 h-6 text-blue-400" />
                    </div>
                    <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {tech}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className={`mb-16 transition-all duration-1000 delay-800 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-600/30">
            <div className="flex items-center gap-3 mb-8">
              <Star className="w-8 h-8 text-emerald-400" />
              <h2 className="text-3xl font-bold text-white">
                {locale === 'es' ? 'Características Principales' : 'Key Features'}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-4 p-6 bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-600/20 hover:border-emerald-400/30 hover:bg-slate-700/40 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-white group-hover:text-emerald-400 transition-colors duration-300">
                      {feature[locale as 'en' | 'es']}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Challenges & Solutions */}
        <div className={`mb-16 transition-all duration-1000 delay-900 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Challenge */}
            <div className="bg-gradient-to-br from-red-500/10 via-slate-800/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-red-500/20">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-8 h-8 text-red-400" />
                <h3 className="text-2xl font-bold text-white">
                  {locale === 'es' ? 'Desafío' : 'Challenge'}
                </h3>
              </div>
              <p className="text-lg text-slate-300 leading-relaxed">
                {project.challenges[locale as 'en' | 'es']}
              </p>
            </div>

            {/* Solution */}
            <div className="bg-gradient-to-br from-emerald-500/10 via-slate-800/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-emerald-500/20">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="w-8 h-8 text-emerald-400" />
                <h3 className="text-2xl font-bold text-white">
                  {locale === 'es' ? 'Solución' : 'Solution'}
                </h3>
              </div>
              <p className="text-lg text-slate-300 leading-relaxed">
                {project.solutions[locale as 'en' | 'es']}
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`text-center transition-all duration-1000 delay-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-12 border border-slate-600/30">
            <h3 className="text-3xl font-bold text-white mb-6">
              {locale === 'es' ? '¿Te gustó este proyecto?' : 'Liked this project?'}
            </h3>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              {locale === 'es' 
                ? 'Explora más de mi trabajo o contáctame para discutir tu próximo proyecto'
                : 'Explore more of my work or get in touch to discuss your next project'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href={`/${locale}/projects`}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 via-blue-600 to-emerald-500 hover:from-emerald-500 hover:via-emerald-600 hover:to-blue-500 text-white font-bold rounded-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 shadow-2xl hover:shadow-blue-500/25"
              >
                <Rocket className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                {locale === 'es' ? 'Ver Más Proyectos' : 'View More Projects'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
              
              <Link
                href={`/${locale}/contact`}
                className="group px-8 py-4 bg-slate-800/80 backdrop-blur-xl text-white font-bold rounded-2xl border-2 border-slate-600/50 hover:border-emerald-400/80 hover:bg-slate-700/80 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 shadow-xl hover:shadow-emerald-500/10"
              >
                <span className="flex items-center gap-3 text-lg">
                  <Sparkles className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  {locale === 'es' ? 'Trabajemos Juntos' : "Let's Work Together"}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetailClient