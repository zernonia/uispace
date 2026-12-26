<script setup lang="ts">
// Generated from registry/schedule-editor/schedule-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick when something repeats in plain choices, read it back as a sentence, and get the cron rule. Shows the next runs too.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createScheduleEditor } from '@uispace/core/schedule-editor'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

const props = defineProps<{ value?: string; label?: string; runs?: number; from?: string }>()
const emit = defineEmits<{ valueChange: [event: { value: string; text: string }] }>()

const controller = createScheduleEditor({
  value: props.value,
  label: props.label,
  runs: props.runs,
  from: props.from,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.runs, (value) => controller.setRuns(value))
watch(() => props.from, (value) => controller.setFrom(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'schedule-editor', controller: controller, agent: {'actions':{'repeat':'How often it runs: pass \'hour\', \'day\', \'week\' or \'month\'.','day':'Add or drop a weekday: pass 0 (Sunday) to 6 (Saturday).','at':'The time of day: pass \'HH:MM\'.','minutePast':'For hourly runs, the minute past the hour: pass 0 to 59.','onDate':'For monthly runs, the day of the month: pass 1 to 31.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="schedule-editor" role="group" data-us="" ref="root" :aria-label="state.label">
    <div data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">Every</span>
      <SegmentedControl data-part="schedule-editor-every" aria-label="Repeat every" :value="state.every" @value-change="($value: any) => controller.repeat($value)">
        <SegmentedControlIndicator></SegmentedControlIndicator>
        <SegmentedControlItem v-for="x in state.choices" :key="x.id" :value="x.id">{{ x.label }}</SegmentedControlItem>
      </SegmentedControl>
    </div>
    <div v-if="state.showDays" data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">On</span>
      <div data-slot="schedule-editor-days" role="group" aria-label="Days">
        <button v-for="d in state.days" :key="d.id" type="button" data-slot="schedule-editor-day" :aria-label="d.name" :aria-pressed="d.on ? 'true' : 'false'" @click="controller.day(d.id)">{{ d.short }}</button>
      </div>
    </div>
    <div v-if="state.showDate" data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">On day</span>
      <input data-slot="schedule-editor-field" data-field="date" type="number" min="1" max="31" aria-label="Day of the month" />
      <small v-if="state.late">Shorter months are skipped.</small>
    </div>
    <div v-if="state.showTime" data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">At</span>
      <input data-slot="schedule-editor-field" data-field="time" type="time" aria-label="Time" />
    </div>
    <div v-if="state.showMinute" data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">At</span>
      <input data-slot="schedule-editor-field" data-field="minute" type="number" min="0" max="59" aria-label="Minutes past the hour" />
      <small>minutes past the hour</small>
    </div>
    <footer data-slot="schedule-editor-foot">
      <p data-slot="schedule-editor-text" aria-live="polite">{{ state.text }}</p>
      <code data-slot="schedule-editor-rule">{{ state.rule }}</code>
      <ol data-slot="schedule-editor-runs" aria-label="Next runs">
        <li v-for="r in state.runs" :key="r.id" :style="{ '--i': r.i }"><span>{{ r.day }}</span><b>{{ r.time }}</b></li>
      </ol>
    </footer>
  </section>
</template>
