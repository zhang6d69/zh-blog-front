<script setup lang="ts">
import { useBlogStore } from '@/stores/blog'

const store = useBlogStore()
</script>

<template>
  <div class="flex flex-col h-full overflow-hidden p-3 md:p-6 gap-3 md:gap-6 relative">
    <!-- Neon Overlay -->
    <div class="cyber-neon-overlay"></div>

    <!-- Header -->
    <div class="shrink-0 animate-fade-in">
      <h1 class="font-headline text-lg md:text-xl font-bold text-primary tracking-tight">
        ~/about
      </h1>
      <p class="font-mono text-[10px] md:text-xs text-outline mt-1 tracking-widest uppercase">
        SYSTEM_INFO // IDENTITY_VERIFICATION
      </p>
    </div>

    <div class="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden animate-slide-in-left">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-6 lg:h-full">
        <!-- Left Column: Avatar + Identity Info -->
        <div class="bg-[#1c1b1b] border-l-4 border-primary p-3 md:p-5 flex flex-col gap-3 md:gap-4 relative lg:h-full lg:overflow-y-auto animate-fade-in">
          <div class="absolute inset-0 scanline-effect opacity-20"></div>
          
          <!-- Avatar Display -->
          <div class="flex items-center gap-3 relative z-10">
            <div class="w-20 h-20 md:w-24 md:h-24 border border-primary/40 bg-zinc-900 flex items-center justify-center relative overflow-hidden animate-purple-border-pulse shrink-0">
              <div class="absolute inset-0 scanline-effect opacity-40"></div>
              <img src="/images/avatar.jpg" alt="avatar" class="w-full h-[120%] object-cover object-top relative z-10 scale-x-[-1]" />
            </div>
            <div class="flex-1">
              <div class="font-headline text-sm md:text-base text-primary animate-purple-glow">{{ store.profile.identity }}</div>
              <div class="font-mono text-[9px] md:text-[10px] text-outline mt-0.5">{{ store.profile.role }}</div>
              <div class="flex items-center gap-2 mt-1">
                <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span class="font-mono text-[8px] md:text-[9px] text-green-500">{{ store.profile.status }}</span>
              </div>
            </div>
          </div>

          <!-- Level Progress -->
          <div class="relative z-10">
            <div class="flex justify-between font-mono text-[9px] md:text-[10px] mb-1">
              <span class="text-outline">LVL {{ store.profile.level }}</span>
              <span class="text-outline">{{ store.profile.exp }} / {{ store.profile.nextLevelExp }} EXP</span>
            </div>
            <div class="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-purple-600/60 to-purple-500 rounded-full transition-all duration-500 animate-bar-glow" :style="{ width: (store.profile.exp / store.profile.nextLevelExp * 100) + '%' }"></div>
            </div>
          </div>

          <!-- Identity Info -->
          <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-1 flex items-center gap-2 relative z-10">
            <span class="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span> 
            FINGERPRINT --VERBOSE
          </div>
          
          <div class="space-y-2 font-mono text-[10px] md:text-[11px] relative z-10 flex-1">
            <div class="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span class="text-outline">IDENTITY:</span>
              <span class="text-white">{{ store.profile.identity }}</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span class="text-outline">ROLE:</span>
              <span class="text-white">{{ store.profile.role }}</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span class="text-outline">ACCESS_LVL:</span>
              <span class="text-white">{{ store.profile.accessLevel }}</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span class="text-outline">LOCATION:</span>
              <span class="text-white">{{ store.profile.location }}</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span class="text-outline">WORK:</span>
              <span class="text-white">{{ store.profile.workStatus }}</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span class="text-outline">GENDER:</span>
              <span class="text-primary">MODIFIED</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span class="text-outline">AGE:</span>
              <span class="text-white">██</span>
            </div>
            <div class="pt-2 md:pt-3 relative z-10">
              <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-2 tracking-wider uppercase">
                ▸ SKILL_MATRIX
              </div>
              <div class="flex flex-wrap gap-1 md:gap-2">
                <span 
                  v-for="(skill, idx) in store.profile.skills" 
                  :key="skill"
                  class="px-1.5 py-0.5 text-[9px] md:text-[10px] font-mono border rounded-sm relative overflow-hidden group cursor-default"
                  :class="[
                    idx === 0 ? 'border-red-500/60 text-red-400 animate-red-glow' : '',
                    idx === 1 ? 'border-pink-500/60 text-pink-400 animate-pink-glow' : '',
                    idx === 2 ? 'border-cyan-500/60 text-cyan-400 animate-cyan-glow' : '',
                    idx === 3 ? 'border-blue-500/60 text-blue-400 animate-blue-glow' : '',
                    idx === 4 ? 'border-green-500/60 text-green-400 animate-green-glow' : '',
                    idx === 5 ? 'border-yellow-500/60 text-yellow-400 animate-yellow-glow' : ''
                  ]"
                >
                  <span class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                  <span class="relative z-10">{{ skill }}</span>
                </span>
              </div>
            </div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mt-3 mb-1 tracking-wider uppercase">▸ TASK</div>
            <div class="space-y-1 max-h-48 overflow-y-auto pr-4">
              <div class="flex justify-between items-center font-mono text-[12px] md:text-[13px]">
                <span class="text-primary truncate flex-1 mr-4">{{ store.profile.currentTask }}</span>
                <span class="text-cyan-400 shrink-0">▶</span>
              </div>
              <div v-for="task in store.profile.completedTasks" :key="task.name" class="flex justify-between items-center font-mono text-[12px] md:text-[13px]">
                <span class="text-outline truncate flex-1 line-through opacity-60 mr-4">{{ task.name }}</span>
                <span class="text-green-500 shrink-0">✓</span>
              </div>
              <div v-for="task in store.profile.failedTasks" :key="task.name" class="flex justify-between items-center font-mono text-[12px] md:text-[13px]">
                <span class="text-outline truncate flex-1 line-through opacity-40 mr-4">{{ task.name }}</span>
                <span :class="task.result === 'DEATH' ? 'text-red-500' : 'text-yellow-500'" class="shrink-0">✗</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Middle Column: Bio + Others -->
        <div class="flex flex-col gap-3 md:gap-4 lg:h-full lg:overflow-y-auto animate-fade-in stagger-1">
          <!-- Bio -->
          <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 relative flex-1">
            <div class="absolute inset-0 scanline-effect opacity-20"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-2 tracking-wider uppercase relative z-10">
              ▸ SYSTEM_BIO
            </div>
            <p class="font-mono text-[11px] md:text-[12px] text-outline leading-relaxed relative z-10">
              {{ store.profile.bio }}
            </p>
          </div>

          <!-- Nicknames -->
          <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 relative flex-1">
            <div class="absolute inset-0 scanline-effect opacity-20"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-2 tracking-wider uppercase relative z-10">
              ▸ KNOWN_ALIASES
            </div>
            <div class="flex flex-wrap gap-1">
              <span 
                v-for="nick in store.profile.nicknames" 
                :key="nick"
                class="px-1.5 py-0.5 text-[9px] md:text-[10px] font-mono bg-zinc-800 text-outline rounded-sm"
              >
                {{ nick }}
              </span>
            </div>
          </div>

          <!-- Motto -->
          <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 relative flex-1">
            <div class="absolute inset-0 scanline-effect opacity-20"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-2 tracking-wider uppercase relative z-10">
              ▸ PERSONAL_MOTTO
            </div>
            <p class="font-mono text-[10px] md:text-[11px] text-outline leading-relaxed italic relative z-10">
              "{{ store.profile.motto }}"
            </p>
          </div>

          <!-- Daily Status -->
          <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 relative flex-1">
            <div class="absolute inset-0 scanline-effect opacity-20"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-2 tracking-wider uppercase relative z-10">
              ▸ DAILY_STATUS
            </div>
            <div class="space-y-1.5 text-[10px] md:text-[11px] font-mono relative z-10">
              <div class="flex justify-between">
                <span class="text-outline">MOOD:</span>
                <span class="text-primary animate-pulse">{{ store.profile.mood }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-outline">COFFEE:</span>
                <div class="flex items-center gap-1">
                  <div class="w-12 h-1 bg-zinc-700 rounded-full overflow-hidden">
                    <div class="h-full bg-amber-600 rounded-full" :style="{ width: store.profile.coffeeLevel + '%' }"></div>
                  </div>
                  <span class="text-outline">{{ store.profile.coffeeLevel }}%</span>
                </div>
              </div>
              <div class="flex justify-between">
                <span class="text-outline">BUGS:</span>
                <span class="text-primary">{{ store.profile.bugCount }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-outline">996_MODE:</span>
                <span :class="store.profile['996'] ? 'text-red-500' : 'text-primary'">{{ store.profile['996'] ? 'YES' : 'NO' }}</span>
              </div>
            </div>
          </div>

          <!-- Favorite Things -->
          <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 relative flex-1">
            <div class="absolute inset-0 scanline-effect opacity-20"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-2 tracking-wider uppercase relative z-10">
              ▸ LIFE_STATS
            </div>
            <div class="space-y-1.5 text-[10px] md:text-[11px] font-mono relative z-10">
              <div class="flex justify-between">
                <span class="text-outline">FOOD:</span>
                <span class="text-outline">{{ store.profile.favoriteFood }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-outline">HAIR:</span>
                <span class="text-outline">{{ store.profile.hairStyle }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-outline">SPEED:</span>
                <span class="text-primary">{{ store.profile.internetSpeed }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Stats + Network -->
        <div class="flex flex-col gap-3 md:gap-4 lg:h-full lg:overflow-y-auto animate-fade-in stagger-2">
          <!-- Vitality Status - Enhanced -->
          <div class="bg-[#1c1b1b] border border-purple-500/40 p-3 md:p-4 relative overflow-hidden animate-purple-border-pulse flex-1">
            <div class="absolute inset-0 scanline-effect opacity-30"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-purple-400 mb-3 tracking-wider uppercase relative z-10">
              ▸ VITALITY_STATUS
            </div>
            <div class="space-y-3 relative z-10">
              <!-- HP -->
              <div class="flex items-center gap-2">
                <span class="font-mono text-[10px] md:text-[11px] text-secondary w-14">HP</span>
                <div class="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-green-600 to-green-400 rounded-full animate-bar-glow" style="color: #22c55e;" :style="{ width: '80%' }"></div>
                </div>
                <span class="font-mono text-[10px] md:text-[11px] text-green-400 w-8">80%</span>
              </div>
              <!-- STAMINA -->
              <div class="flex items-center gap-2">
                <span class="font-mono text-[10px] md:text-[11px] text-secondary w-14">STAMINA</span>
                <div class="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full animate-bar-glow" style="color: #eab308;" :style="{ width: '60%' }"></div>
                </div>
                <span class="font-mono text-[10px] md:text-[11px] text-yellow-400 w-8">60%</span>
              </div>
              <!-- REP -->
              <div class="flex items-center gap-2">
                <span class="font-mono text-[10px] md:text-[11px] text-secondary w-14">REP</span>
                <div class="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full animate-bar-glow" style="color: #a855f7;" :style="{ width: '100%' }"></div>
                </div>
                <span class="font-mono text-[10px] md:text-[11px] text-purple-400 w-8">MAX</span>
              </div>
              <!-- ARMOR -->
              <div class="flex items-center gap-2">
                <span class="font-mono text-[10px] md:text-[11px] text-secondary w-14">ARMOR</span>
                <div class="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-blue-700 to-blue-500 rounded-full animate-bar-glow" style="color: #3b82f6;" :style="{ width: '45%' }"></div>
                </div>
                <span class="font-mono text-[10px] md:text-[11px] text-blue-400 w-8">45%</span>
              </div>
              <!-- LUCK -->
              <div class="flex items-center gap-2">
                <span class="font-mono text-[10px] md:text-[11px] text-secondary w-14">LUCK</span>
                <div class="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-pink-600 to-pink-400 rounded-full animate-bar-glow" style="color: #ec4899;" :style="{ width: '72%' }"></div>
                </div>
                <span class="font-mono text-[10px] md:text-[11px] text-pink-400 w-8">72%</span>
              </div>
              <!-- INSANITY -->
              <div class="flex items-center gap-2">
                <span class="font-mono text-[10px] md:text-[11px] text-secondary w-14">INSANITY</span>
                <div class="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-red-700 to-red-500 rounded-full animate-bar-glow" style="color: #ef4444;" :style="{ width: '23%' }"></div>
                </div>
                <span class="font-mono text-[10px] md:text-[11px] text-red-400 w-8">23%</span>
              </div>
              <!-- MEMORY -->
              <div class="flex items-center gap-2">
                <span class="font-mono text-[10px] md:text-[11px] text-secondary w-14">MEMORY</span>
                <div class="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full animate-bar-glow" style="color: #06b6d4;" :style="{ width: '91%' }"></div>
                </div>
                <span class="font-mono text-[10px] md:text-[11px] text-cyan-400 w-8">91%</span>
              </div>
            </div>
          </div>

          <!-- System Stats -->
          <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 relative overflow-hidden shrink-0">
            <div class="absolute inset-0 scanline-effect opacity-20"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-3 tracking-wider uppercase relative z-10">
              ▸ SYSTEM_STATISTICS
            </div>
            <div class="grid grid-cols-2 gap-2 md:gap-3 relative z-10">
              <div class="text-center bg-zinc-900/80 border border-outline-variant/30 p-2 relative overflow-hidden">
                <div class="font-headline text-lg md:text-xl font-bold text-primary animate-purple-glow relative z-10">{{ store.totalArticles }}</div>
                <div class="font-mono text-[8px] md:text-[9px] text-outline mt-0.5 uppercase relative z-10">Articles</div>
              </div>
              <div class="text-center bg-zinc-900/80 border border-outline-variant/30 p-2 relative overflow-hidden">
                <div class="font-headline text-lg md:text-xl font-bold text-primary animate-purple-glow relative z-10">{{ store.totalProjects }}</div>
                <div class="font-mono text-[8px] md:text-[9px] text-outline mt-0.5 uppercase relative z-10">Projects</div>
              </div>
              <div class="text-center bg-zinc-900/80 border border-outline-variant/30 p-2 relative overflow-hidden">
                <div class="font-headline text-lg md:text-xl font-bold text-primary animate-purple-glow relative z-10">{{ store.activeProjects }}</div>
                <div class="font-mono text-[8px] md:text-[9px] text-outline mt-0.5 uppercase relative z-10">Active</div>
              </div>
              <div class="text-center bg-zinc-900/80 border border-outline-variant/30 p-2 relative overflow-hidden">
                <div class="font-headline text-lg md:text-xl font-bold text-primary animate-purple-glow relative z-10">99%</div>
                <div class="font-mono text-[8px] md:text-[9px] text-outline mt-0.5 uppercase relative z-10">Uptime</div>
              </div>
            </div>
          </div>

          <!-- Gear -->
          <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 relative overflow-hidden shrink-0">
            <div class="absolute inset-0 scanline-effect opacity-20"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-2 tracking-wider uppercase relative z-10">
              ▸ EQUIPPED_GEAR
            </div>
            <div class="space-y-1 relative z-10">
              <div v-for="gear in store.profile.gear" :key="gear" class="font-mono text-[10px] md:text-[11px] text-outline flex items-center gap-1.5">
                <span class="w-1 h-1 bg-primary rounded-full"></span>
                {{ gear }}
              </div>
            </div>
          </div>

          <!-- Network Endpoints -->
          <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 relative overflow-hidden shrink-0">
            <div class="absolute inset-0 scanline-effect opacity-20"></div>
            <div class="font-mono text-[9px] md:text-[10px] text-secondary mb-2 md:mb-3 tracking-wider uppercase relative z-10">
              ▸ NETWORK_ENDPOINTS
            </div>
            <div class="flex flex-wrap gap-3 relative z-10">
              <div class="relative group cursor-not-allowed">
                <div class="flex items-center gap-1.5 font-mono text-[10px] md:text-[11px] text-outline/50">
                  <span class="material-symbols-outlined text-xs">hide_source</span>
                  GITHUB
                </div>
                <div class="absolute -top-8 left-0 bg-zinc-900 border border-primary/50 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">
                  <span class="font-mono text-[9px] text-primary">⚠ ACCESS_DENIED</span>
                </div>
              </div>
              <div class="relative group cursor-not-allowed">
                <div class="flex items-center gap-1.5 font-mono text-[10px] md:text-[11px] text-outline/50">
                  <span class="material-symbols-outlined text-xs">hide_source</span>
                  EMAIL
                </div>
                <div class="absolute -top-8 left-0 bg-zinc-900 border border-primary/50 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">
                  <span class="font-mono text-[9px] text-primary">⚠ ACCESS_DENIED</span>
                </div>
              </div>
              <div class="relative group cursor-not-allowed">
                <div class="flex items-center gap-1.5 font-mono text-[10px] md:text-[11px] text-outline/50">
                  <span class="material-symbols-outlined text-xs">hide_source</span>
                  TWITTER
                </div>
                <div class="absolute -top-8 left-0 bg-zinc-900 border border-primary/50 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">
                  <span class="font-mono text-[9px] text-primary">⚠ ACCESS_DENIED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
