<script setup lang="ts">
// Generated from registry/integrations-grid/integrations-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A searchable grid of integrations filtered by category; each Connect button turns into a ticked "Connected".
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createIntegrationsGrid, type Integration } from '@uispace/core/blocks/integrations-grid'

const props = defineProps<{ title: string; subtitle?: string; items: Integration[] }>()
const emit = defineEmits<{ connect: [event: { id: string; connected: boolean }] }>()

const controller = createIntegrationsGrid({
  title: props.title,
  subtitle: props.subtitle,
  items: props.items,
  onConnect: (event) => emit('connect', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'integrations-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','toggle':'Connect or disconnect an integration: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="integrations-grid" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <div data-slot="integrations-grid-toolbar">
      <div data-slot="integrations-grid-field">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7"></circle>
          <path d="m20 20-3.5-3.5"></path>
        </svg>
        <input type="search" data-slot="integrations-grid-search" aria-label="Search integrations" placeholder="Search integrations" autocomplete="off" />
      </div>
      <div data-slot="integrations-grid-chips" role="group" aria-label="Categories">
        <button v-for="c in state.chips" :key="c.id" type="button" data-slot="integrations-grid-chip" :aria-pressed="c.on ? 'true' : 'false'" @click="controller.filter(c.id)">{{ c.label }}</button>
      </div>
    </div>
    <ul data-slot="integrations-grid-list">
      <li v-for="i in state.cards" :key="i.id" data-slot="integrations-grid-card" :style="{ '--i': i.index, '--hue': i.hue }">
        <span data-slot="integrations-grid-logo" aria-hidden="true">{{ i.initial }}</span>
        <div data-slot="integrations-grid-copy">
          <h3>{{ i.name }}</h3>
          <p data-slot="integrations-grid-category">{{ i.category }}</p>
          <p>{{ i.text }}</p>
        </div>
        <button type="button" data-slot="integrations-grid-connect" :aria-pressed="i.connected ? 'true' : 'false'" @click="controller.toggle(i.id)">
          <span>{{ i.connected ? 'Connected' : 'Connect' }}</span>
          <span data-slot="sr-only">{{ ' ' + i.name }}</span>
        </button>
      </li>
    </ul>
    <p v-if="state.empty" data-slot="integrations-grid-empty">No integrations match “{{ state.query }}”.</p>
  </section>
</template>
