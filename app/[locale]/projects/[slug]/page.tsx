import { notFound } from 'next/navigation'
import { getProjectBySlug } from '@/data/projects'
import type { Metadata } from 'next'
import ProjectDetailClient from '@/components/projects/ProjectDetailClient'

interface ProjectPageProps {
  params: Promise<{
    locale: string
    slug: string
  }>
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.'
    }
  }

  const title = project.title[locale as 'en' | 'es']
  const description = project.description[locale as 'en' | 'es']
  const longDescription = project.longDescription[locale as 'en' | 'es']

  return {
    title: `${title} | Marvin Zavala`,
    description: longDescription || description,
    keywords: `${title}, ${project.tech.join(', ')}, Marvin Zavala, ${project.category}`,
    openGraph: {
      title: `${title} | Marvin Zavala Portfolio`,
      description: longDescription || description,
      url: `https://codemarvin.dev/${locale}/projects/${slug}`,
      siteName: 'Marvin Zavala Portfolio',
      images: [
        {
          url: project.image || 'https://codemarvin.dev/og-image.jpg',
          width: 1200,
          height: 630,
          alt: title,
        }
      ],
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Marvin Zavala`,
      description: description,
      images: [project.image || 'https://codemarvin.dev/og-image.jpg'],
    },
    alternates: {
      canonical: `https://codemarvin.dev/${locale}/projects/${slug}`,
      languages: {
        'en': `https://codemarvin.dev/en/projects/${slug}`,
        'es': `https://codemarvin.dev/es/projects/${slug}`,
      }
    },
    other: {
      'article:author': 'Marvin Zavala',
      'article:published_time': project.date,
      'article:section': project.category,
      'article:tag': project.tech.join(','),
    }
  }
}

export async function generateStaticParams() {
  const { projects } = await import('@/data/projects')
  const locales = ['en', 'es']

  const params = []
  for (const locale of locales) {
    for (const project of projects) {
      params.push({
        locale,
        slug: project.slug
      })
    }
  }

  return params
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  // Project structured data
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.title[locale as 'en' | 'es'],
    "description": project.longDescription[locale as 'en' | 'es'],
    "url": `https://codemarvin.dev/${locale}/projects/${slug}`,
    "image": project.image,
    "author": {
      "@type": "Person",
      "name": "Marvin Zavala",
      "url": "https://codemarvin.dev"
    },
    "dateCreated": project.date,
    "genre": project.category,
    "keywords": project.tech.join(', '),
    "programmingLanguage": project.tech,
    "applicationCategory": project.category,
    "operatingSystem": "Web Browser",
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "price": "0",
      "priceCurrency": "USD"
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema)
        }}
      />
      <ProjectDetailClient project={project} locale={locale} />
    </>
  )
}