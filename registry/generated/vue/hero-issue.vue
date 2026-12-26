<script setup lang="ts">
// Generated from registry/hero-issue/hero-issue.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for something printed: an issue that opens, its pages turned with buttons or pulled over by the edge.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroIssue, type IssuePage } from '@uispace/core/blocks/hero-issue'

const props = defineProps<{ heading: string; subheading?: string; primary?: string; secondary?: string; note?: string; masthead: string; issue?: string; pages: IssuePage[] }>()
const emit = defineEmits<{ action: [event: { action: 'primary' | 'secondary' }]; turn: [event: { page: number }] }>()

const controller = createHeroIssue({
  heading: props.heading,
  subheading: props.subheading,
  primary: props.primary,
  secondary: props.secondary,
  note: props.note,
  masthead: props.masthead,
  issue: props.issue,
  pages: props.pages,
  onAction: (event) => emit('action', event),
  onTurn: (event) => emit('turn', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.masthead, (value) => controller.setMasthead(value))
watch(() => props.issue, (value) => controller.setIssue(value))
watch(() => props.pages, (value) => controller.setPages(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-issue', controller: controller, agent: {'actions':{'next':'Turn to the next pages.','prev':'Turn back.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-issue" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-issue-layout">
      <div data-slot="hero-issue-copy">
        <h1>{{ state.heading }}</h1>
        <p v-if="state.subheading" data-slot="hero-issue-subheading">{{ state.subheading }}</p>
        <div data-slot="hero-issue-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act('primary')">{{ state.primary }}</button>
          <button v-if="state.secondary" type="button" data-slot="button" data-variant="ghost" data-size="lg" @click="controller.act('secondary')">{{ state.secondary }}</button>
        </div>
        <p v-if="state.note" data-slot="hero-issue-note">{{ state.note }}</p>
      </div>
      <div data-slot="hero-issue-stage">
        <div data-slot="hero-issue-book" role="group" :aria-label="state.issue || state.masthead" :data-side="state.side">
          <div v-for="l in state.leaves" :key="l.id" data-slot="hero-issue-leaf" :data-near="l.near ? '' : undefined" :style="{ '--z': l.z }">
            <div data-slot="hero-issue-page" data-side="front" :data-kind="l.front.kind">
              <img v-if="l.front.image" draggable="false" decoding="async" :src="l.front.image" :alt="l.front.alt" />
              <p v-if="l.front.kind === 'cover'" data-slot="hero-issue-masthead">{{ state.masthead }}</p>
              <div>
                <small v-if="l.front.kicker">{{ l.front.kicker }}</small>
                <b v-if="l.front.title">{{ l.front.title }}</b>
                <p v-if="l.front.text">{{ l.front.text }}</p>
              </div>
            </div>
            <div data-slot="hero-issue-page" data-side="back" :data-kind="l.back.kind">
              <img v-if="l.back.image" draggable="false" decoding="async" :src="l.back.image" :alt="l.back.alt" />
              <p v-if="l.back.kind === 'cover'" data-slot="hero-issue-masthead">{{ state.masthead }}</p>
              <div>
                <small v-if="l.back.kicker">{{ l.back.kicker }}</small>
                <b v-if="l.back.title">{{ l.back.title }}</b>
                <p v-if="l.back.text">{{ l.back.text }}</p>
              </div>
            </div>
          </div>
        </div>
        <div data-slot="hero-issue-controls">
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" :disabled="state.first" @click="controller.prev()">Back</button>
          <span role="status">{{ state.where }}</span>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" :disabled="state.last" @click="controller.next()">Turn the page</button>
        </div>
      </div>
    </div>
  </section>
</template>
