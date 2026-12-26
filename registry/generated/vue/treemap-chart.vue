<script setup lang="ts">
// Generated from registry/treemap-chart/treemap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Rectangles sized by value in a squarified layout: a tile with children opens into them as the tiles fly to their new places, a breadcrumb leads back up, and the tile under the pointer shows its share.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTreemapChart, type TreemapNode } from '@uispace/core/treemap-chart'

const props = defineProps<{ data: TreemapNode[]; label?: string; format?: Intl.NumberFormatOptions }>()

const controller = createTreemapChart({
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
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'treemap-chart', controller: controller, agent: {'actions':{'open':'Open a tile that has children by its index.','up':'Go back up to a depth; 0 is the root.','highlight':'Light one tile by its index; -1 clears it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="treemap-chart" data-us="" ref="root" :data-shown="state.shown ? '' : undefined">
    <nav data-slot="treemap-chart-crumbs" aria-label="Level">
      <button v-for="c in state.crumbs" :key="c.id" type="button" data-slot="treemap-chart-crumb" :aria-current="c.last ? 'true' : undefined" :disabled="c.last" @click="controller.up(c.depth)">{{ c.label }}</button>
      <span data-slot="treemap-chart-total">{{ state.total }}</span>
    </nav>
    <div data-slot="treemap-chart-plot" tabindex="0" role="group" :aria-label="state.summary" :data-depth="state.depth">
      <div data-slot="treemap-chart-tiles">
        <button v-for="t in state.tiles" :key="t.id" type="button" tabindex="-1" data-slot="treemap-chart-tile" :data-size="t.size" :data-open="t.open ? '' : undefined" :data-active="t.active ? '' : undefined" :data-dim="t.dim ? '' : undefined" @click="controller.open(t.index)" :style="{ '--x': t.x, '--y': t.y, '--w': t.w, '--h': t.h, '--c': t.color, '--i': t.index }">
          <b aria-hidden="true">{{ t.label }}</b>
          <span data-slot="treemap-chart-value" aria-hidden="true">{{ t.value }}</span>
          <span v-if="t.count" data-slot="treemap-chart-count" aria-hidden="true">{{ t.count }}</span>
          <span data-slot="sr-only">{{ t.aria }}</span>
        </button>
      </div>
      <div v-if="state.tip" data-slot="treemap-chart-tip" aria-hidden="true" :style="{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <b>{{ state.tip?.value ?? '' }}</b>
        <span>{{ (state.tip?.share ?? '') + ' of this level' }}</span>
      </div>
    </div>
  </figure>
</template>
