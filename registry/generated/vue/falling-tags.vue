<script setup lang="ts">
// Generated from registry/falling-tags/falling-tags.spec.mjs: edit the spec, then run `pnpm generate`.
// Tags that drop in, knock about and settle in a heap. Pick one up and throw it, or press it to choose. For interests, skills and anything too dull as a list.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFallingTags, type FallingTag } from '@uispace/core/falling-tags'

const props = defineProps<{ items: FallingTag[]; gravity?: number; bounce?: number; label?: string }>()
const emit = defineEmits<{ select: [event: { item: FallingTag }] }>()

const controller = createFallingTags({
  items: props.items,
  gravity: props.gravity,
  bounce: props.bounce,
  label: props.label,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.gravity, (value) => controller.setGravity(value))
watch(() => props.bounce, (value) => controller.setBounce(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'falling-tags', controller: controller, agent: {'actions':{'pick':'Choose a tag: pass its id.','shake':'Throw them all in the air.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="falling-tags" role="group" data-us="" ref="root" :aria-label="state.label">
    <button v-for="x in state.items" :key="x.id" type="button" data-slot="falling-tags-tag" :data-id="x.id" :data-tinted="x.color ? '' : undefined" @click="controller.pick(x.id)" :style="{ '--tint': x.color ?? '' }">
      <img v-if="x.image" alt="" draggable="false" decoding="async" :src="x.image ?? ''" />
      <i v-if="x.icon" aria-hidden="true">{{ x.icon ?? '' }}</i>
      <span>{{ x.label }}</span>
    </button>
  </div>
</template>
