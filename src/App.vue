<script setup>
import { ref } from 'vue'
import AskStage from './components/AskStage.vue'
import CalendarStage from './components/CalendarStage.vue'
import ConfirmedStage from './components/ConfirmedStage.vue'

const stage = ref('ask') // 'ask' | 'calendar' | 'confirmed'
const chosen = ref({ date: '', time: '' })

function handleConfirm(payload) {
  chosen.value = payload
  stage.value = 'confirmed'
}
</script>

<template>
  <main class="min-h-screen w-full flex items-center justify-center p-4">
    <AskStage v-if="stage === 'ask'" @yes="stage = 'calendar'" />
    <CalendarStage v-else-if="stage === 'calendar'" @confirm="handleConfirm" />
    <ConfirmedStage v-else :date="chosen.date" :time="chosen.time" />
  </main>
</template>
