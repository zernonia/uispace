<script setup lang="ts">
// Generated from registry/careers-list/careers-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Open roles with team chips and a search that filter as you type, a count that follows, and rows whose arrow slides on hover.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCareersList, type Job } from '@uispace/core/blocks/careers-list'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading: string; subheading?: string; jobs: Job[] }>()
const emit = defineEmits<{ apply: [event: { id: string }] }>()

const controller = createCareersList({
  heading: props.heading,
  subheading: props.subheading,
  jobs: props.jobs,
  onApply: (event) => emit('apply', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.jobs, (value) => controller.setJobs(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'careers-list', controller: controller, agent: {'actions':{'team':'Show one team’s roles: pass the team id from state.','apply':'Start an application for a role: pass the role id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="careers-list" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="careers-list-tools">
      <RadioGroup data-part="careers-list-teams" data-variant="chips" aria-label="Team" :value="state.teamPick" @value-change="($value: any) => controller.team($value)">
        <Radio v-for="t in state.teams" :key="t.id" :value="t.id">{{ t.label }}<small>{{ t.n }}</small></Radio>
      </RadioGroup>
      <label data-slot="careers-list-search">
        <span aria-hidden="true"></span>
        <input type="search" placeholder="Search roles" aria-label="Search roles" />
      </label>
    </div>
    <p data-slot="careers-list-count" aria-live="polite">{{ state.count }}</p>
    <ul data-slot="careers-list-jobs">
      <li v-for="j in state.jobs" :key="j.id" :style="{ '--i': j.i }">
        <button type="button" data-slot="careers-list-job" @click="controller.apply(j.id)">
          <span data-slot="careers-list-title"><b>{{ j.title }}</b><em v-if="j.isNew">New</em></span>
          <span data-slot="careers-list-team">{{ j.team }}</span>
          <span data-slot="careers-list-where">{{ j.location }} · {{ j.type }}</span>
          <i aria-hidden="true"></i>
        </button>
      </li>
    </ul>
    <p v-if="state.empty" data-slot="careers-list-empty">No roles match. Try another team or search.</p>
  </section>
</template>
