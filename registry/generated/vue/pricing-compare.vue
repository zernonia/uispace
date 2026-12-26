<script setup lang="ts">
// Generated from registry/pricing-compare/pricing-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan comparison table: plans across the top, features down the side, ticks and values in the cells; the column under the pointer lights up.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPricingCompare, type CompareRow } from '@uispace/core/blocks/pricing-compare'

const props = defineProps<{ title: string; plans: string[]; rows: CompareRow[] }>()

const controller = createPricingCompare({
  title: props.title,
  plans: props.plans,
  rows: props.rows,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.plans, (value) => controller.setPlans(value))
watch(() => props.rows, (value) => controller.setRows(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pricing-compare', controller: controller, agent: {'actions':{'point':'Light one plan’s column by its index; -1 clears it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="pricing-compare" data-block="" data-us="" ref="root">
    <header data-slot="block-head"><h2>{{ state.title }}</h2></header>
    <div data-slot="pricing-compare-scroll" tabindex="0" role="region" :aria-label="state.title">
      <table data-slot="pricing-compare-table">
        <thead>
          <tr>
            <th scope="col"><span data-slot="sr-only">Feature</span></th>
            <th v-for="h in state.heads" :key="h.id" scope="col" :data-featured="h.featured ? '' : undefined" :data-hot="h.hot ? '' : undefined" :data-col="h.index">{{ h.name }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in state.rows" :key="r.id">
            <th scope="row">{{ r.feature }}</th>
            <td v-for="c in r.cells" :key="c.id" :data-featured="c.featured ? '' : undefined" :data-hot="c.hot ? '' : undefined" :data-col="c.index">
              <span v-if="c.yes" data-slot="pricing-compare-yes" role="img" aria-label="Included"></span>
              <span v-if="c.no" data-slot="pricing-compare-no" role="img" aria-label="Not included"></span>
              <span v-if="c.text">{{ c.text }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
