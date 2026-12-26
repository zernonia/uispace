<script setup lang="ts">
// Generated from registry/pricing-toggle/pricing-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing plans with a monthly / yearly switch: the pill slides, prices count to their new amounts and the featured plan stands forward.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPricingToggle, type Plan } from '@uispace/core/blocks/pricing-toggle'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ title: string; subtitle?: string; plans: Plan[]; yearly?: boolean; currency?: string }>(), { yearly: undefined })
const emit = defineEmits<{ select: [event: { plan: string; yearly: boolean }] }>()

const controller = createPricingToggle({
  title: props.title,
  subtitle: props.subtitle,
  plans: props.plans,
  yearly: props.yearly,
  currency: props.currency,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.plans, (value) => controller.setPlans(value))
watch(() => props.yearly, (value) => controller.setYearly(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pricing-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between monthly and yearly: pass true for yearly, false for monthly, nothing to switch.','choose':'Choose a plan: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="pricing-toggle" data-block="" data-us="" ref="root">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <template v-if="state.periods">
      <SegmentedControl data-part="pricing-toggle-switch" aria-label="Billing period" :data-yearly="state.yearly ? '' : undefined" :value="state.yearly ? 'yearly' : 'monthly'" @value-change="($value: any) => controller.toggle($value === 'yearly')">
        <SegmentedControlIndicator></SegmentedControlIndicator>
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">Yearly<i>−20%</i></SegmentedControlItem>
      </SegmentedControl>
    </template>
    <div data-slot="pricing-toggle-plans">
      <article v-for="c in state.cards" :key="c.id" data-slot="pricing-toggle-plan" :data-featured="c.featured ? '' : undefined">
        <span v-if="c.featured" data-slot="pricing-toggle-flag">Most popular</span>
        <h3>{{ c.name }}</h3>
        <p data-slot="pricing-toggle-blurb">{{ c.blurb }}</p>
        <p data-slot="pricing-toggle-price"><strong>{{ c.price }}</strong><span>{{ c.per }}</span></p>
        <button type="button" data-slot="button" :data-variant="c.featured ? 'solid' : 'outline'" @click="controller.choose(c.id)">{{ c.cta }}</button>
        <ul><li v-for="f in c.features" :key="f.id">{{ f.text }}</li></ul>
      </article>
    </div>
  </section>
</template>
