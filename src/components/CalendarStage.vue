<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['confirm'])

const selectedDate = ref(null) // { day, monthLabel, monthIndex, year }
const selectedTime = ref('19:00')

const weekdayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

const now = new Date()
const year = now.getFullYear()
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

function buildMonth(monthIndex, label) {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const firstWeekday = new Date(year, monthIndex, 1).getDay()
  const days = []

  for (let i = 0; i < firstWeekday; i++) days.push(null)

  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, monthIndex, d)
    days.push({
      day: d,
      monthIndex,
      monthLabel: label,
      year,
      isPast: dateObj < today,
    })
  }

  return { label, monthIndex, days }
}

// Only the two upcoming months: July and August
const months = ref([buildMonth(6, 'July'), buildMonth(7, 'August')])

function pickDay(dayObj) {
  if (!dayObj || dayObj.isPast) return
  selectedDate.value = {
    day: dayObj.day,
    monthLabel: dayObj.monthLabel,
    monthIndex: dayObj.monthIndex,
    year: dayObj.year,
  }
}

function isSelected(dayObj) {
  if (!dayObj || !selectedDate.value) return false
  return dayObj.day === selectedDate.value.day && dayObj.monthIndex === selectedDate.value.monthIndex
}

function prettyTime(t) {
  if (!t) return ''
  const [h, m] = t.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = ((h + 11) % 12) + 1
  return `${hour12}:${m.toString().padStart(2, '0')} ${period}`
}

const prettyDate = computed(() => {
  if (!selectedDate.value) return ''
  return `${selectedDate.value.monthLabel} ${selectedDate.value.day}, ${selectedDate.value.year}`
})

const canConfirm = computed(() => !!selectedDate.value && !!selectedTime.value)

function confirm() {
  if (!canConfirm.value) return
  emit('confirm', { date: prettyDate.value, time: prettyTime(selectedTime.value) })
}
</script>

<template>
  <div class="w-full max-w-2xl mx-auto">
    <div class="card bg-white/90 backdrop-blur rounded-[2rem] px-6 py-10 sm:px-12 sm:py-12">
      <h2 class="font-display text-2xl sm:text-3xl text-rose-dark text-center mb-1">
        Perfect. When shall it be? 🌸
      </h2>
      <p class="text-center text-plum/70 text-sm mb-8">Pick a day sometime this July or August</p>

      <div class="grid sm:grid-cols-2 gap-8 mb-8">
        <div v-for="month in months" :key="month.label">
          <h3 class="text-center font-semibold text-rose-dark mb-3">{{ month.label }}</h3>
          <div class="grid grid-cols-7 gap-1 text-center text-[10px] text-plum/60 mb-1">
            <div v-for="(w, i) in weekdayLabels" :key="i">{{ w }}</div>
          </div>
          <div class="grid grid-cols-7 gap-1">
            <template v-for="(d, i) in month.days" :key="i">
              <div v-if="!d"></div>
              <button
                v-else
                type="button"
                :disabled="d.isPast"
                class="day-btn aspect-square text-xs sm:text-sm rounded-full flex items-center justify-center transition-colors"
                :class="
                  isSelected(d)
                    ? 'bg-rose text-white font-semibold glow-ring'
                    : 'text-plum hover:bg-pink-100'
                "
                @click="pickDay(d)"
              >
                {{ d.day }}
              </button>
            </template>
          </div>
        </div>
      </div>

      <div class="flex flex-col items-center gap-4 mb-8">
        <label class="text-sm text-plum font-medium">Pick a time</label>
        <input
          v-model="selectedTime"
          type="time"
          class="border-2 border-pink-200 focus:border-rose outline-none rounded-full px-5 py-2 text-rose-dark font-medium"
        />
      </div>

      <div class="text-center">
        <button
          type="button"
          :disabled="!canConfirm"
          class="bg-rose disabled:opacity-30 disabled:cursor-not-allowed hover:enabled:bg-[#ff6ba0] text-white font-semibold px-10 py-3 rounded-full shadow-lg shadow-pink-300/60 transition"
          @click="confirm"
        >
          Lock it in 💞
        </button>
        <p v-if="selectedDate" class="mt-4 text-sm text-plum/80">
          {{ prettyDate }} at {{ prettyTime(selectedTime) }}
        </p>
      </div>
    </div>
  </div>
</template>
