<script setup lang="ts">
// Generated from registry/shortcuts-panel/shortcuts-panel.spec.mjs: edit the spec, then run `pnpm generate`.
// Keyboard shortcuts, searchable, with a macOS / Windows switch that rewrites the keys.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createShortcutsPanel, type ShortcutGroup } from '@uispace/core/blocks/shortcuts-panel'
import Kbd from './kbd.vue'
import ToggleGroup from './toggle-group.vue'
import ShortcutList from './shortcut-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; groups: ShortcutGroup[]; platform?: 'mac' | 'windows' }>()
const emit = defineEmits<{ platformChange: [event: { platform: string }] }>()

const controller = createShortcutsPanel({
  heading: props.heading,
  subheading: props.subheading,
  groups: props.groups,
  platform: props.platform,
  onPlatformChange: (event) => emit('platformChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.groups, (value) => controller.setGroups(value))
watch(() => props.platform, (value) => controller.setPlatform(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'shortcuts-panel', controller: controller, agent: {'actions':{'platform':'Show the keys for a platform: pass [\'mac\'] or [\'windows\'].'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="shortcuts-panel" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="shortcuts-panel-bar">
      <p>Open this anytime with <Kbd :keys="state.hint" /></p>
      <ToggleGroup :items="state.platforms" :value="state.value" @valueChange="controller.platform($event.value)" />
    </div>
    <ShortcutList placeholder="Search shortcuts" :groups="state.groups" />
    <p data-slot="block-note">{{ state.count }}</p>
  </section>
</template>
