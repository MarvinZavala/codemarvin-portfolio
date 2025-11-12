'use client'

import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { 
  Rocket, 
  Smartphone, 
  Brain, 
  CreditCard, 
  Zap,
  ArrowRight,
  CheckCircle,
  Star,
  Clock,
  Users,
  Code2,
  Shield
} from 'lucide-react'

interface Service {
  id: string
  icon: React.ReactNode
  title: {
    en: string
    es: string
  }
  description: {
    en: string
    es: string
  }
  features: {
    en: string[]
    es: string[]
  }
  technologies: string[]
  examples: string[]
  popular?: boolean
}

const services: Service[] = [
  {
    id: 'saas-development',
    icon: <Rocket className="w-8 h-8" />,
    title: {
      en: 'SaaS Development',
      es: 'Desarrollo SaaS'
    },
    description: {
      en: 'Complete SaaS platforms from concept to launch. Full-stack solutions with user management, payments, and scalable architecture.',
      es: 'Plataformas SaaS completas desde el concepto hasta el lanzamiento. Soluciones full-stack con gestión de usuarios, pagos y arquitectura escalable.'
    },
    features: {
      en: [
        'User authentication & management',
        'Payment integration (Stripe)',
        'Admin dashboards',
        'API development',
        'Database design',
        'Deployment & hosting'
      ],
      es: [
        'Autenticación y gestión de usuarios',
        'Integración de pagos (Stripe)',
        'Dashboards administrativos',
        'Desarrollo de APIs',
        'Diseño de base de datos',
        'Despliegue y hosting'
      ]
    },
    technologies: ['Next.js', 'TypeScript', 'Firebase', 'Stripe', 'Tailwind CSS'],
    examples: ['Negozapp', 'Strategika Agency'],
    popular: true
  },
  {
    id: 'mobile-development',
    icon: <Smartphone className="w-8 h-8" />,
    title: {
      en: 'Mobile App Development',
      es: 'Desarrollo de Apps Móviles'
    },
    description: {
      en: 'Cross-platform mobile applications using React Native. Native performance with shared codebase for iOS and Android.',
      es: 'Aplicaciones móviles multiplataforma usando React Native. Rendimiento nativo con código compartido para iOS y Android.'
    },
    features: {
      en: [
        'Cross-platform development',
        'Native performance',
        'Push notifications',
        'Offline functionality',
        'App store deployment',
        'Backend integration'
      ],
      es: [
        'Desarrollo multiplataforma',
        'Rendimiento nativo',
        'Notificaciones push',
        'Funcionalidad offline',
        'Despliegue en app stores',
        'Integración con backend'
      ]
    },
    technologies: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Apple/Google APIs'],
    examples: ['Localfy', 'Oasis Oakland']
  },
  {
    id: 'ai-integration',
    icon: <Brain className="w-8 h-8" />,
    title: {
      en: 'AI Integration',
      es: 'Integración de IA'
    },
    description: {
      en: 'Integrate AI capabilities into your applications. From image processing to chatbots and automation workflows.',
      es: 'Integra capacidades de IA en tus aplicaciones. Desde procesamiento de imágenes hasta chatbots y flujos de automatización.'
    },
    features: {
      en: [
        'OpenAI API integration',
        'Image processing & transformation',
        'Chatbot development',
        'Automation workflows',
        'Custom AI models',
        'Real-time processing'
      ],
      es: [
        'Integración con OpenAI API',
        'Procesamiento y transformación de imágenes',
        'Desarrollo de chatbots',
        'Flujos de automatización',
        'Modelos de IA personalizados',
        'Procesamiento en tiempo real'
      ]
    },
    technologies: ['OpenAI API', 'Replicate', 'Python', 'Next.js', 'Webhooks'],
    examples: ['Onlypic', 'Negozapp AI Assistant']
  },
  {
    id: 'ecommerce-solutions',
    icon: <CreditCard className="w-8 h-8" />,
    title: {
      en: 'E-commerce Solutions',
      es: 'Soluciones E-commerce'
    },
    description: {
      en: 'Complete online stores and marketplace platforms. From product catalogs to payment processing and order management.',
      es: 'Tiendas online completas y plataformas de marketplace. Desde catálogos de productos hasta procesamiento de pagos y gestión de pedidos.'
    },
    features: {
      en: [
        'Product catalog management',
        'Shopping cart & checkout',
        'Payment integration',
        'Order management system',
        'Inventory tracking',
        'Admin dashboard'
      ],
      es: [
        'Gestión de catálogo de productos',
        'Carrito de compras y checkout',
        'Integración de pagos',
        'Sistema de gestión de pedidos',
        'Seguimiento de inventario',
        'Dashboard administrativo'
      ]
    },
    technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS', 'Vercel', 'CMS'],
    examples: ['U-Market', 'Negozapp Catalog']
  },
  {
    id: 'web-development',
    icon: <Code2 className="w-8 h-8" />,
    title: {
      en: 'Web Development',
      es: 'Desarrollo Web'
    },
    description: {
      en: 'Modern, responsive websites and web applications. From landing pages to complex web platforms with optimal performance.',
      es: 'Sitios web y aplicaciones web modernas y responsivas. Desde landing pages hasta plataformas web complejas con rendimiento óptimo.'
    },
    features: {
      en: [
        'Responsive design',
        'SEO optimization',
        'Performance optimization',
        'CMS integration',
        'E-commerce functionality',
        'Analytics setup'
      ],
      es: [
        'Diseño responsivo',
        'Optimización SEO',
        'Optimización de rendimiento',
        'Integración CMS',
        'Funcionalidad e-commerce',
        'Configuración de analíticas'
      ]
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel', 'CMS'],
    examples: ['U-Market', 'TerraSensV', 'Handyman Project']
  },
  {
    id: 'consultation',
    icon: <Users className="w-8 h-8" />,
    title: {
      en: 'Technical Consultation',
      es: 'Consultoría Técnica'
    },
    description: {
      en: 'Strategic technical guidance for your projects. Architecture planning, technology selection, and development roadmaps.',
      es: 'Orientación técnica estratégica para tus proyectos. Planificación de arquitectura, selección de tecnología y hojas de ruta de desarrollo.'
    },
    features: {
      en: [
        'Architecture review',
        'Technology selection',
        'Performance audit',
        'Code review',
        'Development roadmap',
        'Team mentoring'
      ],
      es: [
        'Revisión de arquitectura',
        'Selección de tecnología',
        'Auditoría de rendimiento',
        'Revisión de código',
        'Hoja de ruta de desarrollo',
        'Mentoría de equipo'
      ]
    },
    technologies: ['Various', 'Best Practices', 'Architecture Patterns', 'Performance Tools'],
    examples: ['Multiple client projects']
  }
]

export default function ServicesSection() {
  const t = useTranslations('services')
  const locale = useLocale() as 'en' | 'es'
  const [isVisible, setIsVisible] = useState(false)
  const [activeService, setActiveService] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById('services')
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="relative py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-emerald-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-r from-blue-500/3 to-emerald-500/3 rounded-full blur-2xl animate-float"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-purple-400" />
              <span className="text-purple-400 font-semibold text-lg">Services</span>
              <Zap className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">
                {t('title')}
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group relative bg-black/40 backdrop-blur-xl rounded-3xl border border-slate-700/30 hover:border-purple-500/50 transition-all duration-500 overflow-hidden cursor-pointer ${
                service.popular ? 'ring-2 ring-purple-500/20' : ''
              } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white text-xs font-bold rounded-full shadow-lg">
                    <Star className="w-3 h-3 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Service Header */}
                <div className="flex items-start gap-6 mb-6">
                  <div className={`p-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl transition-all duration-300 ${
                    activeService === service.id ? 'scale-110 rotate-3' : ''
                  }`}>
                    <div className="text-purple-400">
                      {service.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                      {service.title[locale]}
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      {service.description[locale]}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-emerald-400">
                      <CheckCircle className="w-4 h-4" />
                      <span>{locale === 'es' ? 'Disponible para nuevos proyectos' : 'Available for new projects'}</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    {t('features.whatsIncluded')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features[locale].map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center gap-3 text-slate-300"
                      >
                        <div className="w-2 h-2 bg-emerald-400 rounded-full flex-shrink-0"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wide">
                    {t('features.technologiesUsed')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-slate-800/60 text-slate-300 rounded-lg text-xs font-medium border border-slate-600/30 hover:bg-slate-700/60 hover:text-white transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Examples */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wide">
                    {t('features.recentExamples')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.examples.map((example, exampleIndex) => (
                      <span
                        key={exampleIndex}
                        className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-medium border border-purple-500/30"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex justify-center mt-4">
                  <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 text-white font-bold rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-lg hover:shadow-purple-500/25"
                  >
                    {t('cta.getQuote')}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center transition-all duration-1000 delay-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-12 border border-slate-600/30">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-emerald-400" />
              <h3 className="text-3xl font-bold text-white">
                {t('finalCta.title')}
              </h3>
            </div>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              {t('finalCta.description')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 via-purple-600 to-blue-500 hover:from-blue-500 hover:via-blue-600 hover:to-purple-500 text-white font-bold rounded-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 shadow-2xl hover:shadow-purple-500/25"
              >
                <Users className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                {t('cta.consultation')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              
              <a
                href="mailto:hello@marvinzavala.dev?subject=Project Inquiry"
                className="group px-8 py-4 bg-slate-800/80 backdrop-blur-xl text-white font-bold rounded-2xl border-2 border-slate-600/50 hover:border-purple-400/80 hover:bg-slate-700/80 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 shadow-xl hover:shadow-purple-500/10"
              >
                <span className="flex items-center gap-3 text-lg">
                  <Zap className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  {t('cta.quickEmail')}
                </span>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 mt-8 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>{t('trust.satisfaction')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>{t('trust.responseTime')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-purple-400" />
                <span>{t('trust.nda')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}