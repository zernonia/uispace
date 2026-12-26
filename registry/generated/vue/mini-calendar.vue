<script setup lang="ts">
// Generated from registry/mini-calendar/mini-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A week strip: step a week at a time with the days sliding across, pick a day; today is marked.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMiniCalendar } from '@uispace/core/mini-calendar'

const props = defineProps<{ value?: string; locale?: string }>()
const emit = defineEmits<{ valueChange: [event: { value: string }] }>()

const controller = createMiniCalendar({
  value: props.value,
  locale: props.locale,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.locale, (value) => controller.setLocale(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'mini-calendar', controller: controller, agent: {'actions':{'previous':'Go back a week.','next':'Go forward a week.','today':'Jump to today.','select':'Pick a day: pass the date as YYYY-MM-DD.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="mini-calendar" data-us="" ref="root">
    <div data-slot="mini-calendar-head">
      <span data-slot="mini-calendar-month" aria-live="polite">{{ state.month }}</span>
      <div data-slot="mini-calendar-nav">
        <button type="button" data-slot="mini-calendar-prev" aria-label="Previous week" @click="controller.previous()">‹</button>
        <button type="button" data-slot="mini-calendar-today" @click="controller.today()">Today</button>
        <button type="button" data-slot="mini-calendar-next" aria-label="Next week" @click="controller.next()">›</button>
      </div>
    </div>
    <div data-slot="mini-calendar-days">
      <button v-for="day in state.days" :key="day.iso" type="button" data-slot="mini-calendar-day" :data-iso="day.iso" :aria-pressed="day.selected ? 'true' : 'false'" :data-today="day.today ? '' : undefined" @click="controller.select(day.iso)">
        <span data-slot="mini-calendar-weekday" aria-hidden="true">{{ day.weekday }}</span>
        <span data-slot="mini-calendar-date" aria-hidden="true">{{ day.day }}</span>
        <span data-slot="sr-only">{{ day.label }}</span>
      </button>
    </div>
  </div>
</template>
