<script setup lang="ts">
// Generated from registry/candlestick-chart/candlestick-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Open, high, low and close per period with volume underneath: candles grow out of their opening price in turn, and a crosshair tags the close on the axis with all four prices and the change.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCandlestickChart, type Candle } from '@uispace/core/candlestick-chart'

const props = defineProps<{ data: Candle[]; format?: Intl.NumberFormatOptions }>()

const controller = createCandlestickChart({
  data: props.data,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'candlestick-chart', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="candlestick-chart" data-us="" ref="root">
    <div data-slot="candlestick-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="candlestick-chart-tick" aria-hidden="true" :style="{ '--y': tick.y + '%' }">{{ tick.label }}</span>
      <div data-slot="candlestick-chart-candles" aria-hidden="true">
        <div v-for="c in state.candles" :key="c.id" data-slot="candlestick-chart-candle" :data-up="c.up ? '' : undefined" :data-active="c.active ? '' : undefined" :data-dim="c.dim ? '' : undefined" :style="{ '--i': c.index }">
          <span v-if="c.vol" data-slot="candlestick-chart-volume" :style="{ '--v': c.vol }"></span>
          <span data-slot="candlestick-chart-wick" :style="{ '--top': c.wickTop, '--h': c.wickH }"></span>
          <span data-slot="candlestick-chart-body" :style="{ '--top': c.top, '--h': c.h }"></span>
          <span data-slot="candlestick-chart-label" :data-minor="c.minor ? '' : undefined">{{ c.label }}</span>
        </div>
      </div>
      <div v-if="state.tip" data-slot="candlestick-chart-cross" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :data-up="state.tip?.up ? '' : undefined" :style="{ '--x': (state.tip?.x ?? 0) + '%', '--y': (state.tip?.y ?? 0) + '%' }">
        <span data-slot="candlestick-chart-price">{{ state.tip?.price ?? '' }}</span>
        <div data-slot="candlestick-chart-tip">
          <small>{{ state.tip?.label ?? '' }}</small>
          <p v-for="r in (state.tip?.rows ?? [])" :key="r.id" data-slot="candlestick-chart-tip-row"><span>{{ r.label }}</span><b>{{ r.value }}</b></p>
          <em>{{ state.tip?.change ?? '' }}</em>
          <span v-if="state.tip?.volume" data-slot="candlestick-chart-tip-volume">{{ 'Volume ' + (state.tip?.volume ?? '') }}</span>
        </div>
      </div>
    </div>
  </figure>
</template>
