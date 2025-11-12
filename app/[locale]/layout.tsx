import type { Metadata } from "next";
import "./globals.css";
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {notFound} from 'next/navigation';
import Navigation from '@/components/layout/Navigation';
import StructuredData from '@/components/seo/StructuredData';
import ClientStructuredData from '@/components/seo/ClientStructuredData';
import SkipToContent from '@/components/layout/SkipToContent';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

// SEO Metadata por idioma
const seoData = {
  en: {
    title: "Marvin Zavala - Full Stack Developer | React & Next.js Expert",
    description: "18-year-old Full-Stack Developer from Oakland, CA. Specializing in React, Next.js, TypeScript, and modern web technologies. 2+ years building SaaS, fintech, and mobile solutions.",
    keywords: "Marvin Zavala, Full Stack Developer, React Developer, Next.js Expert, TypeScript, Web Development, SaaS Developer, Fintech Developer, Mobile App Developer, Oakland Developer, Young Developer, JavaScript Expert, Frontend Developer, Backend Developer, Portfolio",
    author: "Marvin Zavala",
    siteName: "Marvin Zavala - Full Stack Developer",
    locale: "en_US"
  },
  es: {
    title: "Marvin Zavala - Desarrollador Full Stack | Experto en React y Next.js",
    description: "Desarrollador Full-Stack de 18 años de Oakland, CA. Especializado en React, Next.js, TypeScript y tecnologías web modernas. 2+ años construyendo soluciones SaaS, fintech y móviles.",
    keywords: "Marvin Zavala, Desarrollador Full Stack, Desarrollador React, Experto Next.js, TypeScript, Desarrollo Web, Desarrollador SaaS, Desarrollador Fintech, Desarrollador Apps Móviles, Desarrollador Oakland, Desarrollador Joven, Experto JavaScript, Desarrollador Frontend, Desarrollador Backend, Portfolio",
    author: "Marvin Zavala",
    siteName: "Marvin Zavala - Desarrollador Full Stack",
    locale: "es_ES"
  }
};

export async function generateMetadata({ params }: { params: Promise<{locale: string}> }): Promise<Metadata> {
  const {locale} = await params;
  const seo = seoData[locale as keyof typeof seoData] || seoData.en;
  
  return {
    title: {
      default: seo.title,
      template: `%s | ${seo.author}`
    },
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: seo.author, url: "https://codemarvin.dev" }],
    creator: seo.author,
    publisher: seo.author,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: seo.locale,
      url: `https://codemarvin.dev/${locale}`,
      siteName: seo.siteName,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: 'https://codemarvin.dev/og-image.jpg',
          width: 1200,
          height: 630,
          alt: seo.title,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: ['https://codemarvin.dev/og-image.jpg'],
      creator: '@marvzavala',
    },
    alternates: {
      canonical: `https://codemarvin.dev/${locale}`,
      languages: {
        'en': 'https://codemarvin.dev/en',
        'es': 'https://codemarvin.dev/es',
        'x-default': 'https://codemarvin.dev/en'
      }
    },
    verification: {
      google: 'your-google-verification-code',
      yandex: 'your-yandex-verification-code',
    },
    category: 'technology',
    classification: 'Business',
    referrer: 'origin-when-cross-origin',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL('https://codemarvin.dev'),
    other: {
      'msapplication-TileColor': '#1e293b',
      'theme-color': '#1e293b',
    }
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  
  if (!routing.locales.includes(locale as typeof routing.locales[number])) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#1e293b" />
        <meta name="theme-color" content="#1e293b" />
        <StructuredData locale={locale} />
      </head>
      <body className={`${inter.variable} antialiased font-sans bg-slate-900 text-white`} suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <ClientStructuredData />
          <SkipToContent />
          <div className="min-h-screen bg-slate-900">
            <Navigation />
            <main id="main-content" className="relative z-0">{children}</main>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}