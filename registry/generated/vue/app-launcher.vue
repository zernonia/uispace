<script setup lang="ts">
// Generated from registry/app-launcher/app-launcher.spec.mjs: edit the spec, then run `pnpm generate`.
// A desktop: apps in a dock open their window, and a radial menu holds quick actions.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAppLauncher, type DockItem, type RadialItem } from '@uispace/core/blocks/app-launcher'
import RadialMenu from './radial-menu.vue'
import Dock from './dock.vue'

const props = defineProps<{ heading?: string; subheading?: string; apps: DockItem[]; actions: RadialItem[] }>()
const emit = defineEmits<{ open: [event: { id: string }] }>()

const controller = createAppLauncher({
  heading: props.heading,
  subheading: props.subheading,
  apps: props.apps,
  actions: props.actions,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.apps, (value) => controller.setApps(value))
watch(() => props.actions, (value) => controller.setActions(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'app-launcher', controller: controller, agent: {'actions':{'open':'Open an app window: pass the app id.','close':'Close the open window.','action':'Run a quick action from the radial menu: pass its label.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="app-launcher" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="app-launcher-desk">
      <div v-if="state.open" data-slot="app-launcher-window" role="dialog" :aria-label="state.title" :style="{ '--app': state.color }">
        <header>
          <button type="button" aria-label="Close" @click="controller.close()"></button>
          <i></i>
          <i></i>
          <b>{{ state.title }}</b>
        </header>
        <div>
          <span aria-hidden="true">{{ state.icon }}</span>
          <p>{{ state.title }} is open.</p>
        </div>
      </div>
      <div data-slot="app-launcher-menu">
        <RadialMenu :items="state.actions" @select="controller.action($event.item.label)" />
        <small aria-live="polite">{{ state.last }}</small>
      </div>
      <Dock :items="state.apps" @select="controller.open($event.item.id)" />
    </div>
  </section>
</template>
