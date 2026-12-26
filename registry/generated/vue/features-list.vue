<script setup lang="ts">
// Generated from registry/features-list/features-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading beside a numbered list of features; the row under the pointer or focus opens to its detail while the rest close.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeaturesList, type ListFeature } from '@uispace/core/blocks/features-list'

const props = defineProps<{ heading: string; subheading?: string; eyebrow?: string; items: ListFeature[]; button?: string }>()
const emit = defineEmits<{ action: [event: Record<string, never>] }>()

const controller = createFeaturesList({
  heading: props.heading,
  subheading: props.subheading,
  eyebrow: props.eyebrow,
  items: props.items,
  button: props.button,
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.eyebrow, (value) => controller.setEyebrow(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.button, (value) => controller.setButton(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'features-list', controller: controller, agent: {'actions':{'open':'Open one feature’s detail: pass its id.','action':'Follow the section’s button.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="features-list" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="features-list-copy">
      <p v-if="state.eyebrow" data-slot="block-eyebrow">{{ state.eyebrow }}</p>
      <h2>{{ state.heading }}</h2>
      <p>{{ state.subheading }}</p>
      <button v-if="state.button" type="button" data-slot="button" data-variant="outline" @click="controller.action()">{{ state.button }}</button>
    </div>
    <ul data-slot="features-list-items">
      <li v-for="it in state.items" :key="it.id" data-slot="features-list-item" :data-open="it.on ? '' : undefined" @pointerenter="controller.open(it.id)" :style="{ '--i': it.i }">
        <button type="button" :aria-expanded="it.on ? 'true' : 'false'" @focus="controller.open(it.id)" @click="controller.open(it.id)">
          <span>{{ it.n }}</span>
          <b>{{ it.title }}</b>
          <em v-if="it.tag">{{ it.tag }}</em>
        </button>
        <div data-slot="features-list-detail"><p>{{ it.text }}</p></div>
      </li>
    </ul>
  </section>
</template>
