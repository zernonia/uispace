<script setup lang="ts">
// Generated from registry/order-summary/order-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// An order summary whose totals follow the quantities as they step up and down; lines can be removed, a promo code takes its discount off, and shipping turns free past a threshold.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOrderSummary, type OrderLine } from '@uispace/core/order-summary'

const props = defineProps<{ lines: OrderLine[]; currency?: string; freeOver?: number; shipping?: number; codes?: Record<string, number> }>()
const emit = defineEmits<{ checkout: [event: { total: number }] }>()

const controller = createOrderSummary({
  lines: props.lines,
  currency: props.currency,
  freeOver: props.freeOver,
  shipping: props.shipping,
  codes: props.codes,
  onCheckout: (event) => emit('checkout', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.freeOver, (value) => controller.setFreeOver(value))
watch(() => props.shipping, (value) => controller.setShipping(value))
watch(() => props.codes, (value) => controller.setCodes(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'order-summary', controller: controller, agent: {'actions':{'inc':'Add one of a line: pass its id.','dec':'Take one off a line: pass its id.','remove':'Remove a line from the order: pass its id.','type':'Write a promo code in the field: pass the code.','apply':'Apply the promo code in the field.','clearCode':'Take the promo code off.','checkout':'Check out with the order as it is.'},'confirm':{'checkout':'Check out with the order as it is.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="order-summary" data-us="" ref="root">
    <header data-slot="order-summary-head"><h3>Your order</h3><small>{{ state.count }}</small></header>
    <ul data-slot="order-summary-lines">
      <li v-for="x in state.lines" :key="x.id" data-slot="order-summary-line" :style="{ '--hue': x.hue, '--i': x.i }">
        <span data-slot="order-summary-thumb" aria-hidden="true">
          <img v-if="x.image" data-slot="order-summary-image" alt="" draggable="false" decoding="async" :src="x.image" />
          {{ x.initial }}
        </span>
        <span data-slot="order-summary-what"><b>{{ x.name }}</b><small>{{ x.variant }}</small></span>
        <span data-slot="order-summary-qty" role="group" :aria-label="'Quantity of ' + x.name">
          <button type="button" aria-label="Fewer" :disabled="x.one" @click="controller.dec(x.id)">−</button>
          <output aria-live="polite">{{ x.qty }}</output>
          <button type="button" aria-label="More" @click="controller.inc(x.id)">+</button>
        </span>
        <b data-slot="order-summary-price">{{ x.total }}</b>
        <button type="button" data-slot="order-summary-remove" :aria-label="'Remove ' + x.name" @click="controller.remove(x.id)">×</button>
      </li>
    </ul>
    <p v-if="state.empty" data-slot="order-summary-empty">Your bag is empty.</p>
    <div v-if="state.nudge" data-slot="order-summary-free" :style="{ '--pct': state.freePct }">
      <small>{{ state.nudge }}</small>
      <span aria-hidden="true"></span>
    </div>
    <div data-slot="order-summary-promo" :data-bad="state.bad ? '' : undefined">
      <input data-slot="order-summary-code" placeholder="Promo code" aria-label="Promo code" autocomplete="off" />
      <button type="button" data-slot="button" data-variant="outline" @click="controller.apply()">Apply</button>
    </div>
    <dl data-slot="order-summary-totals">
      <div><dt>Subtotal</dt><dd>{{ state.subtotal }}</dd></div>
      <div v-if="state.hasDiscount" data-slot="order-summary-discount">
        <dt>
          Code 
          {{ state.code }}

          <button type="button" aria-label="Remove code" @click="controller.clearCode()">×</button>
        </dt>
        <dd>{{ state.discount }}</dd>
      </div>
      <div><dt>Shipping</dt><dd>{{ state.shipping }}</dd></div>
      <div data-slot="order-summary-total"><dt>Total</dt><dd aria-live="polite">{{ state.total }}</dd></div>
    </dl>
    <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Check out with the order as it is." :disabled="state.empty" @click="controller.checkout()">Check out</button>
  </section>
</template>
