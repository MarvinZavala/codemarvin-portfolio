import { MetadataRoute } from 'next'
import { projects } from '@/data/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://codemarvin.dev'
  const locales = ['en', 'es']
  
  // Static pages
  const staticPages = [
    '',
    '/projects',
  ]

  // Generate URLs for static pages in both languages
  const staticUrls = locales.flatMap(locale => 
    staticPages.map(page => ({
      url: `${baseUrl}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: page === '' ? 1 : 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${page}`,
          es: `${baseUrl}/es${page}`,
        }
      }
    }))
  )

  // Generate URLs for project pages in both languages
  const projectUrls = locales.flatMap(locale =>
    projects.map(project => ({
      url: `${baseUrl}/${locale}/projects/${project.slug}`,
      lastModified: new Date(project.date),
      changeFrequency: 'monthly' as const,
      priority: project.featured ? 0.9 : 0.7,
      alternates: {
        languages: {
          en: `${baseUrl}/en/projects/${project.slug}`,
          es: `${baseUrl}/es/projects/${project.slug}`,
        }
      }
    }))
  )

  // Root redirect
  const rootUrl = {
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 1,
  }

  return [rootUrl, ...staticUrls, ...projectUrls]
}