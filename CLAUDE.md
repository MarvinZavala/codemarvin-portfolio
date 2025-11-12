# 📋 PORTFOLIO PROJECT DOCUMENTATION

## 🏗️ PROJECT STRUCTURE (NUEVA ARQUITECTURA)

```
portfolio/
├── 📁 app/                          # Next.js App Router
│   ├── 📁 [locale]/                 # Dynamic locale routing (/en/, /es/)
│   │   ├── 📄 layout.tsx           # Locale layout with i18n + Navigation
│   │   ├── 📄 page.tsx             # 🆕 HOME with ALL sections (Hero+About+Skills+Projects+Contact)
│   │   ├── 📄 globals.css          # Global styles
│   │   ├── 📄 favicon.ico          # Favicon
│   │   └── 📁 projects/
│   │       ├── 📄 page.tsx         # 🔄 Projects gallery (all projects)
│   │       └── 📁 [slug]/          # 🆕 Individual project details
│   │           └── 📄 page.tsx     # 🆕 Project detail page
│   ├── 📁 components/               # Reusable components
│   │   ├── 📁 layout/
│   │   │   └── 📄 Navigation.tsx   # 🔄 Updated navigation (Home + Projects only)
│   │   ├── 📁 sections/             # 🆕 Homepage sections
│   │   │   ├── 📄 HeroSection.tsx  # 🆕 Main presentation + photo
│   │   │   ├── 📄 AboutSection.tsx # 🆕 Who you are + experience
│   │   │   ├── 📄 SkillsSection.tsx# 🆕 Technologies + tools
│   │   │   ├── 📄 ProjectsSection.tsx # 🆕 Featured projects (3-4)
│   │   │   └── 📄 ContactSection.tsx # 🆕 Contact form + social
│   │   ├── 📁 projects/             # 🆕 Project-related components
│   │   │   ├── 📄 ProjectCard.tsx  # 🆕 Individual project card
│   │   │   └── 📄 ProjectDetail.tsx# 🆕 Full project view
│   │   └── 📁 ui/                  # shadcn/ui components
│   ├── 📁 i18n/                    # Internationalization
│   │   ├── 📄 request.ts           # i18n request configuration
│   │   └── 📄 routing.ts           # Routing configuration
│   ├── 📁 lib/
│   │   └── 📄 utils.ts             # Utility functions
│   └── 📄 layout.tsx               # Root layout
├── 📁 messages/                     # Translation files
│   ├── 📄 en.json                  # English translations
│   └── 📄 es.json                  # Spanish translations
├── 📁 public/                       # Static assets
│   ├── 📄 file.svg
│   ├── 📄 globe.svg
│   ├── 📄 next.svg
│   ├── 📄 vercel.svg
│   └── 📄 window.svg
├── 📄 middleware.ts                 # i18n middleware
├── 📄 next.config.ts               # Next.js configuration
├── 📄 components.json              # shadcn/ui configuration
├── 📄 tsconfig.json                # TypeScript configuration
├── 📄 package.json                 # Dependencies
└── 📄 tailwind.config.js           # Tailwind CSS configuration
```

## 🚀 TECH STACK

### Core
- **Next.js 15.4.6** - React framework with App Router
- **React 19.1.0** - UI library
- **TypeScript 5** - Type safety

### Internationalization
- **next-intl 4.3.4** - Internationalization
- **Middleware routing** - Automatic locale detection

### Styling
- **Tailwind CSS 4** - Utility-first CSS
- **shadcn/ui** - Component library
- **class-variance-authority** - Component variants
- **clsx + tailwind-merge** - Conditional classes

### Development
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## 🌐 INTERNATIONALIZATION SETUP

### Supported Locales
- **English (en)** - Default locale
- **Spanish (es)** - Secondary locale

### URL Structure (NUEVA)
- `/en/` - English home (ALL sections in one page)
- `/es/` - Spanish home (ALL sections in one page)
- `/en/projects` - English projects gallery
- `/es/projects` - Spanish projects gallery
- `/en/projects/project-name` - 🆕 Individual project detail
- `/es/projects/project-name` - 🆕 Individual project detail

### Page Navigation (NUEVA)
- **Home**: Scroll navigation with anchors (#hero, #about, #skills, #projects, #contact)
- **Projects**: Full project gallery + individual project pages
- **Removed**: /about, /contact (now sections in home)

### Translation Files Location
- `messages/en.json` - English translations
- `messages/es.json` - Spanish translations

## 📦 DEPENDENCIES ANALYSIS

### Production Dependencies (8)
```json
{
  "class-variance-authority": "^0.7.1",    // Component variants
  "clsx": "^2.1.1",                        // Conditional classes
  "lucide-react": "^0.539.0",             // Icons
  "next": "15.4.6",                        // Framework
  "next-intl": "^4.3.4",                  // i18n
  "react": "19.1.0",                       // UI library
  "react-dom": "19.1.0",                   // DOM rendering
  "tailwind-merge": "^3.3.1"              // Tailwind utilities
}
```

### Development Dependencies (9)
```json
{
  "@eslint/eslintrc": "^3",               // ESLint config
  "@tailwindcss/postcss": "^4",          // Tailwind PostCSS
  "@types/node": "^20",                   // Node types
  "@types/react": "^19",                  // React types
  "@types/react-dom": "^19",              // React DOM types
  "eslint": "^9",                         // Linting
  "eslint-config-next": "15.4.6",        // Next.js ESLint
  "tailwindcss": "^4",                    // CSS framework
  "typescript": "^5"                      // TypeScript compiler
}
```

## 🔧 AVAILABLE COMMANDS

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📁 FILE INVENTORY

### Core Files (17)
- **Layout Files (3):** app/layout.tsx, app/[locale]/layout.tsx, app/components/layout/Navigation.tsx
- **Page Files (4):** app/[locale]/page.tsx, app/[locale]/about/page.tsx, app/[locale]/contact/page.tsx, app/[locale]/projects/page.tsx
- **Configuration Files (6):** next.config.ts, tsconfig.json, components.json, eslint.config.mjs, postcss.config.mjs, middleware.ts
- **i18n Files (4):** app/i18n/request.ts, app/i18n/routing.ts, messages/en.json, messages/es.json

### Assets (6)
- **Icons (5):** public/file.svg, public/globe.svg, public/next.svg, public/vercel.svg, public/window.svg
- **Styles (1):** app/[locale]/globals.css

### Utility Files (2)
- app/lib/utils.ts
- app/[locale]/favicon.ico

**TOTAL: 25 source files** (excluding node_modules, .next, package files)

---

# 🚨 DEVELOPMENT RULES & STANDARDS

## ⚡ PERFORMANCE OPTIMIZATION RULES

### 1. Component Reusability (MANDATORY)
```tsx
// ✅ CORRECT - Reusable component
export function Button({ variant, children, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant }))} {...props}>{children}</button>
}

// ❌ WRONG - Duplicate components
export function RedButton() { return <button className="bg-red-500">...</button> }
export function BlueButton() { return <button className="bg-blue-500">...</button> }
```

### 2. Static Generation (MANDATORY)
```tsx
// ✅ CORRECT - All pages must use generateStaticParams
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

// ❌ WRONG - Dynamic rendering without need
export const dynamic = 'force-dynamic' // Only if absolutely necessary
```

### 3. Import Optimization (MANDATORY)
```tsx
// ✅ CORRECT - Specific imports
import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'

// ❌ WRONG - Barrel imports that import everything
import * as Icons from 'lucide-react'
```

### 4. Image Optimization (MANDATORY)
```tsx
// ✅ CORRECT - Always use Next.js Image
import Image from 'next/image'
<Image src="/photo.jpg" alt="Description" width={300} height={200} priority />

// ❌ WRONG - Regular img tags
<img src="/photo.jpg" alt="Description" />
```

### 5. CSS Optimization (MANDATORY)
```tsx
// ✅ CORRECT - Tailwind utilities with cn()
import { cn } from '@/lib/utils'
<div className={cn("base-styles", condition && "conditional-styles")} />

// ❌ WRONG - Inline styles or large CSS modules
<div style={{ backgroundColor: 'red' }} />
```

## 🌍 BILINGUAL CODE REQUIREMENTS (MANDATORY)

### 1. All Text Must Be Translatable
```tsx
// ✅ CORRECT - Using translations
import { useTranslations } from 'next-intl'

export default function Page() {
  const t = useTranslations('homepage')
  return <h1>{t('title')}</h1>
}

// ❌ WRONG - Hardcoded text
export default function Page() {
  return <h1>Welcome to my portfolio</h1>
}
```

### 2. Translation Keys Structure
```json
// messages/en.json & messages/es.json
{
  "nav": {
    "home": "Home / Inicio",
    "projects": "Projects / Proyectos",
    "about": "About / Acerca de",
    "contact": "Contact / Contacto"
  },
  "homepage": {
    "title": "Welcome / Bienvenido",
    "subtitle": "Subtitle / Subtítulo"
  },
  "common": {
    "loading": "Loading... / Cargando...",
    "error": "Error / Error"
  }
}
```

### 3. Component Translation Pattern (MANDATORY)
```tsx
// ✅ CORRECT - Translation at component level
export default function ProjectCard({ project }: ProjectCardProps) {
  const t = useTranslations('projects')
  
  return (
    <div>
      <h3>{project.title[locale]}</h3> {/* Dynamic content */}
      <button>{t('readMore')}</button>   {/* Static UI text */}
    </div>
  )
}

// ❌ WRONG - Mixed languages or no translations
export default function ProjectCard({ project }: ProjectCardProps) {
  return <button>Read More</button> // Missing translation
}
```

### 4. Date and Number Formatting (MANDATORY)
```tsx
// ✅ CORRECT - Locale-aware formatting
import { useLocale } from 'next-intl'

const locale = useLocale()
const formattedDate = new Date().toLocaleDateString(locale)
const formattedPrice = new Intl.NumberFormat(locale, { 
  style: 'currency', 
  currency: 'USD' 
}).format(price)

// ❌ WRONG - Hardcoded formats
const date = '12/31/2024' // US format only
```

## 📝 CODE QUALITY RULES (MANDATORY)

### 1. TypeScript Strict Mode (MANDATORY)
```tsx
// ✅ CORRECT - Proper typing
interface ProjectCardProps {
  project: {
    id: string
    title: Record<'en' | 'es', string>
    description: Record<'en' | 'es', string>
  }
}

// ❌ WRONG - Any types
function ProjectCard(props: any) { }
```

### 2. Component File Structure (MANDATORY)
```tsx
// File: app/components/ui/project-card.tsx
'use client' // Only if needed

import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import type { ProjectCardProps } from './types'

export default function ProjectCard({ project }: ProjectCardProps) {
  const t = useTranslations('projects')
  
  return (
    <article className="project-card">
      {/* Component content */}
    </article>
  )
}

// Export types if reused
export type { ProjectCardProps }
```

### 3. Error Handling (MANDATORY)
```tsx
// ✅ CORRECT - Proper error boundaries
import { notFound } from 'next/navigation'

export default async function ProjectPage({ params }: PageProps) {
  const project = await getProject(params.id)
  
  if (!project) {
    notFound()
  }
  
  return <ProjectDetails project={project} />
}

// ❌ WRONG - No error handling
export default async function ProjectPage({ params }: PageProps) {
  const project = await getProject(params.id) // Could fail
  return <ProjectDetails project={project} />
}
```

## 🚫 FORBIDDEN PRACTICES

### ❌ Never Do These:
1. **Hardcoded text** - All text must be in translation files
2. **Inline styles** - Use Tailwind or CSS modules only
3. **Any types** - Always provide proper TypeScript types
4. **Client components without need** - Use server components by default
5. **Large bundle imports** - Import only what you need
6. **Mixing languages** - One component = one language context
7. **Ignoring locale** - All formatting must be locale-aware
8. **Missing alt text** - All images need descriptive alt text
9. **Console.log in production** - Remove before deployment
10. **Unused dependencies** - Keep package.json clean

## ✅ MANDATORY CHECKLIST (Before Any PR)

- [ ] All text uses `useTranslations()`
- [ ] Both `en.json` and `es.json` updated
- [ ] Components are reusable
- [ ] TypeScript types defined
- [ ] Images use Next.js `Image` component
- [ ] No console.log statements
- [ ] ESLint passes without warnings
- [ ] Components work in both languages
- [ ] Performance optimized (static when possible)
- [ ] Error handling implemented

## 🎯 PERFORMANCE TARGETS

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.8s
- **Bundle size**: < 100KB (excluding images)
- **Language switching**: < 200ms

---

# 🔄 NUEVA ARQUITECTURA - PLAN DE IMPLEMENTACIÓN

## 📋 CAMBIOS ESTRUCTURALES

### 🗂️ Archivos a CREAR:
```
app/components/sections/
├── HeroSection.tsx      # Hero principal con presentación
├── AboutSection.tsx     # Acerca de mí + experiencia  
├── SkillsSection.tsx    # Tecnologías y herramientas
├── ProjectsSection.tsx  # Proyectos destacados (3-4)
└── ContactSection.tsx   # Formulario de contacto

app/components/projects/
├── ProjectCard.tsx      # Card individual de proyecto
└── ProjectDetail.tsx    # Vista completa de proyecto

app/[locale]/projects/[slug]/
└── page.tsx            # Página de detalle individual
```

### 🗂️ Archivos a MODIFICAR:
```
app/[locale]/page.tsx           # 🔄 Incluir todas las secciones
app/[locale]/projects/page.tsx  # 🔄 Galería completa de proyectos
app/components/layout/Navigation.tsx # 🔄 Actualizar navegación
messages/en.json               # 🔄 Nuevas traducciones
messages/es.json               # 🔄 Nuevas traducciones
```

### 🗂️ Archivos a ELIMINAR:
```
app/[locale]/about/page.tsx    # ❌ Ahora es AboutSection
app/[locale]/contact/page.tsx  # ❌ Ahora es ContactSection
```

## 🎯 FLUJO DE NAVEGACIÓN NUEVA:

### Homepage (/) - Single Page Application:
```
┌─────────────────────────────────┐
│ 🏠 HERO SECTION                │ ← Landing principal
│   - Nombre + Título            │
│   - Foto profesional           │
│   - CTA principal              │
├─────────────────────────────────┤
│ 👤 ABOUT SECTION              │ ← #about anchor
│   - Biografía                  │
│   - Experiencia                │
│   - Educación                  │
├─────────────────────────────────┤
│ 🛠️ SKILLS SECTION             │ ← #skills anchor
│   - Tecnologías               │
│   - Herramientas              │
│   - Certificaciones           │
├─────────────────────────────────┤
│ 🚀 PROJECTS SECTION           │ ← #projects anchor
│   - 3-4 proyectos destacados  │
│   - Link a galería completa   │
├─────────────────────────────────┤
│ 📧 CONTACT SECTION            │ ← #contact anchor
│   - Formulario                │
│   - Redes sociales            │
└─────────────────────────────────┘
```

### Projects Gallery (/projects):
```
┌─────────────────────────────────┐
│ 📂 ALL PROJECTS GALLERY        │
│   ┌─────┐ ┌─────┐ ┌─────┐      │
│   │ P1  │ │ P2  │ │ P3  │      │ ← Grid de proyectos
│   └─────┘ └─────┘ └─────┘      │
│   ┌─────┐ ┌─────┐ ┌─────┐      │
│   │ P4  │ │ P5  │ │ P6  │      │
│   └─────┘ └─────┘ └─────┘      │
└─────────────────────────────────┘
```

### Individual Project (/projects/[slug]):
```
┌─────────────────────────────────┐
│ 🔍 PROJECT DETAIL PAGE         │
│   - Screenshots/Demo           │
│   - Descripción completa       │
│   - Tech stack                 │
│   - Links (GitHub, Live)       │
│   - Challenges & Solutions     │
└─────────────────────────────────┘
```

---

# 🚀 SISTEMA DE PROYECTOS OPTIMIZADO - IMPLEMENTACIÓN COMPLETA

## 📊 ESTRUCTURA DE DATOS OPTIMIZADA

### 🏗️ Arquitectura de Files
```
data/
└── projects.ts              # Datos centralizados de proyectos

types/
└── project.ts              # Interfaces TypeScript

app/[locale]/projects/
├── page.tsx                # Galería de proyectos
└── [slug]/
    └── page.tsx            # Detalle individual optimizado

messages/
├── en.json                 # Traducciones en inglés (expandidas)
└── es.json                 # Traducciones en español (expandidas)
```

### 📋 Interfaces TypeScript
```typescript
// types/project.ts
export type Locale = 'en' | 'es'

export interface LocalizedContent {
  en: string
  es: string
}

export interface Project {
  slug: string                    // Único para ambos idiomas
  title: LocalizedContent        // Títulos traducidos
  description: LocalizedContent  // Descripciones cortas
  longDescription: LocalizedContent // Descripciones largas
  image: string                   // Imagen principal
  images: string[]               // Galería de imágenes
  tech: string[]                 // Stack tecnológico
  features: LocalizedContent[]   // Características principales
  challenges: LocalizedContent   // Desafíos enfrentados
  solutions: LocalizedContent    // Soluciones implementadas
  github: string                 // Repositorio GitHub
  demo: string                   // URL demo en vivo
  date: string                   // Fecha ISO
  category: string               // Categoría del proyecto
  featured: boolean              // Proyecto destacado
  status: 'completed' | 'in-progress' | 'planned'
}
```

### 🎯 VENTAJAS DE ESTA IMPLEMENTACIÓN

#### ⚡ RENDIMIENTO SUPERIOR
- **Static Generation**: Todos los proyectos pre-generados en build time
- **SEO Optimizado**: Metadata automática con OpenGraph y Twitter Cards
- **Bundle Optimizado**: Una sola estructura de datos, sin duplicación
- **Caché Eficiente**: Next.js puede cachear eficientemente las rutas

#### 🌐 MULTIIDIOMA PERFECTO
- **Slug único**: `/en/projects/ecommerce-app` y `/es/projects/ecommerce-app`
- **Contenido traducido**: Títulos, descripciones y features por idioma
- **SEO Internacional**: Hreflang automático para ambos idiomas
- **URL Canónicas**: Google entiende que es el mismo proyecto

#### 🛠️ MANTENIMIENTO FÁCIL
- **Un solo lugar**: Agregar proyecto en `data/projects.ts`
- **TypeScript**: Validación automática de datos
- **Escalable**: Fácil agregar nuevos campos sin breaking changes

### 📈 FUNCIONES UTILITY INCLUIDAS

```typescript
// Funciones disponibles en data/projects.ts
getProjectBySlug(slug: string)          // Obtener proyecto por slug
getFeaturedProjects()                   // Proyectos destacados
getProjectsByCategory(category: string) // Filtrar por categoría
getProjectsByTech(tech: string)         // Filtrar por tecnología
getAllCategories()                      // Todas las categorías
getAllTechnologies()                    // Todas las tecnologías
getProjectsCount()                      // Estadísticas de proyectos
```

### 🎨 PÁGINA DE DETALLE FEATURES

#### ✨ Componentes Incluidos
- **Header completo**: Título, descripción, categoría, links
- **Imagen principal**: Optimizada con Next.js Image
- **Descripción larga**: Contenido detallado del proyecto
- **Lista de features**: Características principales
- **Desafíos y soluciones**: Storytelling técnico
- **Galería de imágenes**: Screenshots adicionales
- **Sidebar informativo**: Tecnologías, fecha, estado
- **Links externos**: GitHub y demo en vivo

#### 🔍 SEO Avanzado
```typescript
// Metadata automática incluye:
- title: "Proyecto | Portfolio"
- description: Descripción del proyecto
- keywords: Stack tecnológico
- openGraph: Imagen, título, descripción
- twitter: Cards optimizadas
- alternates: Hreflang para ambos idiomas
```

### 📱 RESPONSIVE DESIGN
- **Mobile-first**: Diseño optimizado para móviles
- **Grid adaptable**: Layout que se ajusta a cualquier pantalla
- **Imágenes optimizadas**: Lazy loading y aspect ratios correctos
- **Navegación fluida**: Transiciones suaves y UX moderna

### 🌍 TRADUCCIONES EXPANDIDAS

#### 📝 Secciones Disponibles
```json
{
  "hero": { ... },           // Sección principal
  "skills": { ... },         // Habilidades y tecnologías
  "projects": { ... },       // Proyectos (completas)
  "about": { ... },          // Acerca de mí
  "contact": { ... },        // Contacto (formulario completo)
  "common": { ... }          // Elementos comunes
}
```

## 🚀 CÓMO USAR EL SISTEMA

### 1️⃣ Agregar Nuevo Proyecto
```typescript
// En data/projects.ts, agregar al array:
{
  slug: 'mi-nuevo-proyecto',
  title: {
    en: 'My New Project',
    es: 'Mi Nuevo Proyecto'
  },
  // ... resto de campos
}
```

### 2️⃣ Acceder en Componentes
```typescript
import { projects, getFeaturedProjects } from '@/data/projects'

// En cualquier componente
const featuredProjects = getFeaturedProjects()
const project = getProjectBySlug('ecommerce-app')
```

### 3️⃣ URLs Automáticas
```
✅ /en/projects/mi-proyecto    → Funciona automáticamente
✅ /es/projects/mi-proyecto    → Funciona automáticamente
✅ SEO optimizado              → Metadata automática
✅ Static generation           → Pre-generado en build
```

### 4️⃣ Agregar Imágenes
```typescript
// En public/projects/[project-name]/
public/
└── projects/
    └── ecommerce/
        ├── main.jpg       // Imagen principal
        ├── home.jpg       // Screenshots
        ├── product.jpg
        └── admin.jpg
```

## 🎯 PRÓXIMOS PASOS DE IMPLEMENTACIÓN

### Fase 1: Componentes Base ✅
- [x] Estructura de datos optimizada
- [x] Página de detalle completa
- [x] SEO metadata automática
- [x] Traducciones expandidas

### Fase 2: Secciones Homepage
- [ ] HeroSection con datos dinámicos
- [ ] AboutSection con contenido
- [ ] SkillsSection con tecnologías
- [ ] ProjectsSection con proyectos destacados
- [ ] ContactSection con formulario

### Fase 3: Galería de Proyectos
- [ ] Página principal de proyectos
- [ ] Filtros por categoría/tecnología
- [ ] Búsqueda de proyectos
- [ ] Paginación/infinite scroll

### Fase 4: Optimizaciones Avanzadas
- [ ] Analytics de proyectos
- [ ] Related projects
- [ ] Social sharing
- [ ] Performance monitoring

---

# 📋 QUICK REFERENCE

## File Naming Convention
- **Pages**: `page.tsx`
- **Layouts**: `layout.tsx`
- **Components**: `kebab-case.tsx` (e.g., `project-card.tsx`)
- **Types**: `types.ts` or inline in component file
- **Utils**: `camelCase.ts` (e.g., `formatDate.ts`)

## Import Aliases
- `@/components/*` - Components
- `@/lib/*` - Utilities
- `@/i18n/*` - Internationalization

## Development Workflow
1. Create/update translation keys
2. Build component with types
3. Test in both languages
4. Optimize for performance
5. Run linting
6. Test build process