'use client'

import { useTranslations, useLocale } from 'next-intl'
import { useState, useMemo, useCallback } from 'react'
import { projects, getAllCategories, getAllTechnologies } from '@/data/projects'
import ProjectCard from '@/components/projects/ProjectCard'
import { Filter, Grid, List } from 'lucide-react'

export default function ProjectsClient() {
  const t = useTranslations('projects')
  const locale = useLocale()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedTech, setSelectedTech] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Memoize categories and technologies to prevent recalculation
  const categories = useMemo(() => getAllCategories(), [])
  const technologies = useMemo(() => getAllTechnologies(), [])

  // Memoize filtered projects to prevent recalculation on every render
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const categoryMatch = selectedCategory === 'all' || project.category === selectedCategory
      const techMatch = selectedTech === 'all' || project.tech.some(tech => 
        tech.toLowerCase().includes(selectedTech.toLowerCase())
      )
      return categoryMatch && techMatch
    })
  }, [selectedCategory, selectedTech])

  // Memoize handlers
  const handleCategoryChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value)
  }, [])

  const handleTechChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTech(e.target.value)
  }, [])

  const handleClearFilters = useCallback(() => {
    setSelectedCategory('all')
    setSelectedTech('all')
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* CONSISTENT BACKGROUND - Same as Hero */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-black">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-10"></div>
      </div>

      {/* MINIMAL ORBS - Only 2 colors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-blue-400 mb-6">
            {t('all')}
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            {t('description')}
          </p>
          
          {/* Project Count */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 text-blue-400 rounded-full">
            <span className="font-medium">{filteredProjects.length}</span>
            <span>{t('projects')}</span>
          </div>
        </div>

        {/* Filters and View Toggle */}
        <div className="mb-12 bg-black/40 backdrop-blur-sm rounded-lg p-6 shadow-sm border border-slate-700/30">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-slate-400" />
                <select
                  value={selectedCategory}
                  onChange={handleCategoryChange}
                  className="px-4 py-2 border border-slate-600 rounded-lg bg-slate-800/90 backdrop-blur-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">{t('allCategories')}</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Technology Filter */}
              <div className="flex items-center gap-2">
                <select
                  value={selectedTech}
                  onChange={handleTechChange}
                  className="px-4 py-2 border border-slate-600 rounded-lg bg-slate-800/90 backdrop-blur-sm text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="all">{t('allTechnologies')}</option>
                  {technologies.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-slate-800/60 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-blue-500 text-white shadow-sm'
                    : 'text-slate-400 hover:text-blue-400'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-slate-400 hover:text-emerald-400'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1 lg:grid-cols-2 gap-6'
          }`}>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {t('noProjectsFound')}
            </h3>
            <p className="text-slate-300 mb-6">
              {t('tryDifferentFilters')}
            </p>
            <button
              onClick={handleClearFilters}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-lg transition-all transform hover:-translate-y-1"
            >
              {t('clearFilters')}
            </button>
          </div>
        )}

        {/* Back to Home */}
        <div className="mt-16 text-center">
          <a
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            ← {t('backToHome')}
          </a>
        </div>
      </div>
    </div>
  )
}