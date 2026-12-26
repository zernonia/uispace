<script setup lang="ts">
// Generated from registry/animated-tooltip/animated-tooltip.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of avatars; hovering one springs up a name card that swings with the pointer like it hangs from a thread.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAnimatedTooltip, type TooltipPerson } from '@uispace/core/animated-tooltip'

const props = defineProps<{ items: TooltipPerson[] }>()

const controller = createAnimatedTooltip({
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'animated-tooltip', controller: controller, agent: {'actions':{'focusItem':'Show the name card of one avatar: pass its id, or null to hide it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="animated-tooltip" data-us="" ref="root">
    <button v-for="person in state.items" :key="person.id" type="button" data-slot="animated-tooltip-item" :data-id="person.id" @focus="controller.focusItem(person.id)" @blur="controller.focusItem(null)" :style="{ '--person-color': person.color }">
      <img v-if="person.image" data-slot="animated-tooltip-image" alt="" draggable="false" decoding="async" :src="person.image" />
      <span aria-hidden="true">{{ person.initials }}</span>
      <span data-slot="sr-only">{{ person.name + ', ' + person.role }}</span>
      <span v-if="state.hovered === person.id" data-slot="animated-tooltip-card" role="tooltip"><b>{{ person.name }}</b><small>{{ person.role }}</small></span>
    </button>
  </div>
</template>
