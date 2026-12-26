<script setup lang="ts">
// Generated from registry/integration-hub/integration-hub.spec.mjs: edit the spec, then run `pnpm generate`.
// An integration hub: switch integrations on and beams draw from them into your app.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createIntegrationHub, type Integration, type BeamNode } from '@uispace/core/blocks/integration-hub'
import AnimatedBeam from './animated-beam.vue'

const props = defineProps<{ heading?: string; subheading?: string; integrations: Integration[]; hub?: string; outputs?: BeamNode[] }>()
const emit = defineEmits<{ toggle: [event: { id: string; on: boolean }] }>()

const controller = createIntegrationHub({
  heading: props.heading,
  subheading: props.subheading,
  integrations: props.integrations,
  hub: props.hub,
  outputs: props.outputs,
  onToggle: (event) => emit('toggle', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.integrations, (value) => controller.setIntegrations(value))
watch(() => props.hub, (value) => controller.setHub(value))
watch(() => props.outputs, (value) => controller.setOutputs(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'integration-hub', controller: controller, agent: {'actions':{'toggle':'Switch an integration on or off: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="integration-hub" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="integration-hub-grid">
      <ul data-slot="integration-hub-list">
        <li v-for="x in state.list" :key="x.id">
          <span data-slot="integration-hub-icon" aria-hidden="true">{{ x.icon }}</span>
          <div><b>{{ x.label }}</b><small>{{ x.text }}</small></div>
          <button type="button" role="switch" data-slot="integration-hub-switch" :aria-checked="x.on ? 'true' : 'false'" :aria-label="x.label2" @click="controller.toggle(x.id)"><i></i></button>
        </li>
      </ul>
      <article data-slot="block-panel" data-panel="flow">
        <header data-slot="block-panel-head">
          <h3>Data flow</h3>
          <span data-slot="block-note" aria-live="polite">{{ state.count }}</span>
        </header>
        <AnimatedBeam :from="state.from" :to="state.to" :hub="state.hub" />
      </article>
    </div>
  </section>
</template>
