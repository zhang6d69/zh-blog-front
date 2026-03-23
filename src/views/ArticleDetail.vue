<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBlogStore } from '@/stores/blog'
import { marked } from 'marked'
import hljs from 'highlight.js'

const route = useRoute()
const router = useRouter()
const store = useBlogStore()

interface TocItem {
  id: string
  text: string
  level: number
}

const toc = ref<TocItem[]>([])
const activeId = ref('')
const showToc = ref(true)
const showMobileToc = ref(false)
const scrollContainerRef = ref<HTMLElement | null>(null)
const headingCountMap = new Map<string, number>()
const hoveredTocItem = ref<TocItem | null>(null)
const tocTooltipPosition = ref({ x: 0, y: 0 })

const renderer = new marked.Renderer()
renderer.code = function({ text, lang }: { text: string; lang?: string }) {
  const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext'
  const highlighted = hljs.highlight(text, { language }).value
  return `<pre class="hljs"><code class="language-${language}">${highlighted}</code></pre>`
}

renderer.heading = function(data: { text: string; depth: number }) {
  const baseId = data.text.toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g, '-')
  const count = headingCountMap.get(baseId) || 0
  headingCountMap.set(baseId, count + 1)
  const id = count > 0 ? `${baseId}-${count}` : baseId
  return `<h${data.depth} id="${id}">${data.text}</h${data.depth}>`
}

marked.setOptions({
  breaks: true,
  gfm: true,
  renderer
})

const article = computed(() => {
  const slug = route.params.slug as string
  return store.getArticleBySlug(slug)
})

const goBack = () => {
  router.push('/articles')
}

const renderedContent = computed(() => {
  if (!article.value) return ''
  headingCountMap.clear()
  return marked(article.value.content) as string
})

const extractToc = () => {
  if (!article.value) return
  const headingRegex = /^(#{1,4})\s+(.+)$/gm
  const matches: TocItem[] = []
  const localCountMap = new Map<string, number>()
  let match
  while ((match = headingRegex.exec(article.value.content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const baseId = text.toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    const count = localCountMap.get(baseId) || 0
    localCountMap.set(baseId, count + 1)
    const id = count > 0 ? `${baseId}-${count}` : baseId
    matches.push({ id, text, level })
  }
  toc.value = matches
}

const scrollToHeading = (id: string) => {
  const element = document.getElementById(id)
  const container = scrollContainerRef.value
  if (element && container) {
    const containerRect = container.getBoundingClientRect()
    const elementRect = element.getBoundingClientRect()
    const scrollTop = container.scrollTop + elementRect.top - containerRect.top - 20
    container.scrollTo({ top: scrollTop, behavior: 'smooth' })
    activeId.value = id
  }
}

const handleTocMouseEnter = (item: TocItem, event: MouseEvent) => {
  const target = event.target as HTMLElement
  const isTruncated = target.scrollWidth > target.clientWidth
  if (isTruncated || item.text.length > 20) {
    hoveredTocItem.value = item
    const rect = target.getBoundingClientRect()
    const tooltipWidth = 280
    const viewportWidth = window.innerWidth
    let x = rect.left
    if (x + tooltipWidth > viewportWidth - 16) {
      x = viewportWidth - tooltipWidth - 16
    }
    tocTooltipPosition.value = {
      x,
      y: rect.bottom + 4
    }
  }
}

const handleTocMouseLeave = () => {
  hoveredTocItem.value = null
}

const handleScroll = () => {
  const container = scrollContainerRef.value
  if (!container) return
  
  const headings = toc.value.map(item => ({
    id: item.id,
    element: document.getElementById(item.id)
  })).filter(h => h.element)
  
  const containerRect = container.getBoundingClientRect()
  
  for (let i = headings.length - 1; i >= 0; i--) {
    const heading = headings[i]
    if (heading.element) {
      const rect = heading.element.getBoundingClientRect()
      if (rect.top <= containerRect.top + 150) {
        activeId.value = heading.id
        return
      }
    }
  }
  if (headings.length > 0) {
    activeId.value = headings[0].id
  }
}

onMounted(() => {
  nextTick(() => {
    extractToc()
    if (toc.value.length > 0) {
      activeId.value = toc.value[0].id
    }
    if (scrollContainerRef.value) {
      scrollContainerRef.value.addEventListener('scroll', handleScroll)
    }
  })
})

onUnmounted(() => {
  if (scrollContainerRef.value) {
    scrollContainerRef.value.removeEventListener('scroll', handleScroll)
  }
})

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    'TECH': 'text-cyan-400 bg-cyan-400/10',
    'LIFE': 'text-pink-400 bg-pink-400/10',
    'THINK': 'text-purple-400 bg-purple-400/10',
    'DEFAULT': 'text-primary bg-surface-container-high'
  }
  return colors[category] || colors['DEFAULT']
}

const getPermission = () => {
  if (!article.value) return '-rw-r--r--'
  const read = 'r'
  const write = article.value.category === 'TECH' ? 'w' : '-'
  const exec = article.value.tags.length > 3 ? 'x' : '-'
  return `-${read}${write}${exec}------`
}

const getTagColor = (tag: string) => {
  const colors = [
    'text-cyan-400 border-cyan-400/30',
    'text-blue-400 border-blue-400/30',
    'text-yellow-400 border-yellow-400/30',
    'text-pink-400 border-pink-400/30',
    'text-orange-400 border-orange-400/30',
    'text-sky-400 border-sky-400/30',
    'text-amber-400 border-amber-400/30',
    'text-red-400 border-red-400/30',
    'text-purple-400 border-purple-400/30',
    'text-teal-400 border-teal-400/30',
    'text-indigo-400 border-indigo-400/30',
    'text-rose-400 border-rose-400/30',
  ]
  let hash = 0
  for (let i = 0; i < tag.length; i++) {
    hash = tag.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}
</script>

<style>
@import 'highlight.js/styles/atom-one-dark.css';

.hljs {
  background: #0d0d0 !important;
  border: 1px solid rgba(71, 71, 71, 0.15);
  border-radius: 0;
  padding: 1rem 1.25rem;
  overflow-x: auto;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  line-height: 1.6;
}

.hljs code {
  background: transparent;
  padding: 0;
}

.mobile-toc-enter-active,
.mobile-toc-leave-active {
  transition: opacity 0.2s ease;
}

.mobile-toc-enter-active > div:last-child,
.mobile-toc-leave-active > div:last-child {
  transition: transform 0.2s ease;
}

.mobile-toc-enter-from,
.mobile-toc-leave-to {
  opacity: 0;
}

.mobile-toc-enter-from > div:last-child,
.mobile-toc-leave-to > div:last-child {
  transform: translateY(100%);
}

.toc-tooltip-enter-active,
.toc-tooltip-leave-active {
  transition: opacity 0.15s ease;
}

.toc-tooltip-enter-from,
.toc-tooltip-leave-to {
  opacity: 0;
}
</style>

<template>
  <div class="flex flex-col h-full overflow-hidden">
    <div v-if="article" class="flex flex-col h-full">
      <div class="shrink-0 p-3 md:p-6 border-b border-outline-variant/20">
        <button 
          @click="goBack"
          class="flex items-center gap-1.5 md:gap-2 font-mono text-[10px] md:text-xs text-outline hover:text-primary transition-colors mb-3 md:mb-4"
        >
          <span class="material-symbols-outlined text-xs md:text-sm">arrow_back</span>
          CD ../
        </button>
        
        <div class="flex flex-col gap-2 md:gap-3">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0 flex-1">
              <span class="font-mono text-xs md:text-sm text-outline shrink-0">{{ article.id }}</span>
              <h1 class="font-mono text-base md:text-xl text-primary tracking-tight truncate">{{ article.title }}</h1>
            </div>
            <span class="font-mono text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 shrink-0" :class="getCategoryColor(article.category)">
              {{ article.category }}
            </span>
          </div>
          
          <div class="flex items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5 md:gap-2">
              <span 
                v-for="tag in article.tags" 
                :key="tag"
                class="font-sans text-[10px] md:text-xs border px-1.5 md:px-2 py-0.5"
                :class="getTagColor(tag)"
              >
                #{{ tag }}
              </span>
            </div>
            <div class="flex items-center gap-2 md:gap-3 shrink-0 text-[10px] md:text-xs text-outline">
              <span class="hidden sm:inline">{{ getPermission() }}</span>
              <span>{{ article.date }}</span>
              <span class="hidden sm:inline">{{ article.size }}</span>
              <span class="hidden md:inline">{{ article.readTime }}MIN</span>
            </div>
          </div>
        </div>
      </div>
      
      <div ref="scrollContainerRef" class="flex-1 overflow-y-auto">
        <div class="flex justify-center">
          <div class="flex w-full max-w-6xl">
            <article class="flex-1 px-4 md:px-8 py-6 md:py-10 max-w-3xl">
              <div class="prose prose-invert prose-sm md:prose-base max-w-none
              prose-headings:font-mono prose-headings:text-primary prose-headings:font-bold
              prose-h1:text-2xl prose-h1:md:text-3xl prose-h1:mt-8 prose-h1:mb-6 prose-h1:pb-3 prose-h1:border-b prose-h1:border-outline-variant/20
              prose-h2:text-xl prose-h2:md:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:border-b prose-h2:border-outline-variant/20
              prose-h3:text-lg prose-h3:md:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-h3:text-white
              prose-h4:text-base prose-h4:md:text-lg prose-h4:mt-4 prose-h4:mb-2 prose-h4:text-secondary
              prose-p:text-secondary prose-p:leading-[1.8] prose-p:mb-4
              prose-code:text-green-400 prose-code:bg-zinc-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-mono
              prose-pre:bg-[#1c1b1b] prose-pre:border prose-pre:border-outline-variant/20 prose-pre:rounded-none prose-pre:my-6
              prose-blockquote:border-l-4 prose-blockquote:border-green-400 prose-blockquote:bg-zinc-900/50 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:my-4 prose-blockquote:not-italic
              prose-blockquote:text-secondary prose-blockquote:leading-relaxed
              prose-ul:text-secondary prose-ol:text-secondary prose-ul:my-4 prose-ol:my-4
              prose-li:marker:text-green-400 prose-li:leading-relaxed prose-li:my-1
              prose-a:text-green-400 prose-a:no-underline prose-a:font-medium hover:prose-a:underline
              prose-strong:text-white prose-strong:font-semibold prose-em:text-secondary
              prose-hr:border-outline-variant/30 prose-hr:my-8
              prose-img:mx-auto prose-img:my-6 prose-img:rounded-none prose-img:border prose-img:border-outline-variant/20
              prose-table:w-full prose-table:border-collapse prose-th:bg-zinc-800 prose-th:p-3 prose-th:text-left prose-th:text-primary prose-th:font-mono
              prose-td:p-3 prose-td:border-t prose-td:border-outline-variant/20
            ">
              <div v-html="renderedContent" />
            </div>
          </article>
          
          <aside v-if="toc.length > 0 && showToc" class="hidden lg:block w-64 shrink-0 py-6 md:py-10 pl-4">
            <div 
              class="sticky top-6 bg-[#1c1b1b] border border-outline-variant/20 p-3 max-h-[calc(100vh-80px)] overflow-y-auto overscroll-contain"
              @wheel.stop
            >
              <div class="font-mono text-sm text-secondary mb-3 tracking-wider uppercase flex items-center gap-1 bg-[#1c1b1b] pb-2 border-b border-outline-variant/10">
                <span class="material-symbols-outlined text-base">toc</span>
                目录
              </div>
              <nav class="space-y-1">
                <button
                  v-for="item in toc"
                  :key="item.id"
                  @click="scrollToHeading(item.id)"
                  @mouseenter="handleTocMouseEnter(item, $event)"
                  @mouseleave="handleTocMouseLeave"
                  :class="[
                    activeId === item.id 
                      ? 'text-primary bg-zinc-800' 
                      : 'text-outline hover:text-white',
                    'w-full text-left font-mono text-sm py-2 px-2 transition-colors truncate block'
                  ]"
                  :style="{ paddingLeft: `${(item.level - 1) * 8 + 8}px` }"
                >
                  {{ item.text }}
                </button>
              </nav>
            </div>
          </aside>
          </div>
        </div>
      </div>
      
      <button
        v-if="toc.length > 0"
        @click="showMobileToc = true"
        class="lg:hidden fixed bottom-6 right-6 w-12 h-12 bg-zinc-800 border border-outline-variant/30 flex items-center justify-center text-primary hover:text-white hover:bg-zinc-700 transition-colors z-40"
      >
        <span class="material-symbols-outlined">toc</span>
      </button>
      
      <Teleport to="body">
        <Transition name="mobile-toc">
          <div v-if="showMobileToc" class="fixed inset-0 z-50 lg:hidden">
            <div class="absolute inset-0 bg-black/80" @click="showMobileToc = false"></div>
            <div class="absolute bottom-0 left-0 right-0 bg-zinc-900 border-t border-outline-variant/20 max-h-[70vh] overflow-y-auto">
              <div class="p-4">
                <div class="flex items-center justify-between mb-4">
                  <div class="font-mono text-xs text-secondary tracking-wider uppercase flex items-center gap-2">
                    <span class="material-symbols-outlined text-sm">toc</span>
                    ON_THIS_PAGE
                  </div>
                  <button @click="showMobileToc = false" class="text-outline hover:text-white">
                    <span class="material-symbols-outlined">close</span>
                  </button>
                </div>
                <nav class="space-y-1">
                  <button
                    v-for="item in toc"
                    :key="item.id"
                    @click="scrollToHeading(item.id); showMobileToc = false"
                    :class="[
                      activeId === item.id 
                        ? 'text-primary bg-zinc-800' 
                        : 'text-outline hover:text-white',
                      'w-full text-left font-mono text-sm py-2 px-2 transition-colors block'
                    ]"
                    :style="{ paddingLeft: `${(item.level - 1) * 12 + 8}px` }"
                  >
                    {{ item.text }}
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
      
      <Teleport to="body">
        <Transition name="toc-tooltip">
          <div 
            v-if="hoveredTocItem"
            class="fixed bg-zinc-900 border border-primary/30 px-3 py-2 font-mono text-sm text-primary z-[9999] shadow-xl max-w-[280px] break-words"
            :style="{ left: `${tocTooltipPosition.x}px`, top: `${tocTooltipPosition.y}px` }"
          >
            <span class="text-green-400">$</span> {{ hoveredTocItem.text }}
          </div>
        </Transition>
      </Teleport>
    </div>
    
    <div v-else class="flex-1 flex items-center justify-center p-3 md:p-6">
      <div class="text-center">
        <div class="font-mono text-3xl md:text-4xl text-outline mb-3 md:mb-4">404</div>
        <div class="font-mono text-xs md:text-sm text-outline mb-3 md:mb-4">FILE_NOT_FOUND</div>
        <button 
          @click="goBack"
          class="font-mono text-[9px] md:text-[10px] text-primary hover:text-white transition-colors"
        >
          [RETURN_TO_REPOS]
        </button>
      </div>
    </div>
  </div>
</template>
