<script setup lang="ts">
// Generated from registry/sign-contract/sign-contract.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign a contract: read the terms, sign the pad (Sign waits for a signature) and it is marked signed.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSignContract } from '@uispace/core/blocks/sign-contract'
import Status from './status.vue'
import Steps from './steps.vue'
import SignaturePad from './signature-pad.vue'

const props = defineProps<{ heading?: string; subheading?: string; title: string; terms?: string[]; signer?: string }>()
const emit = defineEmits<{ sign: [event: { name: string; signature: string }] }>()

const controller = createSignContract({
  heading: props.heading,
  subheading: props.subheading,
  title: props.title,
  terms: props.terms,
  signer: props.signer,
  onSign: (event) => emit('sign', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.terms, (value) => controller.setTerms(value))
watch(() => props.signer, (value) => controller.setSigner(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sign-contract', controller: controller, agent: {'actions':{'sign':'Sign the contract with the signature on the pad.'},'confirm':{'sign':'Sign the contract with the signature on the pad.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="sign-contract" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <article data-slot="sign-contract-card">
      <header>
        <h3>{{ state.title }}</h3>
        <Status :status="state.status" :label="state.statusLabel" />
      </header>
      <Steps :items="state.steps" :current="state.current" />
      <ol data-slot="sign-contract-terms"><li v-for="t in state.terms" :key="t.id">{{ t.t }}</li></ol>
      <div data-slot="sign-contract-pad" :data-signed="state.signed ? '' : undefined">
        <SignaturePad @change="controller.drawn($event.empty, $event.dataUrl)" />
        <small>Sign as {{ state.signer }}</small>
      </div>
      <div data-slot="block-actions">
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Sign the contract with the signature on the pad." :disabled="!state.canSign" @click="controller.sign()">{{ state.signed ? 'Signed' : 'Sign' }}</button>
      </div>
    </article>
  </section>
</template>
