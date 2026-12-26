<script setup lang="ts">
// Generated from registry/orbit/orbit.spec.mjs: edit the spec, then run `pnpm generate`.
// People, logos or tools circling a centre on their rings. They slow to a stop under the pointer, so any of them can be read and pressed.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOrbit, type OrbitItem } from '@uispace/core/orbit'

const props = defineProps<{ items: OrbitItem[]; seconds?: number; rings?: number; label?: string }>()
const emit = defineEmits<{ select: [event: { item: OrbitItem }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createOrbit({
  items: props.items,
  seconds: props.seconds,
  rings: props.rings,
  label: props.label,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.seconds, (value) => controller.setSeconds(value))
watch(() => props.rings, (value) => controller.setRings(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'orbit', controller: controller, agent: {'actions':{'pick':'Choose one: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="orbit" role="group" data-us="" ref="root" :aria-label="state.label" :data-reading="state.on ? '' : undefined">
    <span v-for="g in state.rings" :key="g.id" data-slot="orbit-ring" aria-hidden="true" :style="{ '--r': g.r }"></span>
    <div data-slot="orbit-centre">
      <slot>

      </slot>
    </div>
    <button v-for="x in state.items" :key="x.id" type="button" data-slot="orbit-item" :data-id="x.id" :data-on="x.on ? '' : undefined" :aria-label="x.label" @click="controller.pick(x.id)" :style="{ '--at': x.at, '--r': x.r, '--dir': x.dir, '--i': x.i, '--tint': x.color }">
      <span data-slot="orbit-face">
        <template v-if="x.image">
          <img alt="" draggable="false" decoding="async" :src="x.image" />
        </template>
        <template v-else>
          <i aria-hidden="true">{{ x.icon }}</i>
        </template>
      </span>
      <span data-slot="orbit-card" aria-hidden="true">
        <b>{{ x.label }}</b>
        <small v-if="x.text">{{ x.text }}</small>
      </span>
    </button>
  </div>
</template>
