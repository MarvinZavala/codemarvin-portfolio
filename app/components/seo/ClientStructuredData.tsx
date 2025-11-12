'use client'

import { useLocale } from 'next-intl'

export default function ClientStructuredData() {
  const locale = useLocale()

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Marvin Zavala",
    "alternateName": "Marvin Z",
    "description": locale === 'es' 
      ? "Desarrollador Full-Stack de 18 años especializado en React, Next.js y tecnologías web modernas"
      : "18-year-old Full-Stack Developer specializing in React, Next.js, and modern web technologies",
    "url": "https://codemarvin.dev",
    "image": "https://codemarvin.dev/marvin-zavala.jpg",
    "sameAs": [
      "https://github.com/marvzavala",
      "https://linkedin.com/in/marvin-zavala",
      "https://twitter.com/marvzavala"
    ],
    "jobTitle": locale === 'es' ? "Desarrollador Full-Stack" : "Full-Stack Developer",
    "worksFor": {
      "@type": "Organization",
      "name": "Freelance"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Oakland",
      "addressRegion": "California",
      "addressCountry": "US"
    },
    "email": "hello@marvinzavala.dev",
    "birthDate": "2006",
    "gender": "Male",
    "nationality": "American",
    "knowsAbout": [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Firebase",
      "Tailwind CSS",
      "React Native",
      "Web Development",
      "Mobile Development",
      "SaaS Development",
      "Fintech Solutions"
    ],
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Oakland High School"
    }
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": locale === 'es' ? "Marvin Zavala - Desarrollador Full Stack" : "Marvin Zavala - Full Stack Developer",
    "description": locale === 'es' 
      ? "Portfolio profesional de Marvin Zavala, desarrollador full-stack especializado en React y Next.js"
      : "Professional portfolio of Marvin Zavala, full-stack developer specializing in React and Next.js",
    "url": "https://codemarvin.dev",
    "author": {
      "@type": "Person",
      "name": "Marvin Zavala"
    },
    "inLanguage": [locale],
    "copyrightYear": new Date().getFullYear(),
    "copyrightHolder": {
      "@type": "Person",
      "name": "Marvin Zavala"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://codemarvin.dev/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Marvin Zavala Development Services",
    "description": locale === 'es'
      ? "Servicios de desarrollo web y móvil profesional"
      : "Professional web and mobile development services",
    "url": "https://codemarvin.dev",
    "logo": "https://codemarvin.dev/logo.png",
    "image": "https://codemarvin.dev/og-image.jpg",
    "founder": {
      "@type": "Person",
      "name": "Marvin Zavala"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Oakland",
      "addressRegion": "California",
      "addressCountry": "US"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-XXX-XXX-XXXX",
      "contactType": "customer service",
      "email": "hello@marvinzavala.dev",
      "availableLanguage": ["English", "Spanish"]
    },
    "sameAs": [
      "https://github.com/marvzavala",
      "https://linkedin.com/in/marvin-zavala"
    ],
    "serviceType": [
      "Web Development",
      "Mobile App Development",
      "SaaS Development",
      "Frontend Development",
      "Backend Development",
      "Full Stack Development"
    ],
    "areaServed": {
      "@type": "Place",
      "name": "Worldwide"
    }
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": locale === 'es' ? "Inicio" : "Home",
        "item": `https://codemarvin.dev/${locale}`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": locale === 'es' ? "Proyectos" : "Projects",
        "item": `https://codemarvin.dev/${locale}/projects`
      }
    ]
  }

  const schemas = [personSchema, websiteSchema, organizationSchema, breadcrumbSchema]

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema)
          }}
        />
      ))}
    </>
  )
}