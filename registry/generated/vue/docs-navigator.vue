<script setup lang="ts">
// Generated from registry/docs-navigator/docs-navigator.spec.mjs: edit the spec, then run `pnpm generate`.
// Docs: the sidebar picks a page; the breadcrumb, title, text and last updated follow.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDocsNavigator, type DocPage, type SidebarGroup } from '@uispace/core/blocks/docs-navigator'
import Sidebar from './sidebar.vue'
import Breadcrumb from './breadcrumb.vue'
import RelativeTime from './relative-time.vue'

const props = defineProps<{ heading?: string; subheading?: string; groups: SidebarGroup[]; pages: DocPage[]; page?: string }>()
const emit = defineEmits<{ navigate: [event: { id: string }] }>()

const controller = createDocsNavigator({
  heading: props.heading,
  subheading: props.subheading,
  groups: props.groups,
  pages: props.pages,
  page: props.page,
  onNavigate: (event) => emit('navigate', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.groups, (value) => controller.setGroups(value))
watch(() => props.pages, (value) => controller.setPages(value))
watch(() => props.page, (value) => controller.setPage(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'docs-navigator', controller: controller, agent: {'actions':{'go':'Open a docs page: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="docs-navigator" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="docs-navigator-grid">
      <Sidebar collapse="none" :groups="state.groups" :value="state.value" @valueChange="controller.go($event.value)" />
      <article data-slot="docs-navigator-page" aria-live="polite">
        <Breadcrumb :items="state.crumbs" />
        <h3>{{ state.title }}</h3>
        <p v-for="t in state.text" :key="t.id">{{ t.t }}</p>
        <small>Updated <RelativeTime :date="state.updated" /></small>
      </article>
    </div>
  </section>
</template>
