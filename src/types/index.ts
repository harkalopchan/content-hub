export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  publishedAt: string
  updatedAt: string
  author: {
    name: string
    email: string
    image?: string
  }
  category: string
  tags: string[]
  featuredImage?: string
  readingTime: number
  locale: string
  seo: {
    title?: string
    description?: string
    keywords?: string[]
  }
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  postCount: number
  locale: string
}

export interface SearchResult {
  id: string
  title: string
  excerpt: string
  slug: string
  category: string
  publishedAt: string
  score: number
}

export interface User {
  id: string
  name: string
  email: string
  image?: string
  role: 'user' | 'admin'
}

export interface LocaleConfig {
  code: string
  name: string
  flag: string
  default?: boolean
}

export interface SiteConfig {
  title: string
  description: string
  url: string
  author: string
  locales: LocaleConfig[]
  defaultLocale: string
}
