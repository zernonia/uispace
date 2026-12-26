<script setup lang="ts">
// Generated from registry/avatar-stack/avatar-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Overlapping avatars that fan out on hover, with a count for the rest.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAvatarStack, type Avatar } from '@uispace/core/avatar-stack'

const props = defineProps<{ items: Avatar[]; max?: number }>()

const controller = createAvatarStack({
  items: props.items,
  max: props.max,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.max, (value) => controller.setMax(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'avatar-stack', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="avatar-stack" data-us="" ref="root">
    <span v-for="person in state.shown" :key="person.id" data-slot="avatar-stack-item" role="img" :title="person.name" :aria-label="person.name" :style="{ '--avatar-color': person.color }">
      <img v-if="person.src" data-slot="avatar-stack-image" alt="" draggable="false" decoding="async" :src="person.src" />
      {{ person.initials }}
    </span>
    <span v-if="state.more > 0" data-slot="avatar-stack-more">{{ state.moreLabel }}</span>
  </div>
</template>
