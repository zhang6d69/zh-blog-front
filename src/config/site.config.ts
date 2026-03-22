export const siteConfig = {
  siteName: '知寒',
  author: 'ZH',
  description: 'A minimalist blog with terminal aesthetic',
  
  features: {
    disableCopy: import.meta.env.VITE_DISABLE_COPY === 'true',
    disableRightClick: import.meta.env.VITE_DISABLE_RIGHT_CLICK === 'true',
    disableSelection: import.meta.env.VITE_DISABLE_SELECTION === 'true',
    disableDevTools: import.meta.env.VITE_DISABLE_DEV_TOOLS === 'true',
    enableIPFetch: import.meta.env.VITE_ENABLE_IP_FETCH === 'true',
  },
  
  messages: {
    devToolsWarning: '达咩，那里不可以！˃̣̣̥(ᇂ_ᇂ|||)',
  },
  
  social: {
    github: 'https://github.com/zhihan',
    email: 'zhihan@example.com',
  },
  
  seo: {
    title: '知寒 - 个人博客',
    keywords: '博客, 技术, 编程, 前端',
    description: '一个极简风格的个人技术博客',
  }
}

export type SiteConfig = typeof siteConfig
