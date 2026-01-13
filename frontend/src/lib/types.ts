import { PortableTextBlock } from '@portabletext/react'

export interface Profile {
  _id: string
  name: string
  title: string
  bio: PortableTextBlock[]
  image?: any
  email?: string
  phone?: string
  location?: string
  resume?: any
  social?: {
    github?: string
    linkedin?: string
    twitter?: string
    website?: string
  }
}

export interface Experience {
  _id: string
  company: string
  role: string
  startDate: string
  endDate?: string
  current?: boolean
  description?: PortableTextBlock[]
  achievements?: string[]
  technologies?: string[]
}

export interface Project {
  _id: string
  title: string
  slug: {
    current: string
  }
  description: string
  longDescription?: PortableTextBlock[]
  mainImage?: any
  images?: any[]
  techStack?: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
}

export interface Author {
  name: string
  slug: {
    current: string
  }
  image?: any
  bio?: PortableTextBlock[]
}

export interface Category {
  _id: string
  title: string
  slug: {
    current: string
  }
  description?: string
}

export interface BlogPost {
  _id: string
  title: string
  slug: {
    current: string
  }
  excerpt?: string
  mainImage?: any
  body?: PortableTextBlock[]
  publishedAt: string
  author?: Author
  categories?: Category[]
  tags?: string[]
  featured?: boolean
  seo?: {
    metaTitle?: string
    metaDescription?: string
    ogImage?: any
  }
}

export interface Skill {
  _id: string
  name: string
  category: string
  proficiency: number
  yearsOfExperience?: number
  icon?: any
}

export interface Testimonial {
  _id: string
  name: string
  role: string
  company?: string
  quote: string
  image?: any
}

