<script setup lang="ts">
// Generated from registry/features-steps/features-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// How it works, in numbered steps joined by a line that draws from one to the next as the section comes into view.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeaturesSteps, type Step } from '@uispace/core/blocks/features-steps'

const props = defineProps<{ title: string; subtitle?: string; items: Step[] }>()

const controller = createFeaturesSteps({
  title: props.title,
  subtitle: props.subtitle,
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'features-steps', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="features-steps" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined" :style="{ '--count': state.count }">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <ol data-slot="features-steps-list">
      <li v-for="s in state.items" :key="s.id" data-slot="features-steps-item" :style="{ '--i': s.index }">
        <span data-slot="features-steps-number" aria-hidden="true">{{ s.number }}</span>
        <h3>{{ s.title }}</h3>
        <p>{{ s.text }}</p>
      </li>
    </ol>
  </section>
</template>
