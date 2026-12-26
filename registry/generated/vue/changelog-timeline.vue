<script setup lang="ts">
// Generated from registry/changelog-timeline/changelog-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Releases on a timeline whose line fills as you scroll down it, lighting each release as it passes; older ones load in below.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createChangelogTimeline, type Release } from '@uispace/core/blocks/changelog-timeline'

const props = defineProps<{ title: string; subtitle?: string; items: Release[]; limit?: number }>()

const controller = createChangelogTimeline({
  title: props.title,
  subtitle: props.subtitle,
  items: props.items,
  limit: props.limit,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.limit, (value) => controller.setLimit(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'changelog-timeline', controller: controller, agent: {'actions':{'more':'Load older releases.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="changelog-timeline" data-block="" data-us="" ref="root" :style="{ '--progress': state.progress }">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <ol data-slot="changelog-timeline-list">
      <li v-for="e in state.entries" :key="e.id" data-slot="changelog-timeline-entry" :data-id="e.id" :data-passed="e.passed ? '' : undefined">
        <div data-slot="changelog-timeline-when"><time :datetime="e.date">{{ e.when }}</time></div>
        <span data-slot="changelog-timeline-dot" aria-hidden="true"></span>
        <div data-slot="changelog-timeline-body">
          <p data-slot="changelog-timeline-tags">
            <span data-slot="changelog-timeline-version">{{ e.version }}</span>
            <span data-slot="changelog-timeline-tag" :data-tag="e.tag">{{ e.tag }}</span>
          </p>
          <h3>{{ e.title }}</h3>
          <ul><li v-for="c in e.changes" :key="c.id">{{ c.text }}</li></ul>
        </div>
      </li>
    </ol>
    <div v-if="state.more" data-slot="changelog-timeline-more">
      <button type="button" data-slot="button" data-variant="outline" @click="controller.more()">{{ state.rest }}</button>
    </div>
  </section>
</template>
