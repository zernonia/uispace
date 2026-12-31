<script setup lang="ts">
// Generated from registry/agent-run/agent-run.spec.mjs: edit the spec, then run `pnpm generate`.
// An agent’s plan as it happens: steps tick off, sub-agents nest under the step that started them, and your next messages wait in a queue.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAgentRun, type AgentStep, type AgentQueued } from '@uispace/core/agent-run'

const props = defineProps<{ steps: AgentStep[]; heading?: string; queue?: AgentQueued[] }>()
const emit = defineEmits<{ stop: [event: object]; unqueue: [event: { id: string }] }>()

const controller = createAgentRun({
  steps: props.steps,
  heading: props.heading,
  queue: props.queue,
  onStop: (event) => emit('stop', event),
  onUnqueue: (event) => emit('unqueue', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.steps, (value) => controller.setSteps(value))
watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.queue, (value) => controller.setQueue(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'agent-run', controller: controller, agent: {'actions':{'toggle':'Show or fold the steps inside a step: pass its id.','stop':'Ask the run to stop.','unqueue':'Take a waiting message out of the queue: pass its id.'},'confirm':{'stop':'Stop this run?'},'live':['rows','part','summary','queue','queued']} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="agent-run" data-us="" ref="root" :data-running="state.running ? '' : undefined">
    <header data-slot="agent-run-head">
      <svg data-slot="agent-run-ring" viewBox="0 0 20 20" aria-hidden="true" :style="{ '--part': state.part }">
        <circle cx="10" cy="10" r="7.5"></circle>
        <circle cx="10" cy="10" r="7.5" pathLength="1"></circle>
      </svg>
      <h3>{{ state.heading }}</h3>
      <span data-slot="agent-run-count" aria-live="polite">{{ state.summary }}</span>
      <button v-if="state.running" type="button" data-slot="agent-run-stop" data-agent-confirm="Stop this run?" @click="controller.stop()">Stop</button>
    </header>
    <ol data-slot="agent-run-steps">
      <li v-for="r in state.rows" :key="r.id" data-slot="agent-run-step" :data-status="r.status" :data-shut="r.shut ? '' : undefined" :inert="r.shut ? true : undefined" :style="{ '--depth': r.depth }">
        <div>
          <span data-slot="agent-run-mark" aria-hidden="true"></span>
          <span data-slot="agent-run-body">
            <b>{{ r.title }}</b>
            <span data-slot="sr-only">{{ r.word }}</span>
            <small v-if="r.detail">{{ r.detail }}</small>
          </span>
          <button v-if="r.parent" type="button" data-slot="agent-run-fold" :aria-expanded="r.open ? 'true' : 'false'" @click="controller.toggle(r.id)">
            {{ r.count }}
            <span data-slot="sr-only"> steps inside</span>
            <i aria-hidden="true"></i>
          </button>
          <time v-if="r.time">{{ r.time }}</time>
        </div>
      </li>
    </ol>
    <footer v-if="state.queue.length" data-slot="agent-run-queue">
      <small>{{ state.queued }}</small>
      <ul>
        <li v-for="q in state.queue" :key="q.id" :style="{ '--i': q.i }">
          <span>{{ q.text }}</span>
          <button type="button" aria-label="Remove from the queue" @click="controller.unqueue(q.id)"></button>
        </li>
      </ul>
    </footer>
  </section>
</template>
