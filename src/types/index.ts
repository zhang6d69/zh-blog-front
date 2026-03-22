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

export interface Task {
  name: string
  result: string
  reward?: string
  cause?: string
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
  avatar: string
  status: string
  workStatus: string
  currentTask: string
  gear: string[]
  level: number
  exp: number
  nextLevelExp: number
  achievements: string[]
  nicknames: string[]
  motto: string
  favoriteGear: string
  playtime: string
  completedQuests: number
  failedQuests: number
  completedTasks: Task[]
  failedTasks: Task[]
  internetSpeed: string
  favoriteFood: string
  coffeeLevel: number
  bugCount: number
  996: boolean
  hairStyle: string
  mood: string
  cpuUsage: string
  memoryUsage: string
}

export interface SystemStatus {
  uptime: string
  stability: string
  lastFetch: string
  systemLoad: string
  peerConnections: string
}
