<script setup lang="ts">
// Generated from registry/gantt-chart/gantt-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan as bars over time, tied together by arrows. Drag a bar to move it, an edge to stretch it, and whatever waits for it moves along.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGanttChart, type GanttTask, type GanttScale, type GanttEdit } from '@uispace/core/gantt-chart'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

const props = defineProps<{ tasks: GanttTask[]; scale?: GanttScale; today?: string; label?: string }>()
const emit = defineEmits<{ tasksChange: [event: { tasks: GanttTask[]; task: GanttTask; change: GanttEdit; moved: string[] }]; pick: [event: { task: GanttTask }]; scaleChange: [event: { scale: GanttScale }] }>()

const controller = createGanttChart({
  tasks: props.tasks,
  scale: props.scale,
  today: props.today,
  label: props.label,
  onTasksChange: (event) => emit('tasksChange', event),
  onPick: (event) => emit('pick', event),
  onScaleChange: (event) => emit('scaleChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.tasks, (value) => controller.setTasks(value))
watch(() => props.scale, (value) => controller.setScale(value))
watch(() => props.today, (value) => controller.setToday(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'gantt-chart', controller: controller, agent: {'actions':{'zoom':'Show days, weeks or months: pass \'day\', \'week\' or \'month\'.','pick':'Pick a task: pass its id.','fold':'Fold or unfold a group: pass its name.','moveBy':'Move a task: pass its id and a number of days. What waits for it moves along.','stretchBy':'Make a task longer or shorter: pass its id and a number of days.','tie':'Make a task wait for another, or stop waiting: pass its id and the other’s.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="gantt-chart" data-us="" ref="root" :aria-label="state.label" :data-dragging="state.dragging" :data-scale="state.scale">
    <header data-slot="gantt-chart-bar-top">
      <h3>{{ state.label }}</h3>
      <span>{{ state.range }}</span>
      <SegmentedControl data-part="gantt-chart-scales" aria-label="Scale" :value="state.scale" @value-change="($value: any) => controller.zoom($value)">
        <SegmentedControlIndicator></SegmentedControlIndicator>
        <SegmentedControlItem v-for="s in state.scales" :key="s.id" :value="s.id">{{ s.label }}</SegmentedControlItem>
      </SegmentedControl>
    </header>
    <div data-slot="gantt-chart-view" :style="{ '--wide': state.wide, '--tall': state.tall, '--unit': state.unit, '--rest': state.weekend }">
      <div data-slot="gantt-chart-corner" aria-hidden="true">Task</div>
      <div data-slot="gantt-chart-dates" aria-hidden="true">
        <b v-for="m in state.months" :key="m.id" :style="{ '--x': m.x, '--w': m.w }"><span>{{ m.label }}</span></b>
        <span v-for="t in state.ticks" :key="t.id" data-slot="gantt-chart-date" :data-rest="t.rest ? '' : undefined" :data-today="t.today ? '' : undefined" :style="{ '--x': t.x, '--w': t.w }"><small v-if="t.sub">{{ t.sub }}</small><i>{{ t.label }}</i></span>
      </div>
      <div data-slot="gantt-chart-names">
        <div v-for="r in state.rows" :key="r.id" data-slot="gantt-chart-name" :data-group="r.group ? '' : undefined" :data-picked="r.picked ? '' : undefined" :style="{ '--y': r.y, '--h': r.h, '--c': r.color }">
          <template v-if="r.group">
            <button type="button" data-slot="gantt-chart-fold" :aria-expanded="r.open ? 'true' : 'false'" @click="controller.fold(r.label)">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"></path></svg>
              <span>{{ r.label }}</span>
              <small>{{ r.sub }}</small>
            </button>
          </template>
          <template v-else>
            <button type="button" data-slot="gantt-chart-open" @click="controller.pick(r.id)">
              <img v-if="r.image" alt="" decoding="async" :src="r.image" />
              <span>{{ r.label }}</span>
            </button>
          </template>
        </div>
      </div>
      <div data-slot="gantt-chart-plot">
        <span v-if="state.today" data-slot="gantt-chart-today" aria-hidden="true" :style="{ '--x': state.today }"></span>
        <svg data-slot="gantt-chart-links" aria-hidden="true">
          <g v-for="l in state.links" :key="l.id" :data-lit="l.lit ? '' : undefined" :data-dim="l.dim ? '' : undefined"><path :d="l.d"></path><path data-tip="" :d="l.tip"></path></g>
          <path v-if="state.wire" data-wire="" :d="state.wire"></path>
        </svg>
        <div v-for="b in state.bars" :key="b.id" data-slot="gantt-chart-bar" :data-id="b.id" :data-picked="b.picked ? '' : undefined" :data-dragging="b.dragging ? '' : undefined" :data-aim="b.aim ? '' : undefined" :data-milestone="b.milestone ? '' : undefined" :data-inside="b.inside ? '' : undefined" :style="{ '--c': b.color, '--x': b.x, '--y': b.y, '--w': b.w, '--done': b.done }">
          <button type="button" data-slot="gantt-chart-press" :aria-label="b.aria" :aria-pressed="b.picked ? 'true' : 'false'">
            <span data-slot="gantt-chart-done" aria-hidden="true"></span>
            <span data-slot="gantt-chart-label">{{ b.label }}</span>
          </button>
          <span data-grab="start" aria-hidden="true"></span>
          <span data-grab="end" aria-hidden="true"></span>
          <span data-grab="link" aria-hidden="true"></span>
        </div>
      </div>
    </div>
    <p data-slot="sr-only" aria-live="polite">{{ state.said }}</p>
  </section>
</template>
