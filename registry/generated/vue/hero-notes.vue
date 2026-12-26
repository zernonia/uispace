<script setup lang="ts">
// Generated from registry/hero-notes/hero-notes.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for people who find things out: a table of scattered notes that sorts itself into findings, and scatters again when asked.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroNotes, type FieldNote, type Finding } from '@uispace/core/blocks/hero-notes'

const props = defineProps<{ heading: string; subheading?: string; primary?: string; secondary?: string; notes: FieldNote[]; findings: Finding[]; sort?: string; scatter?: string }>()
const emit = defineEmits<{ action: [event: { action: 'primary' | 'secondary' }] }>()

const controller = createHeroNotes({
  heading: props.heading,
  subheading: props.subheading,
  primary: props.primary,
  secondary: props.secondary,
  notes: props.notes,
  findings: props.findings,
  sort: props.sort,
  scatter: props.scatter,
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
watch(() => props.notes, (value) => controller.setNotes(value))
watch(() => props.findings, (value) => controller.setFindings(value))
watch(() => props.sort, (value) => controller.setSort(value))
watch(() => props.scatter, (value) => controller.setScatter(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-notes', controller: controller, agent: {'actions':{'toggle':'Sort the notes into findings, or scatter them again.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-notes" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-notes-layout">
      <div data-slot="hero-notes-copy">
        <h1>{{ state.heading }}</h1>
        <p v-if="state.subheading" data-slot="hero-notes-subheading">{{ state.subheading }}</p>
        <div data-slot="hero-notes-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act('primary')">{{ state.primary }}</button>
          <button v-if="state.secondary" type="button" data-slot="button" data-variant="ghost" data-size="lg" @click="controller.act('secondary')">{{ state.secondary }}</button>
        </div>
      </div>
      <div data-slot="hero-notes-stage">
        <div data-slot="hero-notes-table" :data-sorted="state.sorted ? '' : undefined" :style="{ '--cols': state.cols, '--rows': state.rows }">
          <h2 v-for="f in state.findings" :key="f.id" data-slot="hero-notes-finding" :style="{ '--i': f.i }">{{ f.title }}</h2>
          <ul>
            <li v-for="n in state.notes" :key="n.id" data-slot="hero-notes-note" :style="{ '--g': n.g, '--i': n.i, '--x': n.x, '--y': n.y, '--turn': n.turn }"><p>{{ n.text }}</p><small v-if="n.who">{{ n.who }}</small></li>
          </ul>
        </div>
        <button type="button" data-slot="button" data-variant="outline" :aria-pressed="state.sorted ? 'true' : 'false'" @click="controller.toggle()">{{ state.button }}</button>
      </div>
    </div>
  </section>
</template>
