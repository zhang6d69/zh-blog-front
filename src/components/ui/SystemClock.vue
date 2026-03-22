<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const time = ref('00:00:00')
const date = ref('2024.01.01')

const updateTime = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  date.value = `${year}.${month}.${day}`
  time.value = `${hours}:${minutes}:${seconds}`
}

let interval: number | undefined

onMounted(() => {
  updateTime()
  interval = window.setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})

const getDigitPattern = (digit: string) => {
  const patterns: Record<string, number[][]> = {
    '0': [[1,1,1],[1,0,1],[1,0,1],[1,0,1],[1,1,1]],
    '1': [[0,1,0],[1,1,0],[0,1,0],[0,1,0],[1,1,1]],
    '2': [[1,1,1],[0,0,1],[1,1,1],[1,0,0],[1,1,1]],
    '3': [[1,1,1],[0,0,1],[1,1,1],[0,0,1],[1,1,1]],
    '4': [[1,0,1],[1,0,1],[1,1,1],[0,0,1],[0,0,1]],
    '5': [[1,1,1],[1,0,0],[1,1,1],[0,0,1],[1,1,1]],
    '6': [[1,1,1],[1,0,0],[1,1,1],[1,0,1],[1,1,1]],
    '7': [[1,1,1],[0,0,1],[0,0,1],[0,0,1],[0,0,1]],
    '8': [[1,1,1],[1,0,1],[1,1,1],[1,0,1],[1,1,1]],
    '9': [[1,1,1],[1,0,1],[1,1,1],[0,0,1],[1,1,1]],
    ':': [[0],[1],[0],[1],[0]],
    '.': [[0],[0],[0],[0],[1]]
  }
  return patterns[digit] || patterns['0']
}
</script>

<template>
  <div class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 w-full flex flex-col items-center">
    <div class="font-mono text-xs md:text-sm text-green-400 font-bold tracking-widest mb-2 md:mb-3">$ date --time</div>
    <div class="font-mono text-xs md:text-sm text-white/80 mb-2 tracking-wider animate-soft-glow">{{ date }}</div>
    <div class="flex gap-1 md:gap-2 justify-center">
      <template v-for="(char, idx) in time" :key="'time-'+idx">
        <div v-if="char === ':'" class="flex flex-col gap-1 md:gap-2 justify-center px-0.5">
          <div class="w-1 md:w-1.5 h-1 md:h-1.5 bg-primary animate-soft-glow"></div>
          <div class="w-1 md:w-1.5 h-1 md:h-1.5 bg-primary animate-soft-glow"></div>
        </div>
        <div v-else class="grid grid-cols-3 gap-px md:gap-0.5">
          <template v-for="(row, rowIdx) in getDigitPattern(char)" :key="rowIdx">
            <div 
              v-for="(cell, cellIdx) in row" 
              :key="cellIdx"
              :class="cell ? 'bg-primary animate-soft-glow' : 'border border-primary/20'"
              class="w-1.5 md:w-2 h-1.5 md:h-2"
            ></div>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>
