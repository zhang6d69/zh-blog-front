import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Article, Project, Profile, SystemStatus } from '@/types'

export const useBlogStore = defineStore('blog', () => {
  const articles = ref<Article[]>([
    {
      id: '01',
      title: 'ARCHITECTURE_OF_THE_VOID.MD',
      slug: 'architecture-of-the-void',
      excerpt: '探索虚空架构的设计哲学，深入理解高分辨率档案系统的核心原理...',
      content: `# ARCHITECTURE_OF_THE_VOID

## 系统概述

这是一个关于虚空架构的深度探讨文档。在这个数字化的时代，我们需要重新思考数据的存储与呈现方式。

### 核心概念

1. **高分辨率归档** - 每一个像素都承载着意义
2. **野蛮主义UI** - 摒弃圆角，拥抱硬边
3. **档案员美学** - 终端风格的现代演绎

### 技术实现

\`\`\`typescript
interface ArchivistSystem {
  resolution: 'HIGH'
  style: 'BRUTALIST'
  theme: 'MONOCHROME'
}
\`\`\`

## 总结

虚空不是空无一物，而是无限可能性的起点。`,
      category: 'ARCHITECTURE',
      tags: ['DESIGN', 'SYSTEM', 'UI'],
      date: '2023.10.12',
      readTime: 5,
      size: '4.2KB'
    },
    {
      id: '02',
      title: 'PHOSPHOR_WHITE_STUDIES.SH',
      slug: 'phosphor-white-studies',
      excerpt: '磷光白研究 - 探索高对比度单色界面的视觉心理学...',
      content: `# PHOSPHOR_WHITE_STUDIES

## 研究背景

磷光显示器时代的视觉美学如何影响现代界面设计？

### 色彩心理学

在纯黑背景上的白色文字，具有独特的视觉冲击力：
- 高对比度带来的专注感
- 终端美学的技术暗示
- 极简主义的纯粹表达

### 应用场景

适用于：
- 开发者工具
- 数据可视化
- 专业软件界面`,
      category: 'DESIGN',
      tags: ['COLOR', 'PSYCHOLOGY', 'UI'],
      date: '2023.11.05',
      readTime: 3,
      size: '1.8KB'
    },
    {
      id: '03',
      title: 'SYSTEM_INTEGRITY_LOGS.JSON',
      slug: 'system-integrity-logs',
      excerpt: '系统完整性日志分析，记录关键节点的运行状态...',
      content: `# SYSTEM_INTEGRITY_LOGS

## 日志概览

系统运行状态监控与完整性验证。

### 关键指标

| 指标 | 状态 | 数值 |
|------|------|------|
| UPTIME | ACTIVE | 99.98% |
| LATENCY | OPTIMAL | 0.0034ms |
| NODES | CONNECTED | 1,024 |

### 异常处理

所有异常均已被捕获并记录在案。`,
      category: 'SYSTEM',
      tags: ['LOGS', 'MONITORING', 'STATUS'],
      date: '2023.12.29',
      readTime: 8,
      size: '12.5KB'
    },
    {
      id: '04',
      title: 'PROTOCOL_8_RECON.LOG',
      slug: 'protocol-8-recon',
      excerpt: '协议8侦察日志 - 记录新协议的探索与实现过程...',
      content: `# PROTOCOL_8_RECON

## 协议说明

Protocol 8 是新一代数据传输协议的研究日志。

### 特性

- 低延迟传输
- 高可靠性保证
- 端到端加密

### 实现进度

当前处于 Beta 测试阶段。`,
      category: 'PROTOCOL',
      tags: ['NETWORK', 'SECURITY', 'BETA'],
      date: '2024.01.14',
      readTime: 6,
      size: '8.1KB'
    },
    {
      id: '05',
      title: 'VUE3_COMPOSITION_API.MD',
      slug: 'vue3-composition-api',
      excerpt: '深入理解Vue3组合式API的设计理念与最佳实践...',
      content: `# VUE3_COMPOSITION_API

## 引言

Vue3的组合式API彻底改变了我们组织代码的方式。

### 核心概念

\`\`\`typescript
import { ref, computed, onMounted } from 'vue'

export function useCounter() {
  const count = ref(0)
  const doubled = computed(() => count.value * 2)
  
  onMounted(() => {
    console.log('Counter mounted')
  })
  
  return { count, doubled }
}
\`\`\`

### 最佳实践

1. 保持函数单一职责
2. 使用TypeScript增强类型安全
3. 合理组织代码结构`,
      category: 'DEVELOPMENT',
      tags: ['VUE', 'TYPESCRIPT', 'FRONTEND'],
      date: '2024.02.20',
      readTime: 10,
      size: '6.8KB'
    },
    {
      id: '06',
      title: 'TAILWIND_MASTERY.MD',
      slug: 'tailwind-mastery',
      excerpt: 'Tailwind CSS进阶技巧与设计系统构建...',
      content: `# TAILWIND_MASTERY

## 设计系统

使用Tailwind构建一致的设计系统。

### 颜色系统

\`\`\`javascript
colors: {
  primary: '#ffffff',
  secondary: '#c7c6c6',
  surface: '#131313'
}
\`\`\`

### 组件模式

- 使用@apply提取公共样式
- 创建可复用的组件变体
- 保持设计一致性`,
      category: 'CSS',
      tags: ['TAILWIND', 'DESIGN-SYSTEM', 'CSS'],
      date: '2024.03.05',
      readTime: 7,
      size: '5.2KB'
    }
  ])

  const projects = ref<Project[]>([
    {
      id: '01',
      title: 'ARCHIVIST_UI',
      description: '高分辨率档案系统前端界面 - 野蛮主义设计语言的现代演绎',
      tech: ['Vue3', 'TypeScript', 'Tailwind CSS'],
      status: 'ACTIVE',
      link: 'https://archivist.dev',
      github: 'https://github.com/archivist/ui'
    },
    {
      id: '02',
      title: 'PROTOCOL_8',
      description: '下一代数据传输协议 - 低延迟、高可靠性、端到端加密',
      tech: ['Rust', 'WebSocket', 'TLS'],
      status: 'DEVELOPMENT',
      github: 'https://github.com/archivist/protocol-8'
    },
    {
      id: '03',
      title: 'VOID_ENGINE',
      description: '虚空渲染引擎 - 高性能2D/3D图形渲染解决方案',
      tech: ['C++', 'Vulkan', 'SPIR-V'],
      status: 'ACTIVE',
      github: 'https://github.com/archivist/void-engine'
    },
    {
      id: '04',
      title: 'PHOSPHOR_THEME',
      description: '磷光主题系统 - VSCode/Neovim/JetBrains全平台支持',
      tech: ['TypeScript', 'Lua', 'Kotlin'],
      status: 'ARCHIVED',
      github: 'https://github.com/archivist/phosphor-theme'
    },
    {
      id: '05',
      title: 'DATA_VAULT',
      description: '分布式数据存储系统 - 去中心化的安全存储方案',
      tech: ['Go', 'IPFS', 'PostgreSQL'],
      status: 'DEVELOPMENT'
    }
  ])

  const profile = ref<Profile>({
    identity: 'ZHI_HAN.CORE',
    role: 'SYS_ARCHITECT',
    accessLevel: 'ROOT_OVERRIDE',
    location: 'SECTOR_7G',
    bio: 'PROFILE_DATA: SPECIALIZING IN HIGH-RESOLUTION ARCHIVAL SYSTEMS AND BRUTALIST UI ARCHITECTURE. CURRENTLY MAPPING THE VOID BETWEEN DATA AND PERCEPTION.',
    skills: ['VUE', 'TYPESCRIPT', 'RUST', 'GO', 'SYSTEM_DESIGN', 'UI_ARCHITECTURE'],
    social: {
      github: 'https://github.com/zhihan',
      email: 'zhi@archivist.dev',
      twitter: 'https://twitter.com/zhihan'
    }
  })

  const systemStatus = ref<SystemStatus>({
    uptime: '314D 12H 04M',
    stability: '314',
    lastFetch: '2024.03.21',
    systemLoad: '0.42 / 0.38 / 0.51',
    peerConnections: '1,024_NODES'
  })

  const weeklyVisitors = ref<Array<{ day: string; count: number }>>([
    { day: 'MON', count: 128 },
    { day: 'TUE', count: 256 },
    { day: 'WED', count: 192 },
    { day: 'THU', count: 384 },
    { day: 'FRI', count: 512 },
    { day: 'SAT', count: 320 },
    { day: 'SUN', count: 448 }
  ])
  
  const totalVisitors = computed(() => weeklyVisitors.value.reduce((a, b) => a + b.count, 0))

  const currentArticle = ref<Article | null>(null)

  const totalArticles = computed(() => articles.value.length)
  
  const totalProjects = computed(() => projects.value.length)

  const activeProjects = computed(() => 
    projects.value.filter(p => p.status === 'ACTIVE').length
  )

  function getArticleBySlug(slug: string): Article | undefined {
    return articles.value.find(a => a.slug === slug)
  }

  function getArticlesByCategory(category: string): Article[] {
    return articles.value.filter(a => a.category === category)
  }

  function setCurrentArticle(article: Article | null) {
    currentArticle.value = article
  }

  return {
    articles,
    projects,
    profile,
    systemStatus,
    currentArticle,
    totalArticles,
    totalProjects,
    activeProjects,
    weeklyVisitors,
    totalVisitors,
    getArticleBySlug,
    getArticlesByCategory,
    setCurrentArticle
  }
})
