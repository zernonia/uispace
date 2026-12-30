<script setup lang="ts">
// Generated from registry/dashboard-orders/dashboard-orders.spec.mjs: edit the spec, then run `pnpm generate`.
// Recent orders: status tabs with counts, sortable totals and dates, and rows that open in place to show what was bought, with a refund.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardOrders, type Order } from '@uispace/core/blocks/dashboard-orders'

import { Tabs, TabsIndicator, TabsList, TabsTab } from '@ui-sdk/vue/tabs'

const props = defineProps<{ heading?: string; orders: Order[]; currency?: string }>()
const emit = defineEmits<{ refund: [event: { id: string }] }>()

const controller = createDashboardOrders({
  heading: props.heading,
  orders: props.orders,
  currency: props.currency,
  onRefund: (event) => emit('refund', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.orders, (value) => controller.setOrders(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-orders', controller: controller, agent: {'actions':{'status':'Show one status: pass \'paid\', \'pending\', \'refunded\' or \'failed\'; \'\' shows all.','sort':'Sort by \'date\' or \'total\'; the same again reverses.','toggle':'Open or close an order’s lines: pass the order id.','refund':'Refund an order: pass the order id.'},'confirm':{'refund':'Refund an order.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-orders" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="dashboard-orders-card">
      <header data-slot="dashboard-orders-head">
        <h2>{{ state.heading }}</h2>
        <Tabs data-part="dashboard-orders-root" :value="state.statusPick" @value-change="($value: any) => controller.status($value)">
          <TabsList data-part="dashboard-orders-tabs" aria-label="Status">
            <TabsIndicator></TabsIndicator>
            <TabsTab v-for="t in state.tabs" :key="t.id" :value="t.id">{{ t.label }}<small>{{ t.n }}</small></TabsTab>
          </TabsList>
        </Tabs>
      </header>
      <div data-slot="dashboard-orders-table" role="table" aria-label="Orders">
        <div data-slot="dashboard-orders-row" data-head="" role="row">
          <span role="columnheader">Order</span>
          <span role="columnheader">Customer</span>
          <span role="columnheader">Status</span>
          <span role="columnheader" :aria-sort="state.sortDate">
            <button type="button" data-slot="dashboard-orders-sort" @click="controller.sort('date')">Date</button>
          </span>
          <span role="columnheader" :aria-sort="state.sortTotal">
            <button type="button" data-slot="dashboard-orders-sort" @click="controller.sort('total')">Total</button>
          </span>
        </div>
        <div v-for="o in state.rows" :key="o.id" data-slot="dashboard-orders-group" role="rowgroup" :data-open="o.open ? '' : undefined" :style="{ '--i': o.i }">
          <div data-slot="dashboard-orders-row" role="row">
            <span role="cell">
              <button type="button" data-slot="dashboard-orders-id" :aria-expanded="o.open ? 'true' : 'false'" @click="controller.toggle(o.id)">#{{ o.id }}</button>
            </span>
            <span role="cell" data-slot="dashboard-orders-who">
              <i aria-hidden="true">{{ o.initials }}</i>
              <span><b>{{ o.customer }}</b><small>{{ o.email }}</small></span>
            </span>
            <span role="cell">
              <span data-slot="dashboard-orders-status" :data-status="o.status">{{ o.word }}</span>
            </span>
            <span role="cell" data-slot="dashboard-orders-date">{{ o.date }}</span>
            <span role="cell" data-slot="dashboard-orders-total">{{ o.money }}</span>
          </div>
          <div v-if="o.open" data-slot="dashboard-orders-detail" role="row">
            <div role="cell">
              <small>{{ o.count }}</small>
              <ul><li v-for="it in o.list" :key="it.id">{{ it.t }}</li></ul>
              <button v-if="o.canRefund" type="button" data-slot="button" data-variant="outline" data-size="sm" data-agent-confirm="Refund an order." @click="controller.refund(o.id)">Refund</button>
            </div>
          </div>
        </div>
        <p v-if="state.empty" data-slot="dashboard-orders-empty">No orders with this status.</p>
      </div>
    </div>
  </section>
</template>
