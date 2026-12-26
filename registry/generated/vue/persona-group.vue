<script setup lang="ts">
// Generated from registry/persona-group/persona-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A room of personas that pays attention: everyone looks at whoever is speaking, or at the one you point at.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPersonaGroup, type PersonaPerson } from '@uispace/core/persona-group'

const props = defineProps<{ people: PersonaPerson[]; speaking?: string | null; label?: string }>()
const emit = defineEmits<{ select: [event: { person: PersonaPerson }] }>()

const controller = createPersonaGroup({
  people: props.people,
  speaking: props.speaking,
  label: props.label,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.people, (value) => controller.setPeople(value))
watch(() => props.speaking, (value) => controller.setSpeaking(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'persona-group', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <ul data-slot="persona-group" data-us="" ref="root" :aria-label="state.label">
    <li v-for="one in state.items" :key="one.id">
      <button type="button" data-slot="persona-group-item" :data-id="one.id" :data-speaking="one.speaking ? '' : undefined" :aria-label="one.says">
        <span data-slot="persona-group-face">
          <img data-slot="persona-picture" alt="" draggable="false" :src="one.src" />
        </span>
        <span data-slot="persona-group-name">{{ one.text }}</span>
      </button>
    </li>
  </ul>
</template>
