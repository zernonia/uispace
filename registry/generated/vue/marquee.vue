<script setup lang="ts">
// Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless row that drifts sideways and eases to a crawl while hovered.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMarquee } from '@uispace/core/marquee'

const props = defineProps<{ items: string[]; speed?: number }>()

const controller = createMarquee({
  items: props.items,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'marquee', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="marquee" data-us="" ref="root">
    <div data-slot="marquee-track">
      <span v-for="entry in state.loop" :key="entry.key" data-slot="marquee-item" :aria-hidden="entry.copy ? 'true' : undefined">{{ entry.item }}</span>
    </div>
  </div>
</template>
