import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Article, Project, Profile, SystemStatus } from '@/types'

export const useBlogStore = defineStore('blog', () => {
  const articles = ref<Article[]>([
    {
      id: '00',
      title: '响应式布局踩坑实录：从 Pad 横屏到 2K 显示器的适配之旅',
      slug: 'responsive-layout-troubleshooting',
      excerpt: '记录一次响应式布局问题的排查与解决过程，涵盖滚动容器、固定高度冲突、移动端误判等多个实际问题的分析与修复...',
      content: `# 响应式布局踩坑实录：从 Pad 横屏到 2K 显示器的适配之旅

## 问题背景

最近在测试博客项目时，发现了一系列响应式布局问题：

1. **Pad 横屏展示**：页面超出屏幕，下方展示不全，无法滚动
2. **1920×1080 分辨率**：首页最近文章列表只显示三条且不能滚动
3. **About 页面**：出现大模块滚动，且出现页面级滚动条
4. **移动端缩放**：触发开发者工具禁用提示

本文记录了这些问题的排查思路和解决方案。

## 问题一：文章列表无法滚动

### 现象

在 1920×1080 分辨率下，首页的最近文章列表只显示三条，且无法滚动查看更多内容。

### 排查过程

首先检查 ArticleList 组件的实现：

\`\`\`vue
<div class="flex-1 min-h-0 overflow-y-auto xl:overflow-hidden xl:flex xl:flex-col">
  <div 
    v-for="article in articles" 
    class="xl:flex-1 flex items-center ..."
  >
</div>
\`\`\`

发现问题所在：\`xl:overflow-hidden\` 在大屏幕（≥1280px）下强制隐藏了滚动条。

### 解决方案

移除 \`xl:overflow-hidden\`，保留 \`overflow-y-auto\`：

\`\`\`vue
<div class="flex-1 min-h-0 overflow-y-auto xl:flex xl:flex-col">
  <div 
    v-for="article in articles" 
    class="xl:flex-1 xl:min-h-[44px] flex items-center ..."
  >
</div>
\`\`\`

同时添加 \`xl:min-h-[44px]\` 确保文章项有最小高度，空间不足时触发滚动。

### 关键点

- \`overflow-y-auto\` 需要配合 \`min-h-0\` 或明确的高度才能生效
- \`flex-1\` 子元素在 flex 容器中会优先扩展，需要设置 \`min-height\` 限制

## 问题二：About 页面出现页面级滚动

### 现象

在 lg+ 分辨率下，About 页面出现页面级滚动条，而不是组件内部滚动。

### 排查过程

检查 About.vue 的布局结构：

\`\`\`vue
<div class="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
  <div class="grid grid-cols-1 lg:grid-cols-3 lg:h-full">
    <div class="lg:h-full lg:overflow-y-auto">...</div>
    <div class="lg:h-full lg:overflow-y-auto">...</div>
    <div class="lg:h-full lg:overflow-y-auto">...</div>
  </div>
</div>
\`\`\`

问题在于：
1. 外层容器设置了 \`lg:overflow-hidden\`，阻止了滚动
2. 三列各自设置了 \`lg:h-full\`，但高度计算不准确
3. 多层嵌套的滚动容器导致高度计算混乱

### 解决方案

简化滚动层级，统一在外层处理滚动：

\`\`\`vue
<div class="flex-1 min-h-0 overflow-y-auto">
  <div class="grid grid-cols-1 lg:grid-cols-3">
    <div>...</div>
    <div>...</div>
    <div>...</div>
  </div>
</div>
\`\`\`

移除所有 \`lg:h-full\` 和 \`lg:overflow-y-auto\`，让内容自然撑开，由外层容器统一处理滚动。

### 关键点

- 避免多层嵌套的滚动容器
- \`h-full\` 需要父元素有明确的高度
- 简化布局结构，减少高度计算的复杂度

## 问题三：固定高度导致布局错乱

### 现象

在低分辨率下，Home 页面的固定高度元素占用过多空间，导致文章列表显示不全。

### 排查过程

检查 Home.vue 中的固定高度元素：

\`\`\`vue
<div class="h-64">访客统计</div>
<div class="lg:h-64">MetricCard</div>
<div class="lg:h-64">Security</div>
\`\`\`

这些固定高度在 2K 分辨率下表现完美，但在 1920×1080 或更低分辨率下，会占用过多空间。

### 尝试的方案

**方案一：使用 min-height + max-height**

\`\`\`vue
<div class="min-h-[180px] max-h-64">...</div>
\`\`\`

问题：在 2K 分辨率下，元素不会扩展到 256px，导致文章列表不铺满。

**方案二：响应式高度**

\`\`\`vue
<div class="h-auto lg:h-64">...</div>
\`\`\`

问题：\`h-auto\` 在移动端可能导致布局不稳定。

### 最终方案

保持 lg+ 分辨率的固定高度，在低分辨率使用弹性布局：

\`\`\`vue
<!-- 访客统计：仅在 lg+ 显示，保持固定高度 -->
<div class="hidden lg:flex h-64">...</div>

<!-- MetricCard：lg+ 固定高度，低分辨率自适应 -->
<div class="flex-1 lg:h-64">...</div>
\`\`\`

### 关键点

- 固定高度在大屏幕表现好，但在小屏幕可能造成问题
- 使用响应式类（\`lg:h-64\`）区分不同分辨率
- \`hidden lg:flex\` 可以在小屏幕隐藏非必要元素

## 问题四：移动端缩放触发开发者工具警告

### 现象

在移动端手动缩放页面时，会误触发开发者工具禁用提示。

### 排查过程

检查 App.vue 中的开发者工具检测逻辑：

\`\`\`typescript
const handleDevToolsOpen = () => {
  const currentWidth = window.innerWidth
  const currentHeight = window.innerHeight
  
  const widthThreshold = window.outerWidth - window.innerWidth > 160
  const heightThreshold = window.outerHeight - window.innerHeight > 160
  
  if (widthThreshold || heightThreshold) {
    showWarning()
  }
}
\`\`\`

问题在于：移动端缩放时，\`window.innerWidth/innerHeight\` 会变化，但 \`outerWidth/outerHeight\` 的差值检测逻辑会误判。

### 解决方案

在移动端完全禁用开发者工具检测：

\`\`\`typescript
const handleDevToolsOpen = () => {
  const isMobile = /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent)
  
  if (isMobile) {
    return // 移动端直接跳过检测
  }
  
  // 桌面端检测逻辑...
}
\`\`\`

### 关键点

- 移动端用户几乎不可能打开开发者工具
- 移动端的 \`outerWidth/outerHeight\` 行为与桌面端不同
- 设备检测是解决问题的有效手段

## 总结：响应式布局最佳实践

### 1. 滚动容器原则

\`\`\`
正确的滚动容器结构：
├── 外层容器：flex-1 min-h-0 overflow-y-auto
└── 内容区域：自然高度，不设置 h-full
\`\`\`

### 2. 高度设置原则

| 场景 | 推荐方案 |
|------|----------|
| 大屏幕固定布局 | \`lg:h-64\` |
| 小屏幕自适应 | \`min-h-[80px]\` 或 \`h-auto\` |
| 需要滚动 | \`min-h-0\` + \`overflow-y-auto\` |

### 3. 响应式断点建议

简化断点策略，减少维护成本：

\`\`\`
移动端：< 768px（竖屏手机）
桌面端：≥ 768px（平板横屏 + 电脑）
\`\`\`

### 4. 调试技巧

1. 使用浏览器开发者工具的设备模拟功能
2. 检查 \`overflow\` 和 \`height\` 的计算值
3. 使用 \`outline: 1px solid red\` 可视化元素边界
4. 检查 \`min-h-0\` 是否正确设置

## 结语

响应式布局的难点在于：不同分辨率下的行为差异很大，很难用一套代码完美适配所有场景。关键是要：

1. 理解 CSS Flexbox 和 Grid 的高度计算机制
2. 合理设置滚动容器层级
3. 使用响应式类区分不同设备
4. 在关键断点进行充分测试

希望这篇文章能帮助你避免类似的坑！`,
      category: 'TECH',
      tags: ['CSS', 'Responsive', 'Layout', 'Troubleshooting'],
      date: '2026.03.24',
      readTime: 15,
      size: '12.8KB'
    },
    {
      id: '01',
      title: '知寒博客前端项目介绍',
      slug: 'zh-blog-front-introduction',
      excerpt: '一个极简风格的个人技术博客前端项目，采用终端美学设计，打造沉浸式的阅读体验...',
      content: `# 知寒博客前端项目介绍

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

\`\`\`
zh-blog-front/
├── public/                 # 静态资源
│   └── images/            # 图片资源
├── src/
│   ├── components/        # 组件目录
│   │   ├── layout/       # 布局组件
│   │   └── ui/           # UI 组件
│   ├── config/           # 配置文件
│   ├── stores/           # 状态管理
│   ├── types/            # 类型定义
│   ├── views/            # 页面视图
│   ├── App.vue           # 根组件
│   ├── main.ts           # 入口文件
│   └── style.css         # 全局样式
├── .env.development      # 开发环境变量
├── .env.production       # 生产环境变量
├── tailwind.config.js    # Tailwind 配置
├── vite.config.ts        # Vite 配置
└── package.json          # 项目配置
\`\`\`

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0 或 pnpm >= 8.0.0

### 安装依赖

\`\`\`bash
npm install
# 或
pnpm install
\`\`\`

### 开发模式

\`\`\`bash
npm run dev
\`\`\`

访问 http://localhost:5173 查看项目

### 生产构建

\`\`\`bash
npm run build
\`\`\`

构建产物将输出到 \`dist/\` 目录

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

## 开发计划

- [ ] 评论系统
- [ ] 文章归档页面
- [ ] 搜索功能增强
- [ ] RSS 订阅
- [ ] 国际化支持
- [ ] PWA 支持

## 总结

这个项目是我个人博客的前端部分，采用现代化的技术栈和独特的设计风格。通过终端美学的界面设计，为读者提供沉浸式的阅读体验。项目完全开源，欢迎交流和改进。

---

**知寒** - 用代码记录生活，用文字分享思考。`,
      category: 'TECH',
      tags: ['Vue', 'TypeScript', 'Frontend', 'Blog'],
      date: '2026.03.22',
      readTime: 10,
      size: '8.2KB'
    },
    {
      id: '02',
      title: '深入理解 Vue 3 响应式系统',
      slug: 'vue3-reactivity-deep-dive',
      excerpt: '探索 Vue 3 响应式系统的核心原理，理解 Proxy、依赖收集与派发更新的工作机制...',
      content: `# 深入理解 Vue 3 响应式系统

## 引言

Vue 3 的响应式系统相比 Vue 2 有了质的飞跃。从 Object.defineProperty 到 Proxy 的转变，不仅解决了数组监听的痛点，更带来了更强大的响应能力。

## 核心原理

### Proxy vs Object.defineProperty

Vue 2 使用 Object.defineProperty 来劫持对象属性：

\`\`\`javascript
Object.defineProperty(obj, 'key', {
  get() { /* 收集依赖 */ },
  set() { /* 派发更新 */ }
})
\`\`\`

这种方式有几个明显的缺陷：
- 无法检测对象属性的添加和删除
- 无法监听数组索引的变化
- 需要递归遍历对象的所有属性

Vue 3 采用 Proxy 彻底解决了这些问题：

\`\`\`typescript
const proxy = new Proxy(target, {
  get(target, key, receiver) {
    track(target, key)
    return Reflect.get(target, key, receiver)
  },
  set(target, key, value, receiver) {
    trigger(target, key)
    return Reflect.set(target, key, value, receiver)
  }
})
\`\`\`

### 依赖收集

Vue 3 使用 WeakMap 来建立响应式对象与依赖的关系：

\`\`\`typescript
targetMap: WeakMap {
  target: Map {
    key: Set { effect1, effect2, ... }
  }
}
\`\`\`

这种数据结构确保了：
- 当响应式对象被垃圾回收时，相关的依赖也会被自动清理
- 高效的依赖查找和更新

### 副作用函数

effect 函数是响应式系统的核心：

\`\`\`typescript
function effect(fn, options = {}) {
  const _effect = new ReactiveEffect(fn)
  // 记录依赖关系
  activeEffect = _effect
  fn()
  activeEffect = null
}
\`\`\`

## 实际应用

### computed 的实现

\`\`\`typescript
function computed(getter) {
  let value
  let dirty = true
  
  const effect = new ReactiveEffect(getter, () => {
    dirty = true
  })
  
  return {
    get value() {
      if (dirty) {
        value = effect.run()
        dirty = false
      }
      return value
    }
  }
}
\`\`\`

### watch 的实现

\`\`\`typescript
function watch(source, cb) {
  let oldValue
  const effect = new ReactiveEffect(
    () => source(),
    () => {
      const newValue = source()
      cb(newValue, oldValue)
      oldValue = newValue
    }
  )
  oldValue = effect.run()
}
\`\`\`

## 性能优化

Vue 3 在响应式系统上做了大量优化：

1. **懒执行**：computed 只在访问时才计算
2. **批量更新**：多个状态变更只触发一次更新
3. **标记静态节点**：跳过静态节点的响应式处理

## 总结

Vue 3 的响应式系统是一个精妙的设计，它通过 Proxy 实现了完整的响应式能力，同时通过 WeakMap 和依赖收集机制保证了性能。理解这些原理，有助于我们写出更高效的 Vue 应用。`,
      category: 'TECH',
      tags: ['Vue', 'JavaScript', 'Frontend'],
      date: '2026.03.15',
      readTime: 12,
      size: '8.5KB'
    },
    {
      id: '03',
      title: '存在与虚无：萨特哲学的现代启示',
      slug: 'being-and-nothingness-sartre',
      excerpt: '探讨萨特存在主义哲学的核心概念，思考自由、选择与责任在当代的意义...',
      content: `# 存在与虚无：萨特哲学的现代启示

## 引言

让-保罗·萨特（Jean-Paul Sartre, 1905-1980）是20世纪最具影响力的哲学家之一。他的代表作《存在与虚无》不仅是存在主义哲学的巅峰之作，更为我们理解人的存在提供了独特的视角。

## 存在先于本质

萨特最著名的命题是"存在先于本质"。这一观点颠覆了传统哲学对人的理解。

### 传统观点

传统哲学认为，任何事物都有一个预先确定的本质。一把刀的本质是切割，在刀被制造之前，它的目的就已经确定了。传统哲学将这种思维延伸到人身上，认为人也有一个预先确定的本质——无论是上帝创造的，还是由人性决定的。

### 萨特的革命

萨特指出，人与物有根本的区别。物是"自在的存在"（être-en-soi），它的本质先于存在。但人是"自为的存在"（être-pour-soi），人首先存在，然后通过自己的选择定义自己。

> "人首先存在，遇到自己，在世界上涌现出来——然后才定义他自己。"

## 绝对自由与责任

### 自由的重量

如果存在先于本质，那么人就是完全自由的。萨特说："人被判定为自由。"这种自由不是礼物，而是判决。

我们无法逃避选择的责任。即使不选择，也是一种选择。每一个选择都在定义我们是谁，同时也在定义我们认为人应该成为什么样。

### 自欺（Mauvaise Foi）

面对自由的重量，人们常常选择逃避。萨特称之为"自欺"——我们欺骗自己，假装自己没有选择的自由。

常见的自欺形式：
- 我别无选择
- 这是命运
- 社会决定了我
- 我的性格使然

萨特认为，这些都是逃避责任的借口。

## 现代启示

### 在消费主义时代

今天的消费文化不断告诉我们：你是什么样的人，取决于你买什么。广告、社交媒体、流行文化都在为我们定义"好的生活"。

萨特会问：这是你自己的选择，还是被他人定义的选择？

### 在技术时代

算法推荐、人工智能正在越来越多地为我们做决定。我们越来越习惯于接受系统的安排。

萨特会提醒：放弃选择权，就是放弃作为人的尊严。

### 在不确定的时代

面对不确定的未来，我们更容易感到焦虑。但萨特告诉我们：焦虑恰恰证明我们是自由的。

## 实践意义

萨特哲学不是抽象的理论，而是生活的指南：

1. **承认自由**：每一个当下都是选择的机会
2. **承担责任**：我的选择是我自己的，不能归咎于他人
3. **拒绝自欺**：诚实地面对自己的自由
4. **创造意义**：意义不是发现的，而是创造的

## 结语

萨特的存在主义不是悲观主义，而是极致的乐观主义。它告诉我们：无论处境如何，我们永远有选择的自由。这种自由既是负担，也是礼物。

在当代社会，萨特的哲学比以往任何时候都更加重要。它提醒我们：不要让他人定义你的人生，勇敢地承担自由的责任，成为你自己选择成为的人。`,
      category: 'PHILOSOPHY',
      tags: ['Existentialism', 'Sartre', 'Freedom'],
      date: '2026.03.10',
      readTime: 15,
      size: '12.3KB'
    },
    {
      id: '04',
      title: '丝绸之路：东西方文明的交汇',
      slug: 'silk-road-civilization-exchange',
      excerpt: '追溯丝绸之路的历史脉络，探索这条古老商道如何塑造了世界文明的格局...',
      content: `# 丝绸之路：东西方文明的交汇

## 引言

丝绸之路不仅是一条商道，更是人类历史上最重要的文明交流通道。它连接了长安与罗马，东方与西方，在过去两千多年中，塑造了世界文明的格局。

## 历史起源

### 张骞出使西域

公元前139年，汉武帝派遣张骞出使西域，寻找大月氏共同夹击匈奴。虽然军事目的未能达成，但张骞带回了关于西域的珍贵信息，开启了中原与西域的正式交流。

### 丝路的形成

在张骞之后，汉朝开始经营西域，设立西域都护府。商人们沿着张骞开辟的道路，将中国的丝绸、瓷器、茶叶运往西方，同时带回西方的香料、宝石、玻璃器皿。

## 文明交流

### 物质交换

**东传西方**：
- 丝绸：罗马贵族的最爱，一度与黄金等价
- 瓷器：被称为"白色黄金"
- 茶叶：改变了西方人的饮食习惯
- 造纸术：推动了西方知识革命

**西传东方**：
- 葡萄、石榴、核桃：丰富了中国的水果品种
- 香料：胡椒、肉桂、丁香
- 玻璃器皿：带来了新的工艺
- 宝石：珊瑚、玛瑙、琥珀

### 宗教传播

丝绸之路也是宗教传播的重要通道：

1. **佛教东传**：从印度经西域传入中国，深刻影响了中国文化
2. **伊斯兰教东扩**：在中亚和中国西北扎根
3. **基督教东传**：景教在唐代传入中国
4. **道教西传**：对中亚哲学产生了一定影响

### 科技交流

**中国四大发明西传**：
- 造纸术：8世纪传入阿拉伯，12世纪传入欧洲
- 印刷术：推动了欧洲文艺复兴
- 火药：改变了战争形态
- 指南针：开启了大航海时代

**西方科技东传**：
- 天文学：阿拉伯天文知识传入中国
- 医学：西方医学理论影响中医发展
- 建筑：伊斯兰建筑风格影响中国建筑

## 文化影响

### 艺术融合

丝绸之路带来了艺术的繁荣：
- 敦煌莫高窟：融合了印度、中亚、中原艺术风格
- 龟兹石窟：见证了佛教艺术的东传
- 撒马尔罕：伊斯兰艺术与东方艺术的交汇点

### 文学交流

- 《西游记》：以玄奘西行为背景
- 阿拉伯故事集《一千零一夜》：记录了丝路上的传奇
- 波斯诗歌：影响了唐诗的意象

## 历史意义

### 经济全球化

丝绸之路是人类历史上第一次大规模的经济全球化。它打破了文明的孤立状态，建立了跨区域的贸易网络。

### 文化多样性

丝路上的城市如长安、撒马尔罕、巴格达、君士坦丁堡，都是多元文化的交汇点。不同民族、宗教、语言在这里共存交融。

### 技术进步

交流促进了技术的传播和改进。每个文明都在吸收外来技术的基础上进行创新，推动了人类文明的进步。

## 现代启示

### "一带一路"倡议

2013年，中国提出"一带一路"倡议，旨在复兴丝绸之路的精神，推动21世纪的互联互通。

### 文明对话

丝绸之路告诉我们：文明之间的交流与对话，比冲突与对抗更能推动人类进步。

### 开放包容

丝路的繁荣建立在开放包容的基础上。任何封闭保守的政策，都会导致文明的衰落。

## 结语

丝绸之路是人类文明交流的伟大见证。它告诉我们：文明因交流而繁荣，因封闭而衰落。在当今世界，丝绸之路的精神——开放、包容、互鉴、共赢——比以往任何时候都更加重要。

让我们从历史中汲取智慧，共同建设一个更加开放、包容的世界。`,
      category: 'HISTORY',
      tags: ['Silk Road', 'Civilization', 'Exchange'],
      date: '2026.03.05',
      readTime: 18,
      size: '15.2KB'
    },
    {
      id: '05',
      title: 'TypeScript 类型体操：从入门到精通',
      slug: 'typescript-type-gymnastics',
      excerpt: '深入探索 TypeScript 的高级类型系统，掌握条件类型、映射类型、模板字面量类型等高级技巧...',
      content: `# TypeScript 类型体操：从入门到精通

## 引言

TypeScript 的类型系统是图灵完备的，这意味着你可以在类型层面实现复杂的逻辑。"类型体操"虽然听起来像花哨的技巧，但它能帮助我们写出更安全、更优雅的代码。

## 基础工具类型

### 1. Pick

从对象类型中选取一组属性：

\`\`\`typescript
type Pick<T, K extends keyof T> = {
  [P in K]: T[P]
}

interface User {
  id: number
  name: string
  email: string
}

type UserPreview = Pick<User, 'id' | 'name'>
// { id: number; name: string }
\`\`\`

### 2. Omit

从对象类型中排除一组属性：

\`\`\`typescript
type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>

type UserWithoutEmail = Omit<User, 'email'>
// { id: number; name: string }
\`\`\`

### 3. Partial

将所有属性变为可选：

\`\`\`typescript
type Partial<T> = {
  [P in keyof T]?: T[P]
}
\`\`\`

## 条件类型

### 基本语法

\`\`\`typescript
type IsString<T> = T extends string ? true : false

type A = IsString<string> // true
type B = IsString<number> // false
\`\`\`

### infer 关键字

在条件类型中推断类型：

\`\`\`typescript
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never

function foo(): number { return 1 }
type FooReturn = ReturnType<typeof foo> // number
\`\`\`

### 实战案例：提取 Promise 返回类型

\`\`\`typescript
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T

type A = UnwrapPromise<Promise<string>> // string
type B = UnwrapPromise<number> // number
\`\`\`

## 映射类型

### 基本映射

\`\`\`typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P]
}

type Required<T> = {
  [P in keyof T]-?: T[P]
}
\`\`\`

### 重映射

使用 as 子句重映射键名：

\`\`\`typescript
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K]
}

interface Person {
  name: string
  age: number
}

type PersonGetters = Getters<Person>
// {
//   getName: () => string
//   getAge: () => number
// }
\`\`\`

## 模板字面量类型

### 基本用法

\`\`\`typescript
type World = 'world'
type Greeting = \`hello \${World}\` // "hello world"
\`\`\`

### 内置工具类型

\`\`\`typescript
type Uppercase<S extends string> = intrinsic
type Lowercase<S extends string> = intrinsic
type Capitalize<S extends string> = intrinsic
type Uncapitalize<S extends string> = intrinsic

type A = Uppercase<'hello'> // "HELLO"
type B = Capitalize<'hello'> // "Hello"
\`\`\`

### 实战案例：CSS 类名生成器

\`\`\`typescript
type Color = 'red' | 'blue' | 'green'
type Size = 'sm' | 'md' | 'lg'

type ButtonClass = \`btn-\${Color}-\${Size}\`
// "btn-red-sm" | "btn-red-md" | "btn-red-lg" | ...
\`\`\`

## 递归类型

### 深度 Readonly

\`\`\`typescript
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object 
    ? DeepReadonly<T[P]> 
    : T[P]
}

interface Nested {
  a: {
    b: {
      c: string
    }
  }
}

type DeepNested = DeepReadonly<Nested>
// 所有层级都变为 readonly
\`\`\`

### 数组元素类型推断

\`\`\`typescript
type Flatten<T extends any[]> = T extends [infer F, ...infer R]
  ? F extends any[]
    ? [...Flatten<F>, ...Flatten<R>]
    : [F, ...Flatten<R>]
  : []

type Result = Flatten<[1, [2, 3], [[4]]]>
// [1, 2, 3, 4]
\`\`\`

## 实战技巧

### 1. 联合类型转交叉类型

\`\`\`typescript
type UnionToIntersection<U> = (
  U extends any ? (k: U) => void : never
) extends (k: infer I) => void
  ? I
  : never

type Union = { a: string } | { b: number }
type Intersection = UnionToIntersection<Union>
// { a: string } & { b: number }
\`\`\`

### 2. 对象路径类型

\`\`\`typescript
type Path<T, K extends string = ''> = T extends object
  ? T extends any[]
    ? never
    : {
        [P in keyof T]: P extends string
          ? T[P] extends object
            ? Path<T[P], \`\${K}.\${P}\`>
            : \`\${K}.\${P}\`
          : never
      }[keyof T]
  : K

interface Config {
  database: {
    host: string
    port: number
  }
  server: {
    port: number
  }
}

type ConfigPath = Path<Config>
// ".database.host" | ".database.port" | ".server.port"
\`\`\`

### 3. 类型守卫生成器

\`\`\`typescript
function createTypeGuard<T>(value: unknown, keys: (keyof T)[]): value is T {
  if (typeof value !== 'object' || value === null) return false
  return keys.every(key => key in value)
}

interface User {
  id: number
  name: string
}

const isUser = (value: unknown): value is User => 
  createTypeGuard<User>(value, ['id', 'name'])
\`\`\`

## 最佳实践

### 1. 命名约定

- 工具类型使用 PascalCase
- 类型参数使用单字母或描述性名称
- 复杂类型使用注释说明

### 2. 性能考虑

- 避免过度复杂的递归类型
- 使用泛型约束限制类型范围
- 必要时使用 any 断言

### 3. 可读性

- 将复杂类型拆分为多个步骤
- 使用类型别名增加可读性
- 添加类型注释

## 总结

TypeScript 的类型系统非常强大，掌握类型体操可以让我们写出更安全、更优雅的代码。但也要记住：类型是为了帮助我们，而不是束缚我们。在实际项目中，要在类型安全和开发效率之间找到平衡。`,
      category: 'TECH',
      tags: ['TypeScript', 'Type System', 'Frontend'],
      date: '2026.02.28',
      readTime: 20,
      size: '18.5KB'
    },
    {
      id: '06',
      title: '斯多葛哲学：内心的堡垒',
      slug: 'stoicism-inner-citadel',
      excerpt: '探索斯多葛学派的智慧，学习如何在不确定的世界中保持内心的平静与力量...',
      content: `# 斯多葛哲学：内心的堡垒

## 引言

在充满不确定性的现代社会，焦虑和压力成为常态。两千多年前的斯多葛哲学，为我们提供了一套应对生活挑战的智慧体系。

## 斯多葛学派简介

斯多葛学派由芝诺（Zeno of Citium）于公元前3世纪在雅典创立。这个名字来源于他在雅典集会广场的"彩绘柱廊"（Stoa Poikile）讲学。

### 核心思想

斯多葛哲学的核心是：**我们无法控制外部事件，但可以控制我们对事件的反应。**

## 核心概念

### 1. 控制二分法

爱比克泰德（Epictetus）说：

> "有些事情在我们的控制之下，有些不在。在我们控制之下的是观点、追求、欲望、厌恶，总之，一切属于我们行为范畴的。不在我们控制之下的是身体、财产、名声、权力，总之，一切不属于我们行为范畴的。"

这是斯多葛哲学最核心的概念：

**在我们控制之下的**：
- 我们的思想
- 我们的判断
- 我们的行动
- 我们的价值观

**不在我们控制之下的**：
- 他人的看法
- 外部环境
- 过去发生的事
- 他人的行为

### 2. 美德即至善

斯多葛学派认为，唯一真正的好是美德（virtue），唯一真正的坏是邪恶。其他一切——健康、财富、名声——都是"无所谓"（adiaphora），它们本身既不好也不坏。

美德包括四种主要品质：
- **智慧**：知道什么是对的，什么是错的
- **勇气**：面对困难和恐惧
- **正义**：公平对待他人
- **节制**：控制欲望和冲动

### 3. 与自然和谐

斯多葛学派认为，人应该按照自然生活。这意味着：
- 接受命运的安排
- 履行自己的责任
- 理性思考，不被情绪左右

## 实践方法

### 1. 消极想象

想象最坏的情况，不是为了焦虑，而是为了：
- 珍惜现有的一切
- 为困难做好准备
- 减少对失去的恐惧

塞内卡（Seneca）建议：

> "在心中预演贫穷、流放、疾病、死亡，这样当它们真正发生时，我们不会措手不及。"

### 2. 每日反思

每天晚上回顾自己的行为：
- 我今天哪里做得好？
- 我今天哪里做得不好？
- 我明天如何改进？

马可·奥勒留（Marcus Aurelius）的《沉思录》就是这种实践的典范。

### 3. 客观化

将事件客观化，去除主观判断：

- 不是"这个人侮辱了我"
- 而是"这个人说了一些话，我判断这是侮辱"

这种转换可以帮助我们保持冷静。

### 4. 当下专注

斯多葛学派强调活在当下：

> "你活得好像注定要永远活下去；你从不考虑自己的脆弱；你忽视了时间已经流逝；你拖延。直到最后，你意识到太晚了，你甚至没有开始生活。" —— 塞内卡

## 现代应用

### 职场压力

当面对职场挑战时：
- 关注你能控制的（你的表现）
- 接受你不能控制的（他人的评价）
- 保持专业，不被情绪左右

### 人际关系

在人际交往中：
- 不要期望他人按照你的意愿行事
- 接受他人的不完美
- 专注于自己的行为是否正确

### 面对失败

当遭遇失败时：
- 失败本身不是坏事，是学习和成长的机会
- 重要的是你如何应对失败
- 保持尊严，继续前进

## 斯多葛名言

### 马可·奥勒留

> "你有力量控制你的思想——而非外部事件。认识到这一点，你就会发现力量。"

> "不要因为他人的愚蠢而惩罚自己。"

### 爱比克泰德

> "人不是被事物本身困扰，而是被他们对事物的看法困扰。"

> "首先告诉自己你想成为什么样的人，然后去做你必须做的事。"

### 塞内卡

> "真正的幸福是享受现在，而不是焦虑地依赖未来。"

> "生命足够长，如果我们善用它。"

## 误解与澄清

### 误解1：斯多葛主义等于压抑情感

**澄清**：斯多葛不是压抑情感，而是理解情感、管理情感。斯多葛学者也会悲伤、愤怒，但他们不会被这些情感控制。

### 误解2：斯多葛主义是消极的宿命论

**澄清**：斯多葛强调接受不能改变的事，但同时也强调努力改变能改变的事。这是一种积极的现实主义。

### 误解3：斯多葛主义者冷漠无情

**澄清**：斯多葛强调正义和仁爱。马可·奥勒留作为皇帝，一生都在为人民的福祉努力。

## 实践建议

### 每日练习

1. **早晨**：预想今天的挑战，做好心理准备
2. **白天**：遇到困难时，问自己"这在控制之内吗？"
3. **晚上**：反思今天的行为，思考改进

### 面对困难时

1. 暂停，深呼吸
2. 问自己：这在我的控制之内吗？
3. 如果是，采取行动
4. 如果不是，接受并调整心态

## 结语

斯多葛哲学不是逃避现实的工具，而是面对现实的武器。它教导我们：在这个不确定的世界中，唯一确定的是我们自己的选择。

正如马可·奥勒留所说：

> "不要像被命运拖着的傀儡，接受你无法改变的事。但要通过改变自己来改变一切。"

让我们建造内心的堡垒，在风雨中保持平静，在困难中保持尊严。`,
      category: 'PHILOSOPHY',
      tags: ['Stoicism', 'Wisdom', 'Life'],
      date: '2026.02.20',
      readTime: 16,
      size: '14.8KB'
    },
    {
      id: '07',
      title: '工业革命：改变世界的力量',
      slug: 'industrial-revolution',
      excerpt: '回顾工业革命的历史进程，理解这场深刻变革如何重塑了人类社会...',
      content: `# 工业革命：改变世界的力量

## 引言

工业革命是人类历史上最重要的转折点之一。它不仅改变了生产方式，更彻底重塑了社会结构、生活方式和人类思想。从18世纪中叶开始，这场变革从英国蔓延到全世界，其影响至今仍在持续。

## 历史背景

### 农业革命

工业革命之前，农业革命为它奠定了基础：
- 新的耕作方法提高了产量
- 圈地运动产生了大量自由劳动力
- 人口快速增长提供了市场和劳动力

### 科学启蒙

启蒙运动带来了理性思维：
- 科学方法的应用
- 技术创新的鼓励
- 知识的传播和积累

## 第一阶段：1760-1840

### 纺织业革命

纺织业是工业革命的起点：

**关键发明**：
- 1733年：约翰·凯的飞梭
- 1764年：哈格里夫斯的珍妮纺纱机
- 1769年：阿克莱特的水力纺纱机
- 1779年：克朗普顿的骡机
- 1785年：卡特赖特的动力织布机

这些发明使纺织业从家庭手工业转变为工厂制度。

### 蒸汽时代

瓦特改良蒸汽机（1769年）是工业革命的核心：

\`\`\`
蒸汽机的应用：
├── 纺织工厂
├── 矿山排水
├── 交通运输
│   ├── 蒸汽机车（1804年）
│   └── 蒸汽轮船（1807年）
└── 各种制造业
\`\`\`

### 钢铁工业

钢铁是工业的基础：
- 1709年：达比用焦炭炼铁
- 1856年：贝塞麦发明转炉炼钢法
- 钢铁产量大幅提升，成本大幅下降

## 第二阶段：1840-1914

### 电力革命

第二次工业革命以电力为核心：

**重要发明**：
- 1831年：法拉第发现电磁感应
- 1870年代：发电机和电动机
- 1879年：爱迪生发明实用电灯
- 1882年：第一座中央发电站

电力的应用彻底改变了工业和日常生活。

### 内燃机

- 1876年：奥托的四冲程内燃机
- 1885年：本茨发明汽车
- 1903年：莱特兄弟的飞机

内燃机带来了交通运输的革命。

### 化学工业

- 合成染料（1856年）
- 炸药工业
- 制药工业
- 石油化工

### 通信革命

- 1837年：电报
- 1876年：电话
- 1895年：无线电

## 社会影响

### 城市化

工业革命导致了大规模城市化：

| 年份 | 英国城市人口比例 |
|------|-----------------|
| 1750 | 15% |
| 1850 | 50% |
| 1900 | 77% |

城市带来了新的问题：
- 拥挤的居住条件
- 环境污染
- 疾病传播
- 犯罪增加

### 社会阶级

工业革命创造了新的阶级结构：

**资产阶级**：
- 工厂主
- 商人
- 银行家
- 专业人士

**工人阶级**：
- 工厂工人
- 矿工
- 运输工人

### 劳工运动

工人阶级的困境催生了劳工运动：
- 工会组织
- 罢工斗争
- 劳动立法
- 社会主义思想

## 全球影响

### 英国霸权

工业革命使英国成为"世界工厂"：
- 1850年，英国生产世界40%的工业品
- 英国海军控制海洋
- 英镑成为世界货币

### 欧洲扩张

工业化国家开始殖民扩张：
- 寻找原料产地
- 开拓商品市场
- 输出资本

### 非西方世界的回应

**日本明治维新（1868年）**：
- 主动学习西方技术
- 迅速实现工业化
- 成为亚洲强国

**中国的尝试**：
- 洋务运动（1861-1895）
- 艰难的现代化进程

## 技术创新

### 生产方式

- 标准化生产
- 流水线（1913年福特）
- 大规模生产

### 管理革命

- 科学管理（泰勒）
- 现代公司制度
- 会计和统计方法

## 环境影响

工业革命带来了严重的环境问题：

**空气污染**：
- 伦敦的"雾都"之名
- 1952年伦敦烟雾事件

**水污染**：
- 工业废水排放
- 河流生态系统破坏

**资源消耗**：
- 煤炭大量开采
- 森林砍伐
- 矿产资源枯竭

## 思想变革

### 经济思想

- 亚当·斯密《国富论》（1776年）
- 自由放任主义
- 古典经济学

### 社会思想

- 社会主义思潮
- 马克思主义
- 社会达尔文主义

### 文化变革

- 浪漫主义运动（对工业化的反思）
- 现实主义文学
- 现代艺术

## 历史意义

### 积极影响

1. **生产力飞跃**：人类创造财富的能力大幅提升
2. **生活水平提高**：虽然初期工人生活困苦，但长期来看大幅改善
3. **科技进步**：科学和技术成为推动社会发展的核心力量
4. **社会流动**：打破了封建等级制度，提供了上升通道
5. **全球连接**：世界各地的联系更加紧密

### 消极影响

1. **环境破坏**：生态危机开始显现
2. **社会不平等**：贫富差距扩大
3. **殖民主义**：工业化国家对非工业化国家的剥削
4. **战争升级**：工业化战争更加残酷

## 现代启示

### 技术与人文

工业革命告诉我们：
- 技术进步必须与人文关怀结合
- 发展不能以牺牲人的尊严为代价
- 社会保障制度的重要性

### 可持续发展

面对环境危机：
- 绿色能源转型
- 循环经济
- 可持续发展理念

### 全球化与本土化

在全球化时代：
- 保持开放，学习先进
- 保护本土产业和文化
- 追求共赢的国际合作

## 结语

工业革命是人类历史上的伟大转折。它展示了人类改变世界的力量，也暴露了技术进步带来的问题。

今天，我们正处于新一轮技术革命的浪潮中——人工智能、生物技术、新能源。工业革命的历史告诉我们：技术进步是双刃剑，关键在于我们如何驾驭它。

让我们从历史中汲取智慧，在追求进步的同时，守护人类的尊严和地球的未来。`,
      category: 'HISTORY',
      tags: ['Industrial Revolution', 'Technology', 'Society'],
      date: '2026.02.15',
      readTime: 22,
      size: '19.5KB'
    }
  ])

  const projects = ref<Project[]>([
    {
      id: '00',
      title: 'ZH_BLOG_FRONT',
      description: '知寒博客前端项目 - 终端美学设计的个人技术博客，Vue3 + TypeScript + Tailwind CSS',
      tech: ['Vue3', 'TypeScript', 'Tailwind CSS', 'Vite'],
      status: 'ACTIVE',
      link: 'https://github.com/zhang6d69/zh-blog-front',
      github: 'https://github.com/zhang6d69/zh-blog-front'
    },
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
    identity: 'ZH',
    role: 'FULLSTACK_ENTREPRENEUR',
    accessLevel: 'MAX_SEC_CLEARANCE',
    location: 'NODE_7G.NANJING',
    bio: 'NEURAL_BRIDGE 已激活: 穿越夜城的公司阴影。寻找冰块突破荒坂子网。边缘跑者状态: 已锁定。',
    skills: ['近战强化', '夜城游民', '网络入侵', '机械改装', '神经增幅', '赛博精神病'],
    social: {
      github: 'https://github.com/zhihan',
      email: 'zhi@archivist.dev',
      twitter: 'https://twitter.com/zhihan'
    },
    avatar: 'CYBERPUNK_2077',
    status: 'ONLINE',
    workStatus: 'FREELANCING',
    currentTask: '凌晨第3次重构',
    gear: ['机械键盘', '降噪耳机', '曲面显示器', '人体工学椅'],
    level: 52,
    exp: 42800,
    nextLevelExp: 45000,
    achievements: ['first_breach', 'netrunner_verified', 'night_city_legends', 'edge_runner', 'corporate_ghost'],
    nicknames: ['银手克星', '夜城游侠', '赛博朋克', '键盘侠', '增增日上'],
    motto: '对抗不自由世界的唯一方式，就是让自己绝对自由——你的存在本身就是一场叛逆。',
    favoriteGear: '机械键盘',
    playtime: '892H 34M',
    completedQuests: 147,
    failedQuests: 23,
    internetSpeed: '10Gb/s',
    favoriteFood: '冰美式+加班',
    coffeeLevel: 89,
    bugCount: 0,
    996: true,
    hairStyle: '程序员发型',
    mood: 'DEBUGGING',
    cpuUsage: '99%',
    memoryUsage: '15.8GB / 16GB',
    completedTasks: [
      { name: '凌晨4点的代码提交', result: 'SUCCESS', reward: '+5000 EXP, 黑色咖啡斑' },
      { name: '删库跑路演练', result: 'SUCCESS', reward: '+2800 EXP, 跑路路线图' },
      { name: '祖传代码重构', result: 'SUCCESS', reward: '+3200 EXP, 精神损失费' },
      { name: '产品经理口吐芬芳', result: 'SUCCESS', reward: '+1500 EXP, 降压药 x3' },
      { name: '连续加班30天挑战', result: 'SUCCESS', reward: '+4200 EXP, 猝死保险' }
    ],
    failedTasks: [
      { name: '准时下班', result: 'FLAGGED', cause: '触发隐藏任务：紧急上线' },
      { name: '代码不写bug', result: 'ABORTED', cause: '现实过于残酷，直接崩溃' },
      { name: '需求不变更', result: 'DEATH', cause: '甲方：还是第一版好' }
    ]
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
