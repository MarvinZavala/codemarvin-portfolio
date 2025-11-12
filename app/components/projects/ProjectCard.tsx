'use client'

import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import { ExternalLink, Github, Trophy } from 'lucide-react'
import type { Project } from '@/types/project'
import { ImageWithSkeleton } from '@/components/ui/ImageWithSkeleton'
import { memo } from 'react'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  const locale = useLocale() as 'en' | 'es'
  const t = useTranslations('projects')
  
  return (
    <div className="group bg-black/40 backdrop-blur-sm rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden border border-slate-700/30 hover:border-slate-500/50 hover-lift h-full flex flex-col">
      {/* Enhanced Image Section */}
      <div className="relative h-56 bg-gradient-to-br from-slate-800/60 to-slate-900/60 overflow-hidden">
        {/* Award Badge - Highest Priority */}
        {project.award && (
          <div className="absolute top-4 left-4 z-20">
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-white text-xs font-bold rounded-full shadow-2xl animate-pulse">
              <Trophy className="w-4 h-4" strokeWidth={2.5} />
              {t('awardWinning')}
            </div>
          </div>
        )}

        {/* Featured Badge */}
        {project.featured && !project.award && (
          <div className="absolute top-4 left-4 z-10">
            <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-xs font-bold rounded-full shadow-lg">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              Featured
            </div>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className={`px-3 py-1 text-xs font-medium rounded-full ${
            project.status === 'completed'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
          }`}>
            {project.status === 'completed' ? 'Live' : 'In Progress'}
          </div>
        </div>

        {/* Image with Skeleton Loader */}
        {project.image ? (
          <ImageWithSkeleton
            src={project.image}
            alt={project.title[locale]}
            fill
            loading="lazy"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            project={project}
          />
        ) : (
          /* Fallback when no image */
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-4">
              <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-xl">
                <span className="text-3xl filter drop-shadow-lg">
                  {project.category === 'Mobile App' ? '📱' : 
                   project.category === 'SaaS' ? '🚀' : 
                   project.category === 'AI Platform' ? '🤖' : 
                   project.category === 'E-commerce' ? '🛒' : 
                   project.category === 'Fintech' ? '💳' : '🌐'}
                </span>
              </div>
              <p className="text-sm text-slate-400 font-medium">
                {t('imagePreview')}
              </p>
            </div>
          </div>
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Enhanced Content Section */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Category Badge */}
        <div className="mb-4">
          <span className="inline-block px-4 py-2 text-sm font-bold bg-gradient-to-r from-blue-500/20 to-emerald-500/20 text-blue-400 rounded-xl border border-blue-500/30 backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300 leading-tight">
          {project.title[locale]}
        </h3>

        {/* Description */}
        <p className="text-slate-300 text-base mb-6 line-clamp-3 leading-relaxed flex-1">
          {project.description[locale]}
        </p>

        {/* Tech Stack */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1.5 text-xs font-medium bg-slate-800/60 text-slate-300 rounded-lg border border-slate-600/30 hover:bg-slate-700/60 hover:text-white transition-all duration-300"
              >
                {tech}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="px-3 py-1.5 text-xs font-medium bg-slate-800/60 text-slate-400 rounded-lg border border-slate-600/30">
                +{project.tech.length - 3} {t('more')}
              </span>
            )}
          </div>
        </div>

        {/* Enhanced Links */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-emerald-500 text-white rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-lg hover:shadow-blue-500/25"
                aria-label={`View live demo of ${project.title[locale]}`}
              >
                <ExternalLink className="w-4 h-4" />
                {t('liveDemo')}
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold border-2 border-slate-600 hover:border-emerald-400 hover:bg-slate-700/50 text-slate-300 hover:text-white rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                aria-label={`View source code of ${project.title[locale]}`}
              >
                <Github className="w-4 h-4" />
                {t('code')}
              </a>
            )}
          </div>
          
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="group inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-bold transition-all duration-300 hover:scale-105"
          >
            {t('readMore')}
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

// Memoize ProjectCard to prevent unnecessary re-renders
export default memo(ProjectCard)