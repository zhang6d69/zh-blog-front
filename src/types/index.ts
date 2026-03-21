export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  date: string
  readTime: number
  size: string
}

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  status: 'ACTIVE' | 'ARCHIVED' | 'DEVELOPMENT'
  link?: string
  github?: string
}

export interface Profile {
  identity: string
  role: string
  accessLevel: string
  location: string
  bio: string
  skills: string[]
  social: {
    github?: string
    email?: string
    twitter?: string
  }
}

export interface SystemStatus {
  uptime: string
  stability: string
  lastFetch: string
  systemLoad: string
  peerConnections: string
}
