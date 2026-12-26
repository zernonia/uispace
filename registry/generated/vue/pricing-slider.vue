<script setup lang="ts">
// Generated from registry/pricing-slider/pricing-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Usage-based pricing: drag the slider to your volume and the price counts to match.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPricingSlider, type PriceStop } from '@uispace/core/blocks/pricing-slider'

const props = defineProps<{ title: string; subtitle?: string; unit: string; stops: PriceStop[]; index?: number; currency?: string; cta?: string; features?: string[] }>()
const emit = defineEmits<{ select: [event: { value: number; price: number }] }>()

const controller = createPricingSlider({
  title: props.title,
  subtitle: props.subtitle,
  unit: props.unit,
  stops: props.stops,
  index: props.index,
  currency: props.currency,
  cta: props.cta,
  features: props.features,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.unit, (value) => controller.setUnit(value))
watch(() => props.stops, (value) => controller.setStops(value))
watch(() => props.index, (value) => controller.setIndex(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.cta, (value) => controller.setCta(value))
watch(() => props.features, (value) => controller.setFeatures(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pricing-slider', controller: controller, agent: {'actions':{'choose':'Choose the plan at the volume on the slider.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="pricing-slider" data-block="" data-us="" ref="root">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <div data-slot="pricing-slider-card">
      <div data-slot="pricing-slider-top">
        <p data-slot="pricing-slider-amount">
          <strong>{{ state.amount }}</strong>
          <span>{{ state.unit }}</span>
        </p>
        <p data-slot="pricing-slider-price" aria-live="polite"><strong>{{ state.price }}</strong><span>/ month</span></p>
      </div>
      <input type="range" data-slot="pricing-slider-range" min="0" step="1" :max="state.max" :aria-label="state.unit" :aria-valuetext="state.valueText" :style="{ '--fill': state.fill }" />
      <div data-slot="pricing-slider-ticks" aria-hidden="true">
        <span v-for="t in state.ticks" :key="t.id" :data-on="t.on ? '' : undefined">{{ t.label }}</span>
      </div>
      <ul data-slot="pricing-slider-features">
        <li v-for="f in state.features" :key="f.id">{{ f.text }}</li>
      </ul>
      <button type="button" data-slot="button" data-variant="solid" @click="controller.choose()">{{ state.cta }}</button>
    </div>
  </section>
</template>
