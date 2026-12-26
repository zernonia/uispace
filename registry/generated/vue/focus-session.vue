<script setup lang="ts">
// Generated from registry/focus-session/focus-session.spec.mjs: edit the spec, then run `pnpm generate`.
// A focus session: a timer beside today’s tasks; finished sessions are counted and ticked tasks fill the ring.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFocusSession, type Todo } from '@uispace/core/blocks/focus-session'
import Timer from './timer.vue'
import ProgressRing from './progress-ring.vue'
import TodoCheck from './todo-check.vue'

const props = defineProps<{ heading?: string; subheading?: string; tasks: Todo[]; minutes?: number }>()
const emit = defineEmits<{ session: [event: { sessions: number }] }>()

const controller = createFocusSession({
  heading: props.heading,
  subheading: props.subheading,
  tasks: props.tasks,
  minutes: props.minutes,
  onSession: (event) => emit('session', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.tasks, (value) => controller.setTasks(value))
watch(() => props.minutes, (value) => controller.setMinutes(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'focus-session', controller: controller, agent: {'actions':{'complete':'Count one finished focus session.','toggle':'Tick or untick a task: pass its id and true or false.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="focus-session" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="focus-session-grid">
      <article data-slot="block-panel" data-panel="timer">
        <header data-slot="block-panel-head"><h3>Focus</h3></header>
        <Timer :duration="state.duration" @complete="controller.complete()" />
        <div data-slot="focus-session-dots" aria-hidden="true">
          <i v-for="d in state.dots" :key="d.id" :data-on="d.on ? '' : undefined"></i>
        </div>
        <p data-slot="block-note" aria-live="polite">{{ state.sessionText }}</p>
      </article>
      <article data-slot="block-panel" data-panel="tasks">
        <header data-slot="block-panel-head"><h3>Today</h3></header>
        <div data-slot="focus-session-progress">
          <ProgressRing :value="state.percent" />
          <b>{{ state.doneText }}</b>
        </div>
        <TodoCheck :items="state.tasks" @toggle="controller.toggle($event.item.id, $event.done)" />
      </article>
    </div>
  </section>
</template>
