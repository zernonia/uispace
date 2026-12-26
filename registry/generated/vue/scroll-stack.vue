<script setup lang="ts">
// Generated from registry/scroll-stack/scroll-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that pin and pile up as you scroll, each sinking back as the next lands on it. For features, chapters or case studies.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createScrollStack, type ScrollStackItem } from '@uispace/core/scroll-stack'

const props = defineProps<{ items: ScrollStackItem[]; depth?: number; label?: string }>()

const controller = createScrollStack({
  items: props.items,
  depth: props.depth,
  label: props.label,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.depth, (value) => controller.setDepth(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'scroll-stack', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="scroll-stack" role="list" data-us="" ref="root" :aria-label="state.label">
    <div v-for="x in state.items" :key="x.id" data-slot="scroll-stack-item" role="listitem" :style="{ '--i': x.i }">
      <article data-slot="scroll-stack-card" :style="{ '--tint': x.color }">
        <div data-slot="scroll-stack-words">
          <small v-if="x.eyebrow">{{ x.eyebrow }}</small>
          <h3>{{ x.title }}</h3>
          <p v-if="x.text">{{ x.text }}</p>
        </div>
        <img v-if="x.image" alt="" draggable="false" decoding="async" :src="x.image" />
      </article>
    </div>
  </div>
</template>
