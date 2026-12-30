<script setup lang="ts">
// Generated from registry/invoice-card/invoice-card.spec.mjs: edit the spec, then run `pnpm generate`.
// An invoice: the lines and totals, a link and QR code to pay, and Mark paid.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createInvoiceCard, type InvoiceLine } from '@uispace/core/blocks/invoice-card'
import Status from './status.vue'
import DataTable from './data-table.vue'
import QrCode from './qr-code.vue'
import Clipboard from './clipboard.vue'

const props = defineProps<{ heading?: string; subheading?: string; number: string; client: string; due: string; lines: InvoiceLine[]; tax?: number; currency?: string; link?: string }>()
const emit = defineEmits<{ paid: [event: { number: string; total: number }] }>()

const controller = createInvoiceCard({
  heading: props.heading,
  subheading: props.subheading,
  number: props.number,
  client: props.client,
  due: props.due,
  lines: props.lines,
  tax: props.tax,
  currency: props.currency,
  link: props.link,
  onPaid: (event) => emit('paid', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.number, (value) => controller.setNumber(value))
watch(() => props.client, (value) => controller.setClient(value))
watch(() => props.due, (value) => controller.setDue(value))
watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.tax, (value) => controller.setTax(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.link, (value) => controller.setLink(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'invoice-card', controller: controller, agent: {'actions':{'pay':'Mark the invoice as paid.'},'confirm':{'pay':'Mark the invoice as paid.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="invoice-card" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <article data-slot="invoice-card-sheet" :data-paid="state.paid ? '' : undefined">
      <header>
        <div>
          <small>Invoice</small>
          <b>{{ state.number }}</b>
          <small>Billed to {{ state.client }}</small>
        </div>
        <Status :status="state.status" :label="state.statusLabel" />
      </header>
      <DataTable :columns="state.columns" :rows="state.rows" />
      <dl data-slot="invoice-card-totals">
        <div v-for="t in state.totals" :key="t.id"><dt>{{ t.label }}</dt><dd>{{ t.value }}</dd></div>
      </dl>
      <footer>
        <QrCode label="Scan to pay" :value="state.link" />
        <div>
          <small>Pay online</small>
          <Clipboard :value="state.link" />
          <button type="button" data-slot="button" data-agent-confirm="Mark the invoice as paid." :disabled="state.paid" @click="controller.pay()">{{ state.paidLabel }}</button>
        </div>
      </footer>
    </article>
  </section>
</template>
