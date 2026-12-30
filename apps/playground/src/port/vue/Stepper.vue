<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { clamp, holding, keyed } from '../stepper-core'

const { value, defaultValue = 0, min = 0, max = 10, step = 1, label, buttons = true } = defineProps<{
  value?: number; defaultValue?: number; min?: number; max?: number; step?: number; label: string
  /** Show the − and + buttons. On unless you say no. */
  buttons?: boolean
}>()
const emit = defineEmits<{ change: [value: number] }>()

const inner = ref(defaultValue)
const shown = computed(() => value ?? inner.value)
function go(to: number) {
  const next = clamp(to, { min, max })
  if (next === shown.value) return
  inner.value = next
  emit('change', next)
}
const less = holding(() => go(shown.value - step)), more = holding(() => go(shown.value + step))
onUnmounted(() => { less.stop(); more.stop() })
function keys(e: KeyboardEvent) {
  const to = keyed(e.key, { shown: shown.value, min, max, step })
  if (to === undefined) return
  e.preventDefault()
  go(to)
}
</script>

<template>
  <div class="stepper">
    <button v-if="buttons" type="button" tabindex="-1" :aria-label="`Less, ${label}`" :aria-disabled="shown <= min" @pointerdown="less.start" @pointerup="less.stop" @pointerleave="less.stop" @pointercancel="less.stop" @click="$event.detail === 0 && go(shown - step)">−</button>
    <span role="spinbutton" tabindex="0" :aria-label="label" :aria-valuenow="shown" :aria-valuemin="min" :aria-valuemax="max" @keydown="keys">{{ shown }}</span>
    <button v-if="buttons" type="button" tabindex="-1" :aria-label="`More, ${label}`" :aria-disabled="shown >= max" @pointerdown="more.start" @pointerup="more.stop" @pointerleave="more.stop" @pointercancel="more.stop" @click="$event.detail === 0 && go(shown + step)">+</button>
  </div>
</template>
