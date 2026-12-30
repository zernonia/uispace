<script setup lang="ts">
// Generated from registry/release-checklist/release-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// A release checklist: tick the steps, and Release opens up once every one is done.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createReleaseChecklist, type Todo } from '@uispace/core/blocks/release-checklist'
import ProgressRing from './progress-ring.vue'
import RelativeTime from './relative-time.vue'
import TodoCheck from './todo-check.vue'

const props = defineProps<{ heading?: string; subheading?: string; version: string; items: Todo[]; last?: string }>()
const emit = defineEmits<{ release: [event: { version: string }] }>()

const controller = createReleaseChecklist({
  heading: props.heading,
  subheading: props.subheading,
  version: props.version,
  items: props.items,
  last: props.last,
  onRelease: (event) => emit('release', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.version, (value) => controller.setVersion(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.last, (value) => controller.setLast(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'release-checklist', controller: controller, agent: {'actions':{'toggle':'Tick or untick a step: pass its id and true or false.','release':'Release. Every step must be ticked first.'},'confirm':{'release':'Release.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="release-checklist" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="release-checklist-card" :data-released="state.released ? '' : undefined">
      <header>
        <ProgressRing :value="state.percent" />
        <div>
          <b>{{ state.version }}</b>
          <small>{{ state.doneText }}</small>
        </div>
        <small data-slot="release-checklist-last">{{ state.lastLabel }} <RelativeTime :date="state.last" /></small>
      </header>
      <TodoCheck :items="state.items" @toggle="controller.toggle($event.item.id, $event.done)" />
      <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Release." :disabled="!state.ready" @click="controller.release()">{{ state.buttonLabel }}</button>
    </div>
  </section>
</template>
