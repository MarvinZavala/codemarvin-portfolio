import { projects } from '@/data/projects'
import ProjectsClient from '@/components/projects/ProjectsClient'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{locale: string}> }): Promise<Metadata> {
  const {locale} = await params;
  
  const seoData = {
    en: {
      title: "Projects | Marvin Zavala - Full Stack Developer Portfolio",
      description: "Explore 11+ professional projects by Marvin Zavala including SaaS platforms, fintech solutions, mobile apps, and web applications built with React, Next.js, and modern technologies.",
      keywords: "Marvin Zavala projects, React projects, Next.js portfolio, SaaS development, fintech apps, mobile development, web applications, TypeScript projects, Firebase projects"
    },
    es: {
      title: "Proyectos | Marvin Zavala - Portfolio Desarrollador Full Stack",
      description: "Explora 11+ proyectos profesionales de Marvin Zavala incluyendo plataformas SaaS, soluciones fintech, apps móviles y aplicaciones web construidas con React, Next.js y tecnologías modernas.",
      keywords: "proyectos Marvin Zavala, proyectos React, portfolio Next.js, desarrollo SaaS, apps fintech, desarrollo móvil, aplicaciones web, proyectos TypeScript, proyectos Firebase"
    }
  };

  const seo = seoData[locale as keyof typeof seoData] || seoData.en;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://codemarvin.dev/${locale}/projects`,
      siteName: 'Marvin Zavala Portfolio',
      images: [
        {
          url: 'https://codemarvin.dev/og-projects.jpg',
          width: 1200,
          height: 630,
          alt: seo.title,
        }
      ],
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: ['https://codemarvin.dev/og-projects.jpg'],
    },
    alternates: {
      canonical: `https://codemarvin.dev/${locale}/projects`,
      languages: {
        'en': 'https://codemarvin.dev/en/projects',
        'es': 'https://codemarvin.dev/es/projects',
      }
    }
  };
}

export default async function ProjectsPage({ params }: { params: Promise<{locale: string}> }) {
  const { locale } = await params
  
  // Projects structured data
  const projectsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": locale === 'es' ? "Proyectos de Marvin Zavala" : "Marvin Zavala's Projects",
    "description": locale === 'es' 
      ? "Colección de proyectos profesionales de desarrollo web y móvil"
      : "Collection of professional web and mobile development projects",
    "url": `https://codemarvin.dev/${locale}/projects`,
    "author": {
      "@type": "Person",
      "name": "Marvin Zavala"
    },
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": projects.length,
      "itemListElement": projects.map((project, index) => ({
        "@type": "CreativeWork",
        "position": index + 1,
        "name": project.title[locale as 'en' | 'es'],
        "description": project.description[locale as 'en' | 'es'],
        "url": `https://codemarvin.dev/${locale}/projects/${project.slug}`,
        "image": project.image,
        "author": {
          "@type": "Person",
          "name": "Marvin Zavala"
        },
        "dateCreated": project.date,
        "genre": project.category,
        "programmingLanguage": project.tech
      }))
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsSchema)
        }}
      />
      
      <ProjectsClient />
    </>
  )
}