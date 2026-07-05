<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  date: { type: String, required: true },
  time: { type: String, required: true },
})

const hearts = ref([])
const emojiSet = ['💖', '💕', '🌸', '💗', '✨', '🩷']
let heartId = 0

function spawnHeart() {
  const id = heartId++
  const left = Math.random() * 100
  const duration = 3 + Math.random() * 2.5
  const size = 16 + Math.random() * 22
  const emoji = emojiSet[Math.floor(Math.random() * emojiSet.length)]

  hearts.value.push({ id, left, duration, size, emoji })

  setTimeout(() => {
    hearts.value = hearts.value.filter((h) => h.id !== id)
  }, duration * 1000 + 200)
}

onMounted(() => {
  for (let i = 0; i < 40; i++) {
    setTimeout(() => spawnHeart(), i * 90)
  }
})
</script>

<template>
  <div class="w-full max-w-xl mx-auto">
    <div class="card bg-white/90 backdrop-blur rounded-[2rem] px-8 py-14 text-center">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="font-display text-3xl sm:text-4xl text-rose-dark mb-3">She said yes!</h2>
      <p class="text-plum text-lg mb-1">{{ date }} &middot; {{ time }}</p>
      <p class="text-plum/70 text-sm mt-4">Nuko Nuko Igikobwa cyizaaaaaa Nunu 💗</p>
    </div>

    <div v-for="h in hearts" :key="h.id" class="fixed top-full pointer-events-none animate-floatUp z-50" :style="{
      left: `${h.left}%`,
      fontSize: `${h.size}px`,
      animationDuration: `${h.duration}s`,
    }">
      {{ h.emoji }}
    </div>
  </div>
</template>
