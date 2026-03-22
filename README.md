# 知寒博客 (ZH-Blog-Front)

一个极简风格的个人技术博客前端项目，采用终端美学设计，打造沉浸式的阅读体验。

## 项目简介

知寒博客是一个现代化的个人博客系统前端，以终端/命令行界面为设计灵感，融合了赛博朋克风格的视觉元素。项目采用 Vue 3 + TypeScript + Tailwind CSS 技术栈构建，提供流畅的用户体验和优雅的响应式设计。

## 功能特性

### 核心功能

- **首页仪表盘** - 系统状态概览、实时时钟、快捷导航
- **文章列表** - 分类筛选、关键词搜索、标签管理
- **文章详情** - Markdown 渲染、代码高亮、目录导航
- **项目展示** - 项目状态筛选、技术栈展示
- **关于页面** - 个人信息、技能展示、社交链接

### 界面特性

- **终端美学设计** - 命令行风格的界面元素
- **响应式布局** - 完美适配桌面端、平板、移动端
- **深色主题** - 护眼的暗色系配色方案
- **流畅动画** - 页面切换、元素入场动画效果
- **目录导航** - 文章阅读时的快速定位功能

### 安全特性

- 禁用右键菜单
- 禁用文本选择
- 禁用复制功能
- 开发者工具检测与警告

## 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue 3 | ^3.5.30 | 渐进式 JavaScript 框架 |
| TypeScript | ~5.9.3 | JavaScript 的类型超集 |
| Vue Router | ^4.6.4 | Vue.js 官方路由 |
| Pinia | ^3.0.4 | Vue.js 状态管理 |
| Tailwind CSS | ^4.2.2 | 实用优先的 CSS 框架 |
| Vite | ^8.0.1 | 下一代前端构建工具 |
| Marked | ^17.0.5 | Markdown 解析器 |
| Highlight.js | ^11.11.1 | 代码语法高亮 |

## 项目结构

```
zh-blog-front/
├── public/                 # 静态资源
│   └── images/            # 图片资源
├── src/
│   ├── components/        # 组件目录
│   │   ├── layout/       # 布局组件
│   │   │   ├── TheHeader.vue
│   │   │   ├── TheSidebar.vue
│   │   │   └── TheFooter.vue
│   │   └── ui/           # UI 组件
│   │       ├── MetricCard.vue
│   │       ├── ProfileCard.vue
│   │       └── SystemClock.vue
│   ├── config/           # 配置文件
│   │   └── site.config.ts
│   ├── stores/           # 状态管理
│   │   └── blog.ts
│   ├── types/            # 类型定义
│   │   └── index.ts
│   ├── views/            # 页面视图
│   │   ├── Home.vue
│   │   ├── Articles.vue
│   │   ├── ArticleDetail.vue
│   │   ├── Projects.vue
│   │   └── About.vue
│   ├── App.vue           # 根组件
│   ├── main.ts           # 入口文件
│   └── style.css         # 全局样式
├── .env.development      # 开发环境变量
├── .env.production       # 生产环境变量
├── tailwind.config.js    # Tailwind 配置
├── vite.config.ts        # Vite 配置
└── package.json          # 项目配置
```

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0 或 pnpm >= 8.0.0

### 安装依赖

```bash
npm install
# 或
pnpm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173 查看项目

### 生产构建

```bash
npm run build
```

构建产物将输出到 `dist/` 目录

### 预览构建

```bash
npm run preview
```

## 环境配置

在项目根目录创建 `.env.development` 和 `.env.production` 文件：

```env
# 安全功能开关
VITE_DISABLE_COPY=true
VITE_DISABLE_RIGHT_CLICK=true
VITE_DISABLE_SELECTION=true
VITE_DISABLE_DEV_TOOLS=true

# IP 获取功能
VITE_ENABLE_IP_FETCH=true
```

## 页面展示

### 首页 (Home)

- 系统状态仪表盘
- 实时时钟显示
- 快捷操作入口
- 最近文章列表

### 文章列表 (Articles)

- 文章卡片展示
- 分类筛选功能
- 关键词搜索
- 标签云展示

### 文章详情 (Article Detail)

- Markdown 渲染
- 代码语法高亮
- 目录导航（桌面端侧边栏 / 移动端底部抽屉）
- 响应式排版

### 项目展示 (Projects)

- 项目卡片展示
- 状态筛选（进行中/已完成/计划中）
- 技术栈标签
- 项目链接

### 关于页面 (About)

- 个人信息展示
- 技能进度条
- 社交链接
- 系统统计信息

## 响应式设计

| 设备类型 | 断点 | 布局特点 |
|----------|------|----------|
| 移动端 | < 768px | 单列布局，底部抽屉导航 |
| 平板端 | 768px - 1024px | 自适应布局，优化触控体验 |
| 桌面端 | > 1024px | 多列布局，侧边栏目录导航 |

## 自定义配置

### 站点配置

编辑 `src/config/site.config.ts` 自定义站点信息：

```typescript
export const siteConfig = {
  siteName: '您的站点名称',
  author: '您的名字',
  description: '站点描述',
  social: {
    github: 'https://github.com/your-username',
    email: 'your-email@example.com',
  },
  seo: {
    title: 'SEO 标题',
    keywords: '关键词1, 关键词2',
    description: 'SEO 描述',
  }
}
```

### 主题定制

编辑 `tailwind.config.js` 自定义主题颜色：

```javascript
export default {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        // ...
      }
    }
  }
}
```

## 浏览器支持

- Chrome >= 90
- Firefox >= 88
- Safari >= 14
- Edge >= 90

## 开发计划

- [ ] 评论系统
- [ ] 文章归档页面
- [ ] 搜索功能增强
- [ ] RSS 订阅
- [ ] 国际化支持
- [ ] PWA 支持

## 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

## 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 联系方式

- GitHub: [https://github.com/zhihan](https://github.com/zhihan)
- Email: zhihan@example.com

---

**知寒** - 用代码记录生活，用文字分享思考。
