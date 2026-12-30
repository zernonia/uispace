<script setup lang="ts">
// Generated from registry/dev-review/dev-review.spec.mjs: edit the spec, then run `pnpm generate`.
// A code review: the diff, the commits in the change, and Approve or Request changes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDevReview, type Commit } from '@uispace/core/blocks/dev-review'
import DiffViewer from './diff-viewer.vue'
import CommitList from './commit-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; original: string; changed: string; file?: string; commits: Commit[] }>()
const emit = defineEmits<{ review: [event: { verdict: 'approved' | 'changes' }] }>()

const controller = createDevReview({
  heading: props.heading,
  subheading: props.subheading,
  original: props.original,
  changed: props.changed,
  file: props.file,
  commits: props.commits,
  onReview: (event) => emit('review', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.original, (value) => controller.setOriginal(value))
watch(() => props.changed, (value) => controller.setChanged(value))
watch(() => props.file, (value) => controller.setFile(value))
watch(() => props.commits, (value) => controller.setCommits(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dev-review', controller: controller, agent: {'actions':{'review':'Give a verdict on the change: pass \'approved\' or \'changes\'.'},'confirm':{'review':'Give a verdict on the change.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dev-review" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="dev-review-bar" :data-verdict="state.verdict">
      <p aria-live="polite">{{ state.verdictText }}</p>
      <div data-slot="block-actions">
        <button type="button" data-slot="button" data-variant="outline" data-agent-confirm="Give a verdict on the change." :aria-pressed="state.changes ? 'true' : 'false'" @click="controller.review('changes')">Request changes</button>
        <button type="button" data-slot="button" data-agent-confirm="Give a verdict on the change." :aria-pressed="state.approved ? 'true' : 'false'" @click="controller.review('approved')">Approve</button>
      </div>
    </div>
    <div data-slot="dev-review-grid">
      <DiffViewer :original="state.original" :changed="state.changed" :file="state.file" />
      <CommitList :commits="state.commits" />
    </div>
  </section>
</template>
