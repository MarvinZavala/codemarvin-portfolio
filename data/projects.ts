import type { Project } from '@/types/project'

export const projects: Project[] = [
  // Featured Projects First
  {
    slug: 'negozapp',
    title: {
      en: 'Negozapp',
      es: 'Negozapp'
    },
    description: {
      en: 'Complete SaaS for local businesses in Central America (catalog, reservations, billing, CRM, campaigns, loyalty, AI assistant)',
      es: 'SaaS completo para negocios locales en Centroamérica (catálogo, reservas, facturación, CRM, campañas, fidelidad, asistente IA)'
    },
    longDescription: {
      en: 'Negozapp is a comprehensive SaaS platform designed specifically for local businesses in Central America. It provides an all-in-one solution including product catalog management, reservation system, invoicing, customer relationship management, marketing campaigns, loyalty programs, and an AI-powered assistant to help businesses streamline their operations.',
      es: 'Negozapp es una plataforma SaaS integral diseñada específicamente para negocios locales en Centroamérica. Proporciona una solución todo-en-uno que incluye gestión de catálogo de productos, sistema de reservas, facturación, gestión de relaciones con clientes, campañas de marketing, programas de fidelidad y un asistente con IA para ayudar a las empresas a optimizar sus operaciones.'
    },
    image: '/projects/negozapp/main.jpg',
    images: ['/projects/negozapp/dashboard.jpg', '/projects/negozapp/catalog.jpg', '/projects/negozapp/crm.jpg'],
    tech: ['Next.js 15', 'Firebase Auth/Firestore', 'Tailwind CSS', 'ShadCN UI', 'Stripe', 'OpenAI API'],
    features: [
      {
        en: 'Complete business management dashboard',
        es: 'Dashboard completo de gestión empresarial'
      },
      {
        en: 'AI-powered customer assistant',
        es: 'Asistente de clientes con IA'
      },
      {
        en: 'Integrated payment processing',
        es: 'Procesamiento de pagos integrado'
      }
    ],
    challenges: {
      en: 'Building a scalable SaaS platform that works for diverse business types across Central America',
      es: 'Construir una plataforma SaaS escalable que funcione para diversos tipos de negocios en Centroamérica'
    },
    solutions: {
      en: 'Implemented modular architecture with customizable features and regional payment integrations',
      es: 'Implementé arquitectura modular con características personalizables e integraciones de pago regionales'
    },
    demo: 'https://www.negozapp.com/',
    date: '2024-11-01',
    category: 'SaaS',
    featured: true,
    status: 'completed'
  },
  {
    slug: 'onlypic',
    title: {
      en: 'Onlypic',
      es: 'Onlypic'
    },
    description: {
      en: 'Web platform for uploading and transforming images with AI (Ghibli styles, anime, etc.), public gallery and payments',
      es: 'Plataforma web para subir y transformar imágenes con IA (estilos Ghibli, anime, etc.), galería pública y pagos'
    },
    longDescription: {
      en: 'Onlypic is an innovative image transformation platform that leverages AI to transform user-uploaded images into various artistic styles including Studio Ghibli, anime, and other creative formats. The platform features a public gallery where users can showcase their transformations and includes integrated payment processing for premium features.',
      es: 'Onlypic es una plataforma innovadora de transformación de imágenes que aprovecha la IA para transformar imágenes subidas por usuarios en varios estilos artísticos incluyendo Studio Ghibli, anime y otros formatos creativos. La plataforma cuenta con una galería pública donde los usuarios pueden mostrar sus transformaciones e incluye procesamiento de pagos integrado para características premium.'
    },
    image: '/projects/onlypic/main.jpg',
    images: ['/projects/onlypic/gallery.jpg', '/projects/onlypic/transform.jpg', '/projects/onlypic/styles.jpg'],
    tech: ['Next.js 15', 'Firebase', 'Tailwind CSS', 'Replicate API', 'Stripe'],
    features: [
      {
        en: 'AI-powered image transformation',
        es: 'Transformación de imágenes con IA'
      },
      {
        en: 'Multiple artistic styles available',
        es: 'Múltiples estilos artísticos disponibles'
      },
      {
        en: 'Public gallery showcase',
        es: 'Galería pública de exhibición'
      }
    ],
    challenges: {
      en: 'Integrating multiple AI models for different artistic styles while maintaining fast processing times',
      es: 'Integrar múltiples modelos de IA para diferentes estilos artísticos manteniendo tiempos de procesamiento rápidos'
    },
    solutions: {
      en: 'Used Replicate API for efficient AI model management and implemented smart caching strategies',
      es: 'Usé Replicate API para gestión eficiente de modelos de IA e implementé estrategias inteligentes de caché'
    },
    demo: 'https://www.onlypic.art/',
    date: '2024-09-15',
    category: 'AI Platform',
    featured: true,
    status: 'completed'
  },
  {
    slug: 'oasis-oakland',
    title: {
      en: 'Oasis Oakland',
      es: 'Oasis Oakland'
    },
    description: {
      en: 'Hackathon-winning app to connect the community with health, food and education resources',
      es: 'App ganadora de hackathon para conectar a la comunidad con recursos de salud, comida y educación'
    },
    longDescription: {
      en: 'Oasis Oakland is a community-focused mobile application that won a hackathon by addressing critical social needs. The app connects Oakland residents with essential resources including healthcare services, food assistance programs, and educational opportunities, creating a digital bridge between the community and available support systems.',
      es: 'Oasis Oakland es una aplicación móvil enfocada en la comunidad que ganó un hackathon al abordar necesidades sociales críticas. La app conecta a los residentes de Oakland con recursos esenciales incluyendo servicios de salud, programas de asistencia alimentaria y oportunidades educativas, creando un puente digital entre la comunidad y los sistemas de apoyo disponibles.'
    },
    image: '/projects/oasis-oakland/main.jpg',
    images: ['/projects/oasis-oakland/map.jpg', '/projects/oasis-oakland/resources.jpg', '/projects/oasis-oakland/profile.jpg'],
    tech: ['React Native', 'Expo', 'Firebase', 'Google Maps API'],
    features: [
      {
        en: 'Interactive resource mapping',
        es: 'Mapeo interactivo de recursos'
      },
      {
        en: 'Community-driven content',
        es: 'Contenido generado por la comunidad'
      },
      {
        en: 'Real-time resource availability',
        es: 'Disponibilidad de recursos en tiempo real'
      }
    ],
    challenges: {
      en: 'Creating an intuitive app that serves diverse community needs within tight hackathon timeframe',
      es: 'Crear una app intuitiva que sirva diversas necesidades comunitarias dentro del marco de tiempo ajustado del hackathon'
    },
    solutions: {
      en: 'Implemented user-centric design with community feedback integration and scalable architecture',
      es: 'Implementé diseño centrado en el usuario con integración de retroalimentación comunitaria y arquitectura escalable'
    },
    award: {
      en: '🏆 1st Place Winner - Hackthetown 2025 (Hack the Hood)',
      es: '🏆 Ganador 1er Lugar - Hackthetown 2025 (Hack the Hood)'
    },
    date: '2025-01-15',
    category: 'Mobile App',
    featured: true,
    status: 'completed'
  },
  {
    slug: 'oasis-landing',
    title: {
      en: 'Oasis Oakland - Landing Page',
      es: 'Oasis Oakland - Landing Page'
    },
    description: {
      en: 'Landing page for the Oasis Oakland app with email automation using Resend',
      es: 'Landing page para la app Oasis Oakland con automatización de emails usando Resend'
    },
    longDescription: {
      en: 'After winning the hackathon with the Oasis app, I built this landing page to help people learn about it and stay connected. It\'s where we showcase what the app does, share stories from the community, and let people sign up to hear about new resources. I used Resend to handle all the email stuff - contact forms, newsletters, that kind of thing. The goal was to make it super easy for Oakland residents to understand how Oasis can help them find healthcare, food assistance, and other resources they need.',
      es: 'Después de ganar el hackathon con la app Oasis, construí esta landing page para que la gente pueda conocerla y mantenerse conectada. Aquí mostramos lo que hace la app, compartimos historias de la comunidad, y dejamos que se suscriban para recibir info sobre nuevos recursos. Usé Resend para manejar todo el tema de emails - formularios de contacto, newsletters, esas cosas. La idea era hacer súper fácil que los residentes de Oakland entiendan cómo Oasis puede ayudarlos a encontrar servicios de salud, asistencia de comida y otros recursos que necesitan.'
    },
    image: '/projects/oasis-landing/main.jpg',
    images: ['/projects/oasis-landing/hero.jpg', '/projects/oasis-landing/features.jpg', '/projects/oasis-landing/contact.jpg'],
    tech: ['React', 'Tailwind CSS', 'Resend API', 'TypeScript', 'Vercel'],
    features: [
      {
        en: 'Clean, mobile-friendly design that works on any device',
        es: 'Diseño limpio y mobile-friendly que funciona en cualquier dispositivo'
      },
      {
        en: 'Email automation with Resend for contact forms and updates',
        es: 'Automatización de emails con Resend para formularios y actualizaciones'
      },
      {
        en: 'Newsletter signup to keep the community informed',
        es: 'Suscripción a newsletter para mantener informada a la comunidad'
      },
      {
        en: 'Real stories and stats showing community impact',
        es: 'Historias reales y estadísticas mostrando el impacto comunitario'
      }
    ],
    challenges: {
      en: 'The tricky part was making a site that feels welcoming and easy to understand for everyone, while also setting up reliable email systems. We needed people from all backgrounds to feel comfortable using it.',
      es: 'Lo complicado fue hacer un sitio que se sienta acogedor y fácil de entender para todos, mientras también configuraba sistemas de email confiables. Necesitábamos que gente de todos los contextos se sintiera cómoda usándolo.'
    },
    solutions: {
      en: 'I kept the design super clean and focused on real community stories instead of marketing jargon. Resend made the email part easy - now people get instant confirmations when they reach out, and we can send updates about new resources. Made sure everything works great on phones since that\'s how most people in the community access the web.',
      es: 'Mantuve el diseño súper limpio y me enfoqué en historias reales de la comunidad en vez de jerga de marketing. Resend hizo la parte de emails fácil - ahora la gente recibe confirmaciones instantáneas cuando nos contactan, y podemos enviar actualizaciones sobre nuevos recursos. Me aseguré que todo funcione genial en celulares ya que así es como la mayoría de la gente en la comunidad accede a la web.'
    },
    demo: 'https://www.oasisoakland.com/',
    date: '2025-01-20',
    category: 'Landing Page',
    featured: true,
    status: 'completed'
  },
  {
    slug: 'abs-plumbing',
    title: {
      en: 'ABS Plumbing Services',
      es: 'ABS Plumbing Services'
    },
    description: {
      en: 'Professional plumbing services website with online booking and contact forms',
      es: 'Sitio web de servicios profesionales de plomería con reservas online y formularios de contacto'
    },
    longDescription: {
      en: 'Built a clean, modern website for a local plumbing business that needed to take their services online. The site makes it easy for customers to book appointments, request emergency repairs, and learn about services like residential/commercial plumbing, leak detection, and installations. Focused on making it super simple to use so people can quickly get help when they need it.',
      es: 'Construí un sitio web limpio y moderno para un negocio local de plomería que necesitaba llevar sus servicios en línea. El sitio hace fácil que los clientes agenden citas, soliciten reparaciones de emergencia, y aprendan sobre servicios como plomería residencial/comercial, detección de fugas e instalaciones. Me enfoqué en hacerlo súper simple de usar para que la gente pueda obtener ayuda rápidamente cuando la necesita.'
    },
    image: '/projects/abs-plumbing/main.jpg',
    images: ['/projects/abs-plumbing/services.jpg', '/projects/abs-plumbing/booking.jpg', '/projects/abs-plumbing/contact.jpg'],
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    features: [
      {
        en: 'Online booking system for appointments',
        es: 'Sistema de reservas online para citas'
      },
      {
        en: 'Emergency service request forms',
        es: 'Formularios de solicitud de servicios de emergencia'
      },
      {
        en: 'Responsive design for mobile customers',
        es: 'Diseño responsivo para clientes móviles'
      }
    ],
    challenges: {
      en: 'Making a professional site that works great for both emergency situations (when people are stressed) and regular bookings. Had to balance looking trustworthy with being super easy to navigate quickly.',
      es: 'Hacer un sitio profesional que funcione bien tanto para situaciones de emergencia (cuando la gente está estresada) como para reservas regulares. Tuve que balancear verse confiable con ser súper fácil de navegar rápidamente.'
    },
    solutions: {
      en: 'Kept the design clean and focused on clear calls-to-action. Put emergency contact info front and center, made the booking flow dead simple - just a few clicks to schedule. Everything loads fast and works perfectly on phones since most people call plumbers from their mobile.',
      es: 'Mantuve el diseño limpio y enfocado en llamadas a la acción claras. Puse la info de contacto de emergencia al frente y al centro, hice el flujo de reservas súper simple - solo unos clics para agendar. Todo carga rápido y funciona perfecto en celulares ya que la mayoría llama a plomeros desde su móvil.'
    },
    demo: 'https://www.abs-plumbingservices.com/',
    date: '2024-12-10',
    category: 'Business Website',
    featured: false,
    status: 'completed'
  },
  // Mobile Apps (No links, photos only)
  {
    slug: 'localfy',
    title: {
      en: 'Localfy',
      es: 'Localfy'
    },
    description: {
      en: 'Mobile app for local businesses to show services, receive reservations and payments',
      es: 'App móvil para que negocios locales muestren servicios, reciban reservas y pagos'
    },
    longDescription: {
      en: 'Localfy is a mobile application designed to empower local businesses with digital tools for service presentation, reservation management, and payment processing. The app bridges the gap between traditional local businesses and modern digital customer expectations through an intuitive mobile interface.',
      es: 'Localfy es una aplicación móvil diseñada para empoderar a negocios locales con herramientas digitales para presentación de servicios, gestión de reservas y procesamiento de pagos. La app cierra la brecha entre negocios locales tradicionales y las expectativas digitales modernas de los clientes a través de una interfaz móvil intuitiva.'
    },
    image: '/projects/localfy/main.jpg',
    images: ['/projects/localfy/services.jpg', '/projects/localfy/booking.jpg', '/projects/localfy/payments.jpg'],
    tech: ['React Native (Expo)', 'TypeScript', 'Firebase Auth/Firestore', 'Apple Sign In', 'Google Maps API'],
    features: [
      {
        en: 'Service catalog management',
        es: 'Gestión de catálogo de servicios'
      },
      {
        en: 'Integrated booking system',
        es: 'Sistema de reservas integrado'
      },
      {
        en: 'Secure payment processing',
        es: 'Procesamiento seguro de pagos'
      }
    ],
    challenges: {
      en: 'Developing cross-platform mobile app with complex business logic and payment integration',
      es: 'Desarrollar app móvil multiplataforma con lógica de negocio compleja e integración de pagos'
    },
    solutions: {
      en: 'Used Expo for efficient cross-platform development and implemented robust state management',
      es: 'Usé Expo para desarrollo multiplataforma eficiente e implementé gestión de estado robusta'
    },
    date: '2024-06-01',
    category: 'Mobile App',
    featured: false,
    status: 'completed'
  },
  // Web Projects with Links
  {
    slug: 'u-market',
    title: {
      en: 'U-Market',
      es: 'U-Market'
    },
    description: {
      en: 'University marketplace for students, teachers and graduates',
      es: 'Marketplace universitario para estudiantes, docentes y egresados'
    },
    longDescription: {
      en: 'U-Market is a specialized marketplace platform designed exclusively for university communities. It facilitates commerce between students, faculty, and alumni, offering a secure environment for buying and selling academic materials, electronics, furniture, and other university-related items with institutional login integration.',
      es: 'U-Market es una plataforma de marketplace especializada diseñada exclusivamente para comunidades universitarias. Facilita el comercio entre estudiantes, profesores y egresados, ofreciendo un entorno seguro para comprar y vender materiales académicos, electrónicos, muebles y otros artículos relacionados con la universidad con integración de login institucional.'
    },
    image: '/projects/u-market/main.jpg',
    images: ['/projects/u-market/marketplace.jpg', '/projects/u-market/products.jpg', '/projects/u-market/profile.jpg'],
    tech: ['Next.js', 'Tailwind CSS', 'React', 'Institutional Login'],
    features: [
      {
        en: 'Institutional authentication system',
        es: 'Sistema de autenticación institucional'
      },
      {
        en: 'Category-based product organization',
        es: 'Organización de productos por categorías'
      },
      {
        en: 'University-verified user profiles',
        es: 'Perfiles de usuario verificados por universidad'
      }
    ],
    challenges: {
      en: 'Implementing secure institutional login while maintaining user-friendly interface',
      es: 'Implementar login institucional seguro manteniendo una interfaz amigable para el usuario'
    },
    solutions: {
      en: 'Integrated OAuth with university systems and created intuitive onboarding flow',
      es: 'Integré OAuth con sistemas universitarios y creé un flujo de incorporación intuitivo'
    },
    demo: 'https://marketuniversidad.vercel.app/',
    date: '2024-07-10',
    category: 'E-commerce',
    featured: false,
    status: 'completed'
  },
  {
    slug: 'strategika-agency',
    title: {
      en: 'Strategika Agency',
      es: 'Strategika Agency'
    },
    description: {
      en: 'Digital agency with web design, automation, bots, marketing and electronic billing services',
      es: 'Agencia digital con servicios de diseño web, automatización, bots, marketing y facturación electrónica'
    },
    longDescription: {
      en: 'Strategika Agency is a comprehensive digital agency platform offering a full suite of services including custom web design, process automation, chatbot development, digital marketing solutions, and electronic billing systems. The platform showcases the agency\'s capabilities while providing client management and service delivery tools.',
      es: 'Strategika Agency es una plataforma integral de agencia digital que ofrece una suite completa de servicios incluyendo diseño web personalizado, automatización de procesos, desarrollo de chatbots, soluciones de marketing digital y sistemas de facturación electrónica. La plataforma muestra las capacidades de la agencia mientras proporciona herramientas de gestión de clientes y entrega de servicios.'
    },
    image: '/projects/strategika-agency/main.jpg',
    images: ['/projects/strategika-agency/services.jpg', '/projects/strategika-agency/portfolio.jpg', '/projects/strategika-agency/contact.jpg'],
    tech: ['Next.js', 'Tailwind CSS', 'ShadCN UI', 'Supabase', 'OpenAI API', 'Vercel'],
    features: [
      {
        en: 'Comprehensive service showcase',
        es: 'Exhibición integral de servicios'
      },
      {
        en: 'AI-powered automation tools',
        es: 'Herramientas de automatización con IA'
      },
      {
        en: 'Client project management',
        es: 'Gestión de proyectos de clientes'
      }
    ],
    challenges: {
      en: 'Creating a platform that effectively showcases diverse digital services while maintaining professional appeal',
      es: 'Crear una plataforma que muestre efectivamente diversos servicios digitales manteniendo atractivo profesional'
    },
    solutions: {
      en: 'Developed modular service sections with interactive demonstrations and case studies',
      es: 'Desarrollé secciones modulares de servicios con demostraciones interactivas y casos de estudio'
    },
    demo: 'https://strategika-agency.vercel.app/',
    date: '2024-08-05',
    category: 'Agency Website',
    featured: false,
    status: 'completed'
  },
  {
    slug: 'zalabs-digital',
    title: {
      en: 'ZalabsDigital',
      es: 'ZalabsDigital'
    },
    description: {
      en: 'Experimental platform for digital marketing, landing pages and process automation',
      es: 'Plataforma experimental para marketing digital, landing pages y automatización de procesos'
    },
    longDescription: {
      en: 'ZalabsDigital serves as an experimental platform for testing and implementing cutting-edge digital marketing strategies, creating high-converting landing pages, and automating complex business processes. The platform acts as a testing ground for innovative marketing technologies and automation workflows.',
      es: 'ZalabsDigital sirve como una plataforma experimental para probar e implementar estrategias de marketing digital de vanguardia, crear landing pages de alta conversión y automatizar procesos empresariales complejos. La plataforma actúa como un campo de pruebas para tecnologías de marketing innovadoras y flujos de trabajo de automatización.'
    },
    image: '/projects/zalabs-digital/main.jpg',
    images: ['/projects/zalabs-digital/landing.jpg', '/projects/zalabs-digital/automation.jpg', '/projects/zalabs-digital/analytics.jpg'],
    tech: ['Next.js', 'Tailwind CSS', 'Zapier/Make integrations', 'Third-party APIs'],
    features: [
      {
        en: 'Dynamic landing page builder',
        es: 'Constructor dinámico de landing pages'
      },
      {
        en: 'Marketing automation workflows',
        es: 'Flujos de trabajo de automatización de marketing'
      },
      {
        en: 'Advanced analytics integration',
        es: 'Integración de analíticas avanzadas'
      }
    ],
    challenges: {
      en: 'Creating flexible platform that can adapt to various marketing experiment requirements',
      es: 'Crear plataforma flexible que pueda adaptarse a varios requerimientos de experimentos de marketing'
    },
    solutions: {
      en: 'Built modular architecture with plugin-based automation system and A/B testing capabilities',
      es: 'Construí arquitectura modular con sistema de automatización basado en plugins y capacidades de testing A/B'
    },
    demo: 'https://zalabsdigital.com/',
    date: '2024-05-20',
    category: 'Marketing Platform',
    featured: false,
    status: 'completed'
  },
  {
    slug: 'zummit-payments',
    title: {
      en: 'ZummitPayments',
      es: 'ZummitPayments'
    },
    description: {
      en: 'Fintech concept for payment processing and merchant services',
      es: 'Concepto fintech de procesamiento de pagos y servicios para comercios'
    },
    longDescription: {
      en: 'ZummitPayments represents a fintech concept focused on modernizing payment processing for merchants and businesses. The platform provides comprehensive payment solutions including virtual POS systems, transaction management, and integrated merchant services designed to streamline financial operations.',
      es: 'ZummitPayments representa un concepto fintech enfocado en modernizar el procesamiento de pagos para comerciantes y negocios. La plataforma proporciona soluciones de pago integrales incluyendo sistemas POS virtuales, gestión de transacciones y servicios de comerciante integrados diseñados para optimizar operaciones financieras.'
    },
    image: '/projects/zummit-payments/main.jpg',
    images: ['/projects/zummit-payments/dashboard.jpg', '/projects/zummit-payments/pos.jpg', '/projects/zummit-payments/analytics.jpg'],
    tech: ['Next.js', 'Tailwind CSS', 'Stripe API', 'Virtual POS integrations'],
    features: [
      {
        en: 'Virtual POS system',
        es: 'Sistema POS virtual'
      },
      {
        en: 'Transaction management dashboard',
        es: 'Dashboard de gestión de transacciones'
      },
      {
        en: 'Merchant analytics tools',
        es: 'Herramientas de analíticas para comerciantes'
      }
    ],
    challenges: {
      en: 'Designing secure and intuitive payment processing interface with complex financial workflows',
      es: 'Diseñar interfaz de procesamiento de pagos segura e intuitiva con flujos de trabajo financieros complejos'
    },
    solutions: {
      en: 'Implemented robust security measures and user-friendly dashboard with real-time transaction monitoring',
      es: 'Implementé medidas de seguridad robustas y dashboard amigable con monitoreo de transacciones en tiempo real'
    },
    demo: 'https://www.zummitpayments.com/',
    date: '2024-04-15',
    category: 'Fintech',
    featured: false,
    status: 'completed'
  },
  {
    slug: 'terra-sensv',
    title: {
      en: 'TerraSensV',
      es: 'TerraSensV'
    },
    description: {
      en: 'Environmental monitoring and sensor data visualization platform',
      es: 'Plataforma de monitoreo ambiental y visualización de datos de sensores'
    },
    longDescription: {
      en: 'TerraSensV is an environmental monitoring platform that collects, processes, and visualizes sensor data for environmental analysis. The platform provides real-time monitoring capabilities for various environmental parameters, offering valuable insights for environmental research and sustainability initiatives.',
      es: 'TerraSensV es una plataforma de monitoreo ambiental que recolecta, procesa y visualiza datos de sensores para análisis ambiental. La plataforma proporciona capacidades de monitoreo en tiempo real para varios parámetros ambientales, ofreciendo información valiosa para investigación ambiental e iniciativas de sostenibilidad.'
    },
    image: '/projects/terra-sensv/main.jpg',
    images: ['/projects/terra-sensv/dashboard.jpg', '/projects/terra-sensv/sensors.jpg', '/projects/terra-sensv/charts.jpg'],
    tech: ['Next.js', 'Tailwind CSS', 'IoT Integrations', 'Data Visualization Libraries'],
    features: [
      {
        en: 'Real-time sensor data monitoring',
        es: 'Monitoreo de datos de sensores en tiempo real'
      },
      {
        en: 'Environmental data visualization',
        es: 'Visualización de datos ambientales'
      },
      {
        en: 'Historical data analysis',
        es: 'Análisis de datos históricos'
      }
    ],
    challenges: {
      en: 'Processing and visualizing large volumes of sensor data in real-time with optimal performance',
      es: 'Procesar y visualizar grandes volúmenes de datos de sensores en tiempo real con rendimiento óptimo'
    },
    solutions: {
      en: 'Implemented efficient data streaming and caching mechanisms with interactive data visualization components',
      es: 'Implementé mecanismos eficientes de streaming y caché de datos con componentes interactivos de visualización de datos'
    },
    demo: 'https://terrasensv.vercel.app/',
    date: '2024-02-10',
    category: 'IoT Platform',
    featured: false,
    status: 'completed'
  },
  {
    slug: 'handyman-project',
    title: {
      en: 'Handyman Project',
      es: 'Handyman Project'
    },
    description: {
      en: 'Bilingual microsite for hiring repair services with reservations and notifications',
      es: 'Micrositio bilingüe para contratación de servicios de reparación con reservas y notificaciones'
    },
    longDescription: {
      en: 'Handyman Project is a bilingual microsite designed to connect customers with professional handyman services. The platform features an intuitive booking system, automated notifications via SMS and WhatsApp, and comprehensive service management tools for both customers and service providers.',
      es: 'Handyman Project es un micrositio bilingüe diseñado para conectar clientes con servicios profesionales de reparación. La plataforma cuenta con un sistema de reservas intuitivo, notificaciones automatizadas vía SMS y WhatsApp, y herramientas integrales de gestión de servicios tanto para clientes como para proveedores de servicios.'
    },
    image: '/projects/handyman-project/main.jpg',
    images: ['/projects/handyman-project/services.jpg', '/projects/handyman-project/booking.jpg', '/projects/handyman-project/contact.jpg'],
    tech: ['Next.js', 'Tailwind CSS', 'Formspree/Email API', 'SMS/WhatsApp integrations'],
    features: [
      {
        en: 'Bilingual service interface',
        es: 'Interfaz de servicios bilingüe'
      },
      {
        en: 'Automated booking notifications',
        es: 'Notificaciones automáticas de reservas'
      },
      {
        en: 'Multi-channel communication',
        es: 'Comunicación multicanal'
      }
    ],
    challenges: {
      en: 'Creating seamless bilingual experience with reliable notification system across multiple channels',
      es: 'Crear experiencia bilingüe fluida con sistema de notificaciones confiable a través de múltiples canales'
    },
    solutions: {
      en: 'Implemented smart language detection and robust notification pipeline with fallback mechanisms',
      es: 'Implementé detección inteligente de idioma y pipeline robusto de notificaciones con mecanismos de respaldo'
    },
    demo: 'https://handymanproject.vercel.app/',
    date: '2024-01-15',
    category: 'Service Platform',
    featured: false,
    status: 'completed'
  }
]

// Utility functions for projects
export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(project => project.slug === slug)
}

export const getFeaturedProjects = (): Project[] => {
  return projects.filter(project => project.featured)
}

export const getProjectsByCategory = (category: string): Project[] => {
  return projects.filter(project => project.category === category)
}

export const getProjectsByTech = (tech: string): Project[] => {
  return projects.filter(project => 
    project.tech.some(t => t.toLowerCase().includes(tech.toLowerCase()))
  )
}

export const getAllCategories = (): string[] => {
  return [...new Set(projects.map(project => project.category))]
}

export const getAllTechnologies = (): string[] => {
  return [...new Set(projects.flatMap(project => project.tech))]
}

export const getProjectsCount = () => ({
  total: projects.length,
  featured: projects.filter(p => p.featured).length,
  completed: projects.filter(p => p.status === 'completed').length,
  inProgress: projects.filter(p => p.status === 'in-progress').length
})