<script setup lang="ts">
// Generated from registry/onboarding-setup/onboarding-setup.spec.mjs: edit the spec, then run `pnpm generate`.
// Onboarding: a ring of how far setup has got and what comes next, beside the checklist.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOnboardingSetup, type OnboardingTask } from '@uispace/core/blocks/onboarding-setup'
import ProgressRing from './progress-ring.vue'
import OnboardingChecklist from './onboarding-checklist.vue'

const props = defineProps<{ heading?: string; subheading?: string; tasks: OnboardingTask[]; listHeading?: string }>()
const emit = defineEmits<{ complete: [event: { id: string; done: number; total: number }] }>()

const controller = createOnboardingSetup({
  heading: props.heading,
  subheading: props.subheading,
  tasks: props.tasks,
  listHeading: props.listHeading,
  onComplete: (event) => emit('complete', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.tasks, (value) => controller.setTasks(value))
watch(() => props.listHeading, (value) => controller.setListHeading(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'onboarding-setup', controller: controller, agent: {'actions':{'complete':'Mark a setup step done: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="onboarding-setup" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="onboarding-setup-grid" :data-complete="state.complete ? '' : undefined">
      <div data-slot="onboarding-setup-progress">
        <ProgressRing :value="state.percent" />
        <b aria-live="polite">{{ state.progressText }}</b>
        <small>{{ state.nextText }}</small>
      </div>
      <OnboardingChecklist :tasks="state.tasks" :heading="state.listHeading" @complete="controller.complete($event.id)" />
    </div>
  </section>
</template>
