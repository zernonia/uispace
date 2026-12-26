<script setup lang="ts">
// Generated from registry/pricing-dial/pricing-dial.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing on a dial: turn it to set the seats, flip monthly or yearly, and the price counts to the total.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPricingDial } from '@uispace/core/blocks/pricing-dial'
import AngleSlider from './angle-slider.vue'
import ToggleGroup from './toggle-group.vue'
import NumberTicker from './number-ticker.vue'

const props = defineProps<{ heading?: string; subheading?: string; perSeat: number; maxSeats?: number; discount?: number; currency?: string }>()
const emit = defineEmits<{ change: [event: { seats: number; yearly: boolean; total: number }] }>()

const controller = createPricingDial({
  heading: props.heading,
  subheading: props.subheading,
  perSeat: props.perSeat,
  maxSeats: props.maxSeats,
  discount: props.discount,
  currency: props.currency,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.perSeat, (value) => controller.setPerSeat(value))
watch(() => props.maxSeats, (value) => controller.setMaxSeats(value))
watch(() => props.discount, (value) => controller.setDiscount(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pricing-dial', controller: controller, agent: {'actions':{'billing':'Switch billing: pass [\'monthly\'] or [\'yearly\'].'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="pricing-dial" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="pricing-dial-card">
      <div data-slot="pricing-dial-knob">
        <AngleSlider :value="state.angle" :step="6" @valueChange="controller.dial($event.value)" />
        <b aria-live="polite">{{ state.seatText }}</b>
      </div>
      <div data-slot="pricing-dial-price">
        <ToggleGroup :items="state.billing" :value="state.billingValue" @valueChange="controller.billing($event.value)" />
        <p>
          <NumberTicker :value="state.total" :format="state.format" />
          <small>/month</small>
        </p>
        <small>{{ state.per }}</small>
        <small data-slot="pricing-dial-save">{{ state.saving }}</small>
        <button type="button" data-slot="button" data-variant="solid">Start free trial</button>
      </div>
    </div>
  </section>
</template>
