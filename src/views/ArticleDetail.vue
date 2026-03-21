<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBlogStore } from '@/stores/blog'
import { marked } from 'marked'
import hljs from 'highlight.js'

const route = useRoute()
const router = useRouter()
const store = useBlogStore()

const renderer = new marked.Renderer()
renderer.code = function({ text, lang }: { text: string; lang?: string }) {
  const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext'
  const highlighted = hljs.highlight(text, { language }).value
  return `<pre class="hljs"><code class="language-${language}">${highlighted}</code></pre>`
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
  return marked(article.value.content) as string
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
  background: #1c1b1b !important;
  border: 1px solid rgba(71, 71, 71, 0.2);
  border-radius: 0;
  padding: 1rem;
  overflow-x: auto;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  line-height: 1.5;
}

.hljs code {
  background: transparent;
  padding: 0;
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
      
      <div class="flex-1 overflow-y-auto p-3 md:p-6">
        <div class="max-w-3xl">
          <div class="prose prose-invert prose-sm max-w-none
            prose-headings:font-mono prose-headings:text-primary
            prose-h1:text-xl prose-h1:md:text-2xl prose-h1:mt-6 prose-h1:mb-4
            prose-h2:text-lg prose-h2:md:text-xl prose-h2:mt-5 prose-h2:mb-3
            prose-h3:text-base prose-h3:md:text-lg prose-h3:mt-4 prose-h3:mb-2
            prose-p:text-secondary prose-p:leading-relaxed
            prose-code:text-green-400 prose-code:bg-surface-container-high prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
            prose-pre:bg-surface-container-high prose-pre:border prose-pre:border-outline-variant/20
            prose-blockquote:border-l-green-400 prose-blockquote:text-secondary prose-blockquote:italic
            prose-ul:text-secondary prose-ol:text-secondary
            prose-li:marker:text-outline
            prose-a:text-green-400 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white prose-em:text-secondary
            prose-hr:border-outline-variant/30
          ">
            <div v-html="renderedContent" />
          </div>
        </div>
      </div>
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
