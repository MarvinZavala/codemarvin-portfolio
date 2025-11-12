export type Locale = 'en' | 'es'

export interface LocalizedContent {
  en: string
  es: string
}

export interface Project {
  slug: string
  title: LocalizedContent
  description: LocalizedContent
  longDescription: LocalizedContent
  image: string
  images: string[]
  tech: string[]
  features: LocalizedContent[]
  challenges: LocalizedContent
  solutions: LocalizedContent
  github?: string
  demo?: string
  date: string
  category: string
  featured: boolean
  status: 'completed' | 'in-progress' | 'planned'
  award?: LocalizedContent
}

export interface ProjectFilters {
  category?: string
  tech?: string
  featured?: boolean
  status?: Project['status']
}

export interface ProjectMeta {
  total: number
  featured: number
  categories: string[]
  technologies: string[]
}