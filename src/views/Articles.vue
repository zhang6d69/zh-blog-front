<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogStore } from '@/stores/blog'

const router = useRouter()
const store = useBlogStore()

const selectedCategory = ref<string>('ALL')
const searchQuery = ref('')

const categories = computed(() => {
  const cats = new Set(store.articles.map(a => a.category))
  return ['ALL', ...Array.from(cats)]
})

const filteredArticles = computed(() => {
  let result = store.articles
  
  if (selectedCategory.value !== 'ALL') {
    result = result.filter(a => a.category === selectedCategory.value)
  }
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(a => 
      a.title.toLowerCase().includes(query) ||
      a.excerpt.toLowerCase().includes(query) ||
      a.tags.some(t => t.toLowerCase().includes(query))
    )
  }
  
  return result
})

const getPermission = (article: typeof store.articles[0]) => {
  const read = 'r'
  const write = article.category === 'TECH' ? 'w' : '-'
  const exec = article.tags.length > 3 ? 'x' : '-'
  return `-${read}${write}${exec}------`
}

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    'TECH': 'text-cyan-400 bg-cyan-400/10',
    'LIFE': 'text-pink-400 bg-pink-400/10',
    'THINK': 'text-purple-400 bg-purple-400/10',
    'DEFAULT': 'text-primary bg-surface-container-high'
  }
  return colors[category] || colors['DEFAULT']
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

const navigateTo = (slug: string) => {
  router.push(`/article/${slug}`)
}
</script>

<template>
  <div class="flex flex-col h-full overflow-hidden p-3 md:p-6 gap-3 md:gap-6">
    <div class="shrink-0 animate-fade-in">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
        <div>
          <h1 class="font-headline text-lg md:text-xl font-bold text-white tracking-tight">~/posts</h1>
          <p class="font-mono text-[10px] md:text-xs text-outline mt-1 tracking-widest uppercase">
            TOTAL: {{ filteredArticles.length }} ENTRIES // FILTER: {{ selectedCategory }}
          </p>
        </div>
        <div class="flex items-center gap-3 md:gap-4">
          <div class="flex items-center border border-outline-variant/30 px-2 md:px-3 py-1 md:py-1.5 bg-zinc-900/50 flex-1 md:flex-none">
            <span class="material-symbols-outlined text-[12px] md:text-[14px] text-outline mr-2">search</span>
            <input 
              v-model="searchQuery"
              class="bg-transparent border-none outline-none focus:ring-0 text-[10px] md:text-[11px] font-mono text-white placeholder:text-outline/50 w-full md:w-40" 
              placeholder="GREP_PATTERN..." 
              type="text"
            />
          </div>
        </div>
      </div>
      
      <div class="flex flex-wrap gap-1.5 md:gap-2 mt-3 md:mt-4">
        <button 
          v-for="cat in categories" 
          :key="cat"
          @click="selectedCategory = cat"
          :class="[
            selectedCategory === cat 
              ? 'bg-white text-black' 
              : 'bg-zinc-800 text-secondary hover:bg-zinc-700 hover:text-white',
            'px-1.5 md:px-2 py-0.5 font-mono text-[10px] md:text-xs uppercase tracking-wider transition-colors'
          ]"
        >
          [{{ cat }}]
        </button>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto">
      <div class="grid gap-3 md:gap-4">
        <div
          v-for="(article, index) in filteredArticles"
          :key="article.id"
          class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-5 hover:border-primary/40 transition-colors group cursor-pointer animate-fade-in-soft"
          :style="{ animationDelay: `${index * 0.03}s` }"
          @click="navigateTo(article.slug)"
          @keydown.enter="navigateTo(article.slug)"
          tabindex="0"
          role="button"
        >
          <div class="flex flex-col gap-2">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0 flex-1">
                <span class="font-mono text-xs md:text-sm text-outline shrink-0">{{ String(index).padStart(2, '0') }}</span>
                <h2 class="font-mono text-sm md:text-base text-white tracking-tight truncate group-hover:text-green-400 transition-colors">
                  {{ article.title }}
                </h2>
              </div>
              <span class="font-mono text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 shrink-0" :class="getCategoryColor(article.category)">{{ article.category }}</span>
            </div>
            
            <p class="font-mono text-xs md:text-sm text-outline leading-relaxed line-clamp-2">
              {{ article.excerpt }}
            </p>
            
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
                <span class="hidden sm:inline">{{ getPermission(article) }}</span>
                <span>{{ article.date }}</span>
                <span class="hidden sm:inline">{{ article.size }}</span>
                <span class="hidden md:inline">{{ article.readTime }}MIN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
