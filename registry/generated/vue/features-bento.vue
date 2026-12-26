<script setup lang="ts">
// Generated from registry/features-bento/features-bento.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento grid of feature tiles in different sizes that rise in one after another as the section comes into view.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeaturesBento, type BentoTile } from '@uispace/core/blocks/features-bento'

const props = defineProps<{ title: string; subtitle?: string; items: BentoTile[] }>()

const controller = createFeaturesBento({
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
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'features-bento', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="features-bento" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <div data-slot="features-bento-grid">
      <article v-for="t in state.items" :key="t.id" data-slot="features-bento-tile" :data-size="t.size" :style="{ '--i': t.index }">
        <strong v-if="t.stat" data-slot="features-bento-stat">{{ t.stat }}</strong>
        <h3>{{ t.title }}</h3>
        <p>{{ t.text }}</p>
      </article>
    </div>
  </section>
</template>
