<script setup lang="ts">
// Generated from registry/hero-projects/hero-projects.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a portfolio: a list of projects beside one large photo, which wipes to the project under the pointer or the arrow keys.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroProjects, type ProjectItem } from '@uispace/core/blocks/hero-projects'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading: string; subheading?: string; primary?: string; note?: string; projects: ProjectItem[]; label?: string }>()
const emit = defineEmits<{ action: [event: { action: 'primary' }]; view: [event: { id: string }] }>()

const controller = createHeroProjects({
  heading: props.heading,
  subheading: props.subheading,
  primary: props.primary,
  note: props.note,
  projects: props.projects,
  label: props.label,
  onAction: (event) => emit('action', event),
  onView: (event) => emit('view', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.projects, (value) => controller.setProjects(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-projects', controller: controller, agent: {'actions':{'show':'Show a project’s photo: pass its id.','act':'Follow the button.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-projects" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-projects-side">
      <h1>{{ state.heading }}</h1>
      <p v-if="state.subheading" data-slot="hero-projects-subheading">{{ state.subheading }}</p>
      <RadioGroup data-part="hero-projects-list" :aria-label="state.label" :value="state.active" @value-change="($value: any) => controller.show($value)">
        <Radio v-for="p in state.projects" :key="p.id" :data-project="p.id" :value="p.id">
          <span><b>{{ p.name }}</b><small>{{ p.text }}</small></span>
          <time v-if="p.year">{{ p.year }}</time>
        </Radio>
      </RadioGroup>
      <div data-slot="hero-projects-foot">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act()">{{ state.primary }}</button>
        <p v-if="state.note">{{ state.note }}</p>
      </div>
    </div>
    <div data-slot="hero-projects-photos">
      <img v-for="p in state.projects" :key="p.id" draggable="false" decoding="async" :src="p.image" :alt="p.alt" :data-on="p.on ? '' : undefined" :aria-hidden="p.hidden ? 'true' : undefined" :style="{ '--z': p.z }" />
    </div>
  </section>
</template>
