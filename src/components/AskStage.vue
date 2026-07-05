<script setup>
import { ref } from 'vue'

const emit = defineEmits(['yes'])

const containerRef = ref(null)
const noBtnRef = ref(null)
const dodgeCount = ref(0)
const yesScale = ref(1)
const noStyle = ref({})

// How close the cursor can get before the button runs. Raise this
// to make it flee sooner (feels more "impossible" to catch).
const TRIGGER_RADIUS = 70

// How far away (in px) the new spot must be from the cursor.
// This is the real "jump distance" control - raise it for bigger leaps.
const MIN_ESCAPE_DISTANCE = 180

function dodge(cursorX, cursorY) {
  const container = containerRef.value
  if (!container) return

  const rect = container.getBoundingClientRect()
  const btnW = 120
  const btnH = 56
  const maxLeft = Math.max(rect.width - btnW, 20)
  const maxTop = Math.max(rect.height - btnH, 20)

  let newLeft = Math.random() * maxLeft
  let newTop = Math.random() * maxTop

  // If we know where the cursor is, keep re-rolling until the new spot
  // is at least MIN_ESCAPE_DISTANCE away from it (falls back after a
  // few tries in case the container is too small to satisfy it).
  if (cursorX != null && cursorY != null) {
    let attempts = 0
    while (
      Math.hypot(newLeft - cursorX, newTop - cursorY) < MIN_ESCAPE_DISTANCE &&
      attempts < 12
    ) {
      newLeft = Math.random() * maxLeft
      newTop = Math.random() * maxTop
      attempts++
    }
  }

  noStyle.value = {
    position: 'absolute',
    left: `${newLeft}px`,
    top: `${newTop}px`,
  }

  dodgeCount.value++
  yesScale.value = Math.min(1 + dodgeCount.value * 0.06, 1.6)
}

// Fires continuously as the mouse moves over the play area. Jumps the
// button away the moment the cursor gets within TRIGGER_RADIUS of it,
// well before the pointer can actually land on it.
function handlePointerMove(event) {
  const btn = noBtnRef.value
  const container = containerRef.value
  if (!btn || !container) return

  const containerRect = container.getBoundingClientRect()
  const btnRect = btn.getBoundingClientRect()

  const cursorX = event.clientX - containerRect.left
  const cursorY = event.clientY - containerRect.top
  const btnCenterX = btnRect.left - containerRect.left + btnRect.width / 2
  const btnCenterY = btnRect.top - containerRect.top + btnRect.height / 2

  const distance = Math.hypot(cursorX - btnCenterX, cursorY - btnCenterY)
  if (distance < TRIGGER_RADIUS) {
    dodge(cursorX, cursorY)
  }
}

function handleTouch(event) {
  const touch = event.touches[0]
  const container = containerRef.value
  if (!touch || !container) return
  const rect = container.getBoundingClientRect()
  dodge(touch.clientX - rect.left, touch.clientY - rect.top)
}
</script>

<template>
  <div class="w-full max-w-xl mx-auto">
    <div
      class="card bg-white/90 backdrop-blur rounded-[2rem] px-8 py-12 sm:px-14 sm:py-16 text-center relative overflow-hidden">
      <div class="text-5xl mb-4 animate-pulseHeart">💌</div>
      <h1 class="font-display text-3xl sm:text-4xl text-rose-dark leading-tight mb-3">
        Dear My Crushiee Nusaiba, would you go on a date with me?
      </h1>
      <p class="text-plum/80 mb-10 text-sm sm:text-base">
        Just one tap away from finding out&hellip;
      </p>

      <div ref="containerRef" class="relative h-64 sm:h-56 w-full" @mousemove="handlePointerMove"
        @touchmove.prevent="handleTouch">
        <button type="button" :style="{ transform: `scale(${yesScale})` }"
          class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:static sm:translate-x-0 sm:translate-y-0 bg-rose hover:bg-[#ff6ba0] text-white font-semibold px-8 py-3 rounded-full shadow-lg shadow-pink-300/60 transition-transform duration-200"
          @click="emit('yes')">
          Yes 💗
        </button>

        <button ref="noBtnRef" type="button" :style="noStyle"
          class="no-btn bg-white border-2 border-rose text-rose font-semibold px-6 py-3 rounded-full sm:ml-4"
          :class="dodgeCount === 0 ? 'sm:static' : ''" @touchstart.prevent="handleTouch" @click="dodge()">
          No
        </button>
      </div>

      <p v-if="dodgeCount > 3" class="mt-8 text-xs text-rose-dark/60 italic">
        ({{ dodgeCount }} attempts to say no, all failed 😌)
      </p>
    </div>
  </div>
</template>
