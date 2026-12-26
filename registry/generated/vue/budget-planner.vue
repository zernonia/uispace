<script setup lang="ts">
// Generated from registry/budget-planner/budget-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A budget planner: two ratio sliders split income into spending and saving, and spending into needs and wants; the donut follows.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBudgetPlanner } from '@uispace/core/blocks/budget-planner'
import RatioSlider from './ratio-slider.vue'
import DonutChart from './donut-chart.vue'

const props = defineProps<{ heading?: string; subheading?: string; income: number; save?: number; needs?: number; currency?: string }>()
const emit = defineEmits<{ change: [event: { needs: number; wants: number; savings: number }] }>()

const controller = createBudgetPlanner({
  heading: props.heading,
  subheading: props.subheading,
  income: props.income,
  save: props.save,
  needs: props.needs,
  currency: props.currency,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.income, (value) => controller.setIncome(value))
watch(() => props.save, (value) => controller.setSave(value))
watch(() => props.needs, (value) => controller.setNeeds(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'budget-planner', controller: controller, agent: {'actions':{'spend':'Set the share of income that is spent, 0 to 100; the rest is saved.','needs':'Set the share of spending that goes on needs, 0 to 100; the rest is wants.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="budget-planner" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="budget-planner-grid">
      <article data-slot="block-panel" data-panel="split">
        <header data-slot="block-panel-head">
          <h3>{{ state.income }}</h3>
          <span data-slot="block-note">a month</span>
        </header>
        <p data-slot="block-note">Spend or save</p>
        <RatioSlider left-label="Spend" right-label="Save" :value="state.spend" :step="5" @change="controller.spend($event.value)" />
        <p data-slot="block-note">Of what you spend</p>
        <RatioSlider left-label="Needs" right-label="Wants" :value="state.needsShare" :step="5" @change="controller.needs($event.value)" />
      </article>
      <article data-slot="block-panel" data-panel="result">
        <header data-slot="block-panel-head"><h3>Your month</h3></header>
        <DonutChart label="Monthly" :data="state.slices" />
        <dl data-slot="block-figures">
          <div v-for="f in state.figures" :key="f.id">
            <dt>{{ f.label }} · {{ f.share }}</dt>
            <dd>{{ f.value }}</dd>
          </div>
        </dl>
        <p data-slot="block-note" aria-live="polite">{{ state.yearly }}</p>
      </article>
    </div>
  </section>
</template>
