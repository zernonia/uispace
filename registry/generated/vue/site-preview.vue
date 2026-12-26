<script setup lang="ts">
// Generated from registry/site-preview/site-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A site preview: browser tabs over a page; picking a tab shows that page.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSitePreview, type PreviewPage } from '@uispace/core/blocks/site-preview'
import BrowserTabs from './browser-tabs.vue'

const props = defineProps<{ heading?: string; subheading?: string; pages: PreviewPage[] }>()
const emit = defineEmits<{ open: [event: { id: string }] }>()

const controller = createSitePreview({
  heading: props.heading,
  subheading: props.subheading,
  pages: props.pages,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.pages, (value) => controller.setPages(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'site-preview', controller: controller, agent: {'actions':{'open':'Show a page: pass the tab id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="site-preview" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="site-preview-window">
      <BrowserTabs :tabs="state.tabs" @select="controller.open($event.id)" />
      <div data-slot="site-preview-page" aria-live="polite" :style="{ '--hue': state.hue }">
        <img v-if="state.image" alt="" decoding="async" :src="state.image" />
        <div><h3>{{ state.title }}</h3><p>{{ state.text }}</p></div>
      </div>
    </div>
  </section>
</template>
