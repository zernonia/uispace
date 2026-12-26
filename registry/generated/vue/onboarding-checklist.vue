<script setup lang="ts">
// Generated from registry/onboarding-checklist/onboarding-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// An onboarding checklist: a ring fills as steps are done, the open step shows its detail and action, and finishing everything swaps in a well-done note.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOnboardingChecklist, type OnboardingTask } from '@uispace/core/onboarding-checklist'

const props = defineProps<{ tasks: OnboardingTask[]; heading?: string }>()
const emit = defineEmits<{ complete: [event: { id: string }] }>()

const controller = createOnboardingChecklist({
  tasks: props.tasks,
  heading: props.heading,
  onComplete: (event) => emit('complete', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.tasks, (value) => controller.setTasks(value))
watch(() => props.heading, (value) => controller.setHeading(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'onboarding-checklist', controller: controller, agent: {'actions':{'choose':'Open a step by its id, to show its detail.','complete':'Mark a step done by its id.','reset':'Mark every step not done.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="onboarding-checklist" data-us="" ref="root" :data-finished="state.finished ? '' : undefined">
    <header data-slot="onboarding-checklist-head">
      <span data-slot="onboarding-checklist-ring" aria-hidden="true" :style="{ '--pct': state.pct }"></span>
      <div>
        <h3>{{ state.heading }}</h3>
        <small>{{ state.count }} done</small>
      </div>
    </header>
    <template v-if="state.finished">
      <div data-slot="onboarding-checklist-done">
        <b>You’re all set</b>
        <p>Everything is in place. Time to build something.</p>
        <button type="button" data-slot="button" data-variant="ghost" @click="controller.reset()">Start over</button>
      </div>
    </template>
    <template v-else>
      <ol data-slot="onboarding-checklist-tasks">
        <li v-for="t in state.tasks" :key="t.id" data-slot="onboarding-checklist-task" :data-done="t.done ? '' : undefined" :data-open="t.open ? '' : undefined" :style="{ '--i': t.i }">
          <button type="button" data-slot="onboarding-checklist-title" :aria-expanded="t.open ? 'true' : 'false'" :disabled="t.done" @click="controller.choose(t.id)">
            <span data-slot="onboarding-checklist-check" aria-hidden="true"></span>
            {{ t.title }}
          </button>
          <div v-if="t.open" data-slot="onboarding-checklist-detail">
            <p>{{ t.text }}</p>
            <button type="button" data-slot="button" data-variant="solid" data-size="sm" @click="controller.complete(t.id)">{{ t.action }}</button>
          </div>
        </li>
      </ol>
    </template>
  </section>
</template>
