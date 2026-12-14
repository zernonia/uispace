<script setup lang="ts">
// Generated from registry/logos-cycle/logos-cycle.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLogosCycle } from '@uispace/core/blocks/logos-cycle'

const props = defineProps<{ heading?: string; logos: string[]; visible?: number }>()

const controller = createLogosCycle({
  heading: props.heading,
  logos: props.logos,
  visible: props.visible,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.logos, (value) => controller.setLogos(value))
watch(() => props.visible, (value) => controller.setVisible(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'logos-cycle', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="logos-cycle" data-block="" ref="root">
    <p data-slot="logos-cycle-title">{{ state.heading }}</p>
    <ul data-slot="logos-cycle-grid">
      <li v-for="c in state.cells" :key="c.key" data-slot="logos-cycle-cell"><span>{{ c.name }}</span></li>
    </ul>
  </section>
</template>
