<script setup lang="ts">
// Generated from registry/credit-card/credit-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card preview that tilts toward the pointer with a sheen, shows the brand, and flips to show the security code.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCreditCard } from '@uispace/core/credit-card'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ number?: string; name?: string; expiry?: string; cvc?: string; flipped?: boolean }>(), { flipped: undefined })

const controller = createCreditCard({
  number: props.number,
  name: props.name,
  expiry: props.expiry,
  cvc: props.cvc,
  flipped: props.flipped,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.number, (value) => controller.setNumber(value))
watch(() => props.name, (value) => controller.setName(value))
watch(() => props.expiry, (value) => controller.setExpiry(value))
watch(() => props.cvc, (value) => controller.setCvc(value))
watch(() => props.flipped, (value) => controller.setFlipped(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'credit-card', controller: controller, agent: {'actions':{'flip':'Turn the card over, to the security code or back.'},'secret':['number','expiry','cvc']} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="credit-card" data-us="" ref="root" :data-flipped="state.flipped ? '' : undefined" :data-brand="state.brand">
    <div data-slot="credit-card-inner">
      <div data-slot="credit-card-front" :aria-hidden="state.flipped ? 'true' : 'false'">
        <span data-slot="credit-card-chip" aria-hidden="true"></span>
        <span data-slot="credit-card-brand">{{ state.brand }}</span>
        <span data-slot="credit-card-number">{{ state.number }}</span>
        <div data-slot="credit-card-row">
          <span data-slot="credit-card-name">{{ state.name }}</span>
          <span data-slot="credit-card-expiry">{{ state.expiry }}</span>
        </div>
        <span data-slot="credit-card-glare" aria-hidden="true"></span>
      </div>
      <div data-slot="credit-card-back" :aria-hidden="state.flipped ? 'false' : 'true'">
        <span data-slot="credit-card-stripe" aria-hidden="true"></span>
        <div data-slot="credit-card-signature"><span data-slot="credit-card-cvc">{{ state.cvc }}</span></div>
      </div>
    </div>
    <button type="button" data-slot="credit-card-flip" @click="controller.flip()">{{ state.flipped ? 'Show front' : 'Show back' }}</button>
  </div>
</template>
