<script setup lang="ts">
// Generated from registry/settings-billing/settings-billing.spec.mjs: edit the spec, then run `pnpm generate`.
// Billing settings: the current plan with a switcher whose highlight slides across the plans, the card on file, and invoices to download.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSettingsBilling, type BillingPlan, type Invoice } from '@uispace/core/blocks/settings-billing'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ plans: BillingPlan[]; plan: string; card?: { brand: string; last4: string; expires: string }; invoices: Invoice[]; renews?: string; currency?: string }>()
const emit = defineEmits<{ changePlan: [event: { id: string }]; download: [event: { id: string }] }>()

const controller = createSettingsBilling({
  plans: props.plans,
  plan: props.plan,
  card: props.card,
  invoices: props.invoices,
  renews: props.renews,
  currency: props.currency,
  onChangePlan: (event) => emit('changePlan', event),
  onDownload: (event) => emit('download', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.plans, (value) => controller.setPlans(value))
watch(() => props.plan, (value) => controller.setPlan(value))
watch(() => props.card, (value) => controller.setCard(value))
watch(() => props.invoices, (value) => controller.setInvoices(value))
watch(() => props.renews, (value) => controller.setRenews(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'settings-billing', controller: controller, agent: {'actions':{'change':'Open the plan switcher.','pick':'Choose a plan in the switcher: pass its id.','confirm':'Change the subscription to the chosen plan.','download':'Download an invoice: pass its id.'},'confirm':{'confirm':'Change the subscription to the chosen plan.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="settings-billing" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="settings-billing-grid">
      <div data-slot="settings-billing-plan" :data-changing="state.changing ? '' : undefined">
        <div data-slot="settings-billing-current">
          <span>
            <small>Current plan</small>
            <b>{{ state.name }}</b>
            <small>
              {{ state.price }}
               per month
              <span v-if="state.renews"> · renews {{ state.renews }}</span>
            </small>
          </span>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" :aria-expanded="state.changing ? 'true' : 'false'" @click="controller.change()">
            <template v-if="state.changing">
              <span>Cancel</span>
            </template>
            <template v-else>
              <span>Change plan</span>
            </template>
          </button>
        </div>
        <div v-if="state.changing" data-slot="settings-billing-choose">
          <RadioGroup data-part="settings-billing-plans" data-variant="tiles" aria-label="Plan" :style="{ '--at': state.at, '--n': state.count }" :value="state.planPick" @value-change="($value: any) => controller.pick($value)">
            <span data-slot="settings-billing-glow" aria-hidden="true"></span>
            <Radio v-for="x in state.plans" :key="x.id" :value="x.id">
              <b>{{ x.name }}</b>
              <span>{{ x.money }}<small>/mo</small></span>
              <small>{{ x.text }}</small>
              <em v-if="x.current">Current</em>
            </Radio>
          </RadioGroup>
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Change the subscription to the chosen plan." :disabled="state.same" @click="controller.confirm()">Switch plan</button>
        </div>
      </div>
      <div v-for="c in state.card" :key="c.id" data-slot="settings-billing-card">
        <small>Payment method</small>
        <div data-slot="settings-billing-cc" :data-brand="c.brandId">
          <i aria-hidden="true"></i>
          <b>{{ c.brand }} ending {{ c.last4 }}</b>
          <small>Expires {{ c.expires }}</small>
        </div>
      </div>
      <div data-slot="settings-billing-invoices">
        <h3>Invoices</h3>
        <ul>
          <li v-for="v in state.invoices" :key="v.id" :style="{ '--i': v.i }">
            <span>{{ v.date }}</span>
            <span data-slot="settings-billing-status" :data-due="v.due ? '' : undefined">{{ v.word }}</span>
            <b>{{ v.money }}</b>
            <button type="button" data-slot="settings-billing-download" :aria-label="v.label" @click="controller.download(v.id)"></button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
