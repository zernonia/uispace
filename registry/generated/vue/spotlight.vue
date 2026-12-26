<script setup lang="ts">
// Generated from registry/spotlight/spotlight.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of cards a soft light follows across, lighting borders and surfaces as it passes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSpotlight, type SpotlightItem } from '@uispace/core/spotlight'

const props = defineProps<{ items: SpotlightItem[] }>()

const controller = createSpotlight({
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'spotlight', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="spotlight" data-us="" ref="root">
    <article v-for="item in state.items" :key="item.id" data-slot="spotlight-card">
      <span v-if="item.icon" data-slot="spotlight-icon" aria-hidden="true" :data-hue="item.hue === undefined ? undefined : ''" :style="{ '--hue': item.hue ?? 0 }">{{ item.icon ?? '' }}</span>
      <h3 data-slot="spotlight-title">{{ item.title }}</h3>
      <p v-if="item.body" data-slot="spotlight-body">{{ item.body }}</p>
    </article>
  </div>
</template>
