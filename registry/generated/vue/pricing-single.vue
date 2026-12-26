<script setup lang="ts">
// Generated from registry/pricing-single/pricing-single.spec.mjs: edit the spec, then run `pnpm generate`.
// One plan priced per seat: a monthly or yearly switch, a seat stepper and a total that follows, with what is included ticking in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPricingSingle } from '@uispace/core/blocks/pricing-single'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

const props = defineProps<{ plan: string; text?: string; monthly: number; yearly: number; currency?: string; features: string[]; minSeats?: number; unit?: string; cta?: string }>()
const emit = defineEmits<{ choose: [event: { seats: number; yearly: boolean; total: number }] }>()

const controller = createPricingSingle({
  plan: props.plan,
  text: props.text,
  monthly: props.monthly,
  yearly: props.yearly,
  currency: props.currency,
  features: props.features,
  minSeats: props.minSeats,
  unit: props.unit,
  cta: props.cta,
  onChoose: (event) => emit('choose', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.plan, (value) => controller.setPlan(value))
watch(() => props.text, (value) => controller.setText(value))
watch(() => props.monthly, (value) => controller.setMonthly(value))
watch(() => props.yearly, (value) => controller.setYearly(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.features, (value) => controller.setFeatures(value))
watch(() => props.minSeats, (value) => controller.setMinSeats(value))
watch(() => props.unit, (value) => controller.setUnit(value))
watch(() => props.cta, (value) => controller.setCta(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pricing-single', controller: controller, agent: {'actions':{'period':'Bill yearly (true) or monthly (false).','seats':'Add or take away seats: pass how many, negative to take away.','choose':'Choose the plan as it is set.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="pricing-single" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="pricing-single-card">
      <div data-slot="pricing-single-main">
        <h2>{{ state.plan }}</h2>
        <p>{{ state.text }}</p>
        <SegmentedControl data-part="pricing-single-period" aria-label="Billing period" :value="state.yearly ? 'yearly' : 'monthly'" @value-change="($value: any) => controller.period($value === 'yearly')">
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
          <SegmentedControlItem value="yearly">Yearly<em v-if="state.save">{{ state.save }}</em></SegmentedControlItem>
        </SegmentedControl>
        <ul data-slot="pricing-single-features">
          <li v-for="f in state.features" :key="f.id" :style="{ '--i': f.i }">{{ f.f }}</li>
        </ul>
      </div>
      <div data-slot="pricing-single-side">
        <p data-slot="pricing-single-per"><b>{{ state.per }}</b><small> {{ state.perUnit }}</small></p>
        <div data-slot="pricing-single-seats">
          <span>{{ state.unitLabel }}</span>
          <div>
            <button type="button" :aria-label="state.fewer" :disabled="state.fewest" @click="controller.seats(-1)">−</button>
            <output aria-live="polite">{{ state.seats }}</output>
            <button type="button" :aria-label="state.more" @click="controller.seats(1)">+</button>
          </div>
        </div>
        <p data-slot="pricing-single-total">
          <span>Total</span>
          <b aria-live="polite">{{ state.total }}<small> / mo</small></b>
        </p>
        <small data-slot="pricing-single-billed">{{ state.billed }}</small>
        <button type="button" data-slot="button" data-variant="solid" @click="controller.choose()">{{ state.cta }}</button>
      </div>
    </div>
  </section>
</template>
