'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { Project } from '@/types/project'

interface ProjectImageSkeletonProps {
  project: Project
  className?: string
}

export function ProjectImageSkeleton({ project, className = '' }: ProjectImageSkeletonProps) {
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
    <div className={`relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 overflow-hidden ${className}`}>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center p-4">
          <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-xl animate-pulse">
            <span className="text-3xl filter drop-shadow-lg">
              {getCategoryIcon(project.category)}
            </span>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-24 bg-slate-700/50 rounded mx-auto animate-pulse"></div>
            <div className="h-2 w-16 bg-slate-700/30 rounded mx-auto animate-pulse"></div>
          </div>
        </div>
      </div>
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </div>
  )
}

interface ImageWithSkeletonProps {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  priority?: boolean
  loading?: 'lazy' | 'eager'
  className?: string
  sizes?: string
  project?: Project
}

export function ImageWithSkeleton({
  src,
  alt,
  fill = false,
  width,
  height,
  priority = false,
  loading,
  className = '',
  sizes,
  project
}: ImageWithSkeletonProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const handleLoad = () => {
    setIsLoading(false)
  }

  const handleError = () => {
    setIsLoading(false)
    setHasError(true)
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
    <div className={fill ? 'absolute inset-0' : 'relative'}>
      {/* Skeleton Loader */}
      {isLoading && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/60 to-slate-900/60 overflow-hidden z-10">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-4">
              {project ? (
                <>
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-xl animate-pulse">
                    <span className="text-3xl filter drop-shadow-lg">
                      {getCategoryIcon(project.category)}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 w-24 bg-slate-700/50 rounded mx-auto animate-pulse"></div>
                    <div className="h-2 w-16 bg-slate-700/30 rounded mx-auto animate-pulse"></div>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl mx-auto animate-pulse"></div>
                  <div className="h-3 w-20 bg-slate-700/50 rounded mx-auto animate-pulse"></div>
                </div>
              )}
            </div>
          </div>
          
          {/* Shimmer effect */}
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>
      )}

      {/* Actual Image */}
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill={fill}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          priority={priority}
          loading={loading}
          className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500 relative z-0`}
          sizes={sizes}
          onLoad={handleLoad}
          onError={handleError}
        />
      ) : (
        // Fallback cuando hay error
        <div className={`${fill ? 'absolute inset-0' : ''} flex items-center justify-center bg-gradient-to-br from-slate-800/60 to-slate-900/60`}>
          <div className="text-center p-4">
            {project ? (
              <>
                <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-xl">
                  <span className="text-3xl filter drop-shadow-lg">
                    {getCategoryIcon(project.category)}
                  </span>
                </div>
                <p className="text-sm text-slate-400 font-medium">
                  Failed to load image
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-400 font-medium">
                Failed to load image
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

