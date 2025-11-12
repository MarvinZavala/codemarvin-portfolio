export const seoConfig = {
  defaultLocale: 'en',
  locales: ['en', 'es'],
  baseUrl: 'https://codemarvin.dev',
  siteName: 'Marvin Zavala - Full Stack Developer',
  author: {
    name: 'Marvin Zavala',
    email: 'hello@marvinzavala.dev',
    twitter: '@marvzavala',
    github: 'https://github.com/marvzavala',
    linkedin: 'https://linkedin.com/in/marvin-zavala'
  },
  social: {
    twitter: 'https://twitter.com/marvzavala',
    github: 'https://github.com/marvzavala',
    linkedin: 'https://linkedin.com/in/marvin-zavala'
  },
  verification: {
    google: 'your-google-verification-code',
    bing: 'your-bing-verification-code',
    yandex: 'your-yandex-verification-code'
  }
}

export const getCanonicalUrl = (locale: string, path: string = '') => {
  return `${seoConfig.baseUrl}/${locale}${path}`
}

export const getAlternateUrls = (path: string = '') => {
  return seoConfig.locales.reduce((acc, locale) => {
    acc[locale] = `${seoConfig.baseUrl}/${locale}${path}`
    return acc
  }, {} as Record<string, string>)
}

export const generateStructuredData = (type: 'person' | 'website' | 'organization', locale: string, data?: Record<string, unknown>) => {
  const baseData = {
    "@context": "https://schema.org",
    "url": seoConfig.baseUrl,
    "author": {
      "@type": "Person",
      "name": seoConfig.author.name,
      "email": seoConfig.author.email
    }
  }

  switch (type) {
    case 'person':
      return {
        ...baseData,
        "@type": "Person",
        "name": seoConfig.author.name,
        "jobTitle": locale === 'es' ? "Desarrollador Full-Stack" : "Full-Stack Developer",
        "description": locale === 'es' 
          ? "Desarrollador Full-Stack de 18 años especializado en React, Next.js y tecnologías web modernas"
          : "18-year-old Full-Stack Developer specializing in React, Next.js, and modern web technologies",
        "sameAs": Object.values(seoConfig.social),
        ...data
      }
    
    case 'website':
      return {
        ...baseData,
        "@type": "WebSite",
        "name": seoConfig.siteName,
        "description": locale === 'es' 
          ? "Portfolio profesional de Marvin Zavala, desarrollador full-stack"
          : "Professional portfolio of Marvin Zavala, full-stack developer",
        "inLanguage": locale,
        ...data
      }
    
    case 'organization':
      return {
        ...baseData,
        "@type": "ProfessionalService",
        "name": "Marvin Zavala Development Services",
        "description": locale === 'es'
          ? "Servicios de desarrollo web y móvil profesional"
          : "Professional web and mobile development services",
        "founder": {
          "@type": "Person",
          "name": seoConfig.author.name
        },
        ...data
      }
    
    default:
      return baseData
  }
}