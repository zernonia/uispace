<script setup lang="ts">
// Generated from registry/orders-table/orders-table.spec.mjs: edit the spec, then run `pnpm generate`.
// Orders: a sortable table narrowed by a status filter and a search, with counts per status.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOrdersTable, type OrderRow } from '@uispace/core/blocks/orders-table'
import ExpandingSearch from './expanding-search.vue'
import NativeSelect from './native-select.vue'
import DataTable from './data-table.vue'

const props = defineProps<{ heading?: string; subheading?: string; orders: OrderRow[]; currency?: string }>()

const controller = createOrdersTable({
  heading: props.heading,
  subheading: props.subheading,
  orders: props.orders,
  currency: props.currency,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.orders, (value) => controller.setOrders(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'orders-table', controller: controller, agent: {'actions':{'status':'Show one status: pass it as on the filter.','search':'Filter the orders: pass the search text.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="orders-table" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="orders-table-bar">
      <ul>
        <li v-for="c in state.counts" :key="c.id">
          <button type="button" :aria-pressed="c.on ? 'true' : 'false'" @click="controller.status(c.id)">{{ c.label }}<b>{{ c.n }}</b></button>
        </li>
      </ul>
      <div>
        <ExpandingSearch @query="controller.search($event.query)" />
        <NativeSelect :options="state.options" :value="state.status" @valueChange="controller.status($event.value)" />
      </div>
    </div>
    <DataTable :columns="state.columns" :rows="state.rows" />
    <p data-slot="block-note" aria-live="polite">{{ state.shown }}</p>
  </section>
</template>
