<script setup lang="ts">
// Generated from registry/checkout-summary/checkout-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Checkout on one screen: delivery choices beside the order, a total that includes the chosen delivery, and Place order turning into a drawn tick.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCheckoutSummary, type CheckoutLine, type Delivery } from '@uispace/core/blocks/checkout-summary'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ lines: CheckoutLine[]; deliveries: Delivery[]; currency?: string; tax?: number }>()
const emit = defineEmits<{ place: [event: { total: number; delivery: string }] }>()

const controller = createCheckoutSummary({
  lines: props.lines,
  deliveries: props.deliveries,
  currency: props.currency,
  tax: props.tax,
  onPlace: (event) => emit('place', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.deliveries, (value) => controller.setDeliveries(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.tax, (value) => controller.setTax(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'checkout-summary', controller: controller, agent: {'actions':{'delivery':'Choose a delivery option: pass its id.','place':'Place the order with the chosen delivery.','reset':'Start the checkout again.'},'confirm':{'place':'Place the order with the chosen delivery.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="checkout-summary" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="checkout-summary-grid" :data-done="state.done ? '' : undefined">
      <div data-slot="checkout-summary-main">
        <template v-if="!state.done">
          <div data-slot="checkout-summary-form">
            <h2>Delivery</h2>
            <div data-slot="checkout-summary-address">
              <b>Ada Lovelace</b>
              <span>12 Rua da Rosa, 1200-385 Lisbon, Portugal</span>
              <button type="button">Change</button>
            </div>
            <RadioGroup data-part="checkout-summary-options" data-variant="tiles" aria-label="Delivery speed" :value="state.deliveryPick" @value-change="($value: any) => controller.delivery($value)">
              <Radio v-for="d in state.deliveries" :key="d.id" :value="d.id" :disabled="state.busy">
                <i aria-hidden="true"></i>
                <span><b>{{ d.label }}</b><small>{{ d.days }}</small></span>
                <span>{{ d.money }}</span>
              </Radio>
            </RadioGroup>
            <button type="button" data-slot="checkout-summary-place" data-agent-confirm="Place the order with the chosen delivery." :data-busy="state.busy ? '' : undefined" @click="controller.place()">{{ state.button }}</button>
          </div>
        </template>
        <template v-else>
          <div data-slot="checkout-summary-done" role="status">
            <svg viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="24"></circle>
              <path d="M15 27l7 7 15-16"></path>
            </svg>
            <h2>Order placed</h2>
            <p>
              Order 
              <b>{{ state.order }}</b>
               arrives 
              {{ state.when }}
              . A receipt is on its way.
            </p>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" @click="controller.reset()">Back to checkout</button>
          </div>
        </template>
      </div>
      <aside data-slot="checkout-summary-order">
        <h3>Your order</h3>
        <ul>
          <li v-for="x in state.lines" :key="x.id" :style="{ '--i': x.i, '--hue': x.hue }">
            <span data-slot="checkout-summary-thumb" aria-hidden="true">
              <img v-if="x.image" data-slot="checkout-summary-image" alt="" draggable="false" decoding="async" :src="x.image" />
              {{ x.mark }}
              <small>{{ x.qty }}</small>
            </span>
            <span><b>{{ x.name }}</b><small>{{ x.variant }}</small></span>
            <span>{{ x.money }}</span>
          </li>
        </ul>
        <dl>
          <div><dt>Subtotal</dt><dd>{{ state.sub }}</dd></div>
          <div>
            <dt>Delivery</dt>
            <dd data-slot="checkout-summary-tick">{{ state.ship }}</dd>
          </div>
          <div><dt>Tax</dt><dd>{{ state.tax }}</dd></div>
          <div data-slot="checkout-summary-total"><dt>Total</dt><dd aria-live="polite">{{ state.total }}</dd></div>
        </dl>
      </aside>
    </div>
  </section>
</template>
