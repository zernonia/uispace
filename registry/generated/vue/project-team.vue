<script setup lang="ts">
// Generated from registry/project-team/project-team.spec.mjs: edit the spec, then run `pnpm generate`.
// A project and its people: hover the work for a preview and the faces for who they are.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createProjectTeam, type PreviewItem, type TooltipPerson } from '@uispace/core/blocks/project-team'
import HoverPreview from './hover-preview.vue'
import AnimatedTooltip from './animated-tooltip.vue'

const props = defineProps<{ heading?: string; subheading?: string; projects: PreviewItem[]; people: TooltipPerson[]; note?: string }>()

const controller = createProjectTeam({
  heading: props.heading,
  subheading: props.subheading,
  projects: props.projects,
  people: props.people,
  note: props.note,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.projects, (value) => controller.setProjects(value))
watch(() => props.people, (value) => controller.setPeople(value))
watch(() => props.note, (value) => controller.setNote(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'project-team', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="project-team" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="project-team-grid">
      <article data-slot="block-panel" data-panel="work">
        <header data-slot="block-panel-head"><h3>Selected work</h3></header>
        <HoverPreview :items="state.projects" />
      </article>
      <div data-slot="project-team-people">
        <small>{{ state.count }}</small>
        <AnimatedTooltip :items="state.people" />
        <p>{{ state.note }}</p>
      </div>
    </div>
  </section>
</template>
