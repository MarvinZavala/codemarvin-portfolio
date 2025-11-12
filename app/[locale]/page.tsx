import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'

// Lazy load heavy sections that are below the fold
const AboutSectionLazy = dynamic(() => import('@/components/sections/AboutSection'), {
  loading: () => <div className="min-h-screen" />,
  ssr: true,
})

const SkillsSectionLazy = dynamic(() => import('@/components/sections/SkillsSection'), {
  loading: () => <div className="min-h-screen" />,
  ssr: true,
})

const ContactSectionLazy = dynamic(() => import('@/components/sections/ContactSection'), {
  loading: () => <div className="min-h-screen" />,
  ssr: true,
})

export async function generateMetadata({ params }: { params: Promise<{locale: string}> }): Promise<Metadata> {
  const { locale } = await params
  
  const seoData = {
    en: {
      title: "Marvin Zavala - Full Stack Developer | React & Next.js Expert",
      description: "18-year-old Full-Stack Developer from Oakland, CA. Specializing in React, Next.js, TypeScript, and modern web technologies. 2+ years building SaaS, fintech, and mobile solutions.",
      keywords: "Marvin Zavala, Full Stack Developer, React Developer, Next.js Expert, TypeScript, Web Development, SaaS Developer, Fintech Developer, Mobile App Developer, Oakland Developer, Young Developer, JavaScript Expert, Frontend Developer, Backend Developer, Portfolio"
    },
    es: {
      title: "Marvin Zavala - Desarrollador Full Stack | Experto en React y Next.js",
      description: "Desarrollador Full-Stack de 18 años de Oakland, CA. Especializado en React, Next.js, TypeScript y tecnologías web modernas. 2+ años construyendo soluciones SaaS, fintech y móviles.",
      keywords: "Marvin Zavala, Desarrollador Full Stack, Desarrollador React, Experto Next.js, TypeScript, Desarrollo Web, Desarrollador SaaS, Desarrollador Fintech, Desarrollador Apps Móviles, Desarrollador Oakland, Desarrollador Joven, Experto JavaScript, Desarrollador Frontend, Desarrollador Backend, Portfolio"
    }
  }

  const seo = seoData[locale as keyof typeof seoData] || seoData.en

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://codemarvin.dev/${locale}`,
      siteName: 'Marvin Zavala Portfolio',
      images: [
        {
          url: 'https://codemarvin.dev/og-image.jpg',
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
      images: ['https://codemarvin.dev/og-image.jpg'],
    },
    alternates: {
      canonical: `https://codemarvin.dev/${locale}`,
      languages: {
        'en': 'https://codemarvin.dev/en',
        'es': 'https://codemarvin.dev/es',
      }
    }
  }
}

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      {/* GLOBAL BACKGROUND - Consistent across all sections */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-black">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-10"></div>
      </div>

      {/* GLOBAL ORBS - Only 2 colors */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      {/* ALL SECTIONS with relative positioning */}
      <div className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <ServicesSection />
        <SkillsSectionLazy />
        <AboutSectionLazy />
        <ContactSectionLazy />
      </div>
    </div>
  );
}