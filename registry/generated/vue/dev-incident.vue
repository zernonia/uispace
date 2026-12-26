<script setup lang="ts">
// Generated from registry/dev-incident/dev-incident.spec.mjs: edit the spec, then run `pnpm generate`.
// An incident in progress: status and stage, responders, and a timeline; Post update moves it on until it is resolved.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDevIncident, type Step, type LogLine, type Avatar } from '@uispace/core/blocks/dev-incident'
import Status from './status.vue'
import AvatarStack from './avatar-stack.vue'
import Steps from './steps.vue'
import LogViewer from './log-viewer.vue'

const props = defineProps<{ heading?: string; subheading?: string; title: string; steps: Step[]; current?: number; lines: LogLine[]; responders: Avatar[]; updates?: string[] }>()
const emit = defineEmits<{ resolve: [event: { title: string }] }>()

const controller = createDevIncident({
  heading: props.heading,
  subheading: props.subheading,
  title: props.title,
  steps: props.steps,
  current: props.current,
  lines: props.lines,
  responders: props.responders,
  updates: props.updates,
  onResolve: (event) => emit('resolve', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.steps, (value) => controller.setSteps(value))
watch(() => props.current, (value) => controller.setCurrent(value))
watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.responders, (value) => controller.setResponders(value))
watch(() => props.updates, (value) => controller.setUpdates(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dev-incident', controller: controller, agent: {'actions':{'next':'Post the next update, moving the incident on a stage.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dev-incident" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="dev-incident-head">
      <div>
        <h3>{{ state.title }}</h3>
        <Status :status="state.status" :label="state.statusLabel" />
      </div>
      <AvatarStack :items="state.responders" :max="4" />
    </div>
    <Steps :items="state.steps" :current="state.current" />
    <div data-slot="block-actions">
      <small>Timeline</small>
      <button type="button" data-slot="button" :disabled="state.resolved" @click="controller.next()">{{ state.nextLabel }}</button>
    </div>
    <LogViewer heading="incident" :lines="state.lines" />
  </section>
</template>
