<script setup lang="ts">
// Generated from registry/sunburst-chart/sunburst-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A hierarchy as rings that sweep open: pointing at a segment lights its path to the centre and shows its share, and a segment with children opens to fill the circle while the rest morph away.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSunburstChart, type SunburstNode } from '@uispace/core/sunburst-chart'

const props = defineProps<{ data: SunburstNode[]; label?: string; format?: Intl.NumberFormatOptions }>()

const controller = createSunburstChart({
  data: props.data,
  label: props.label,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sunburst-chart', controller: controller, agent: {'actions':{'highlight':'Light a segment’s path: pass its id, or \'\' to clear.','open':'Open a segment that has children: pass its id.','back':'Go one level back out.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="sunburst-chart" data-us="" ref="root" :data-focused="state.focused ? '' : undefined">
    <div data-slot="sunburst-chart-plot" role="group" :aria-label="state.summary">
      <svg data-slot="sunburst-chart-svg" viewBox="0 0 200 200" aria-hidden="true" @pointerleave="controller.highlight('')">
        <path v-for="g in state.segments" :key="g.id" data-slot="sunburst-chart-segment" aria-hidden="true" :d="g.d" :data-depth="g.depth" :data-open="g.open ? '' : undefined" :data-lit="g.lit ? '' : undefined" :data-dim="g.dim ? '' : undefined" @pointerenter="controller.highlight(g.id)" @click="controller.open(g.id)" :style="{ '--c': g.color }"></path>
      </svg>
      <button type="button" data-slot="sunburst-chart-center" :disabled="!state.focused" @click="controller.back()">
        <span v-if="state.focused" data-slot="sr-only">Back out of {{ state.crumbs }}: </span>
        <small>{{ state.center.label }}</small>
        <b>{{ state.center.value }}</b>
        <span v-if="state.center.share">{{ state.center.share }}</span>
      </button>
    </div>
    <div data-slot="sunburst-chart-side">
      <p data-slot="sunburst-chart-crumbs" aria-live="polite">{{ state.crumbs }}</p>
      <ul data-slot="sunburst-chart-legend">
        <li v-for="l in state.legend" :key="l.id">
          <button type="button" data-slot="sunburst-chart-entry" :data-lit="l.lit ? '' : undefined" :aria-disabled="l.open ? undefined : 'true'" @pointerenter="controller.highlight(l.id)" @pointerleave="controller.highlight('')" @focus="controller.highlight(l.id)" @blur="controller.highlight('')" @click="controller.open(l.id)" :style="{ '--c': l.color }">
            <i aria-hidden="true"></i>
            <span>{{ l.label }}</span>
            <b>{{ l.share }}</b>
          </button>
        </li>
      </ul>
    </div>
  </figure>
</template>
