<script setup lang="ts">
// Generated from registry/photo-sphere/photo-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// Photographs all round a globe. Flick it and it spins on; press one and it comes to the front with its name.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPhotoSphere, type SpherePhoto } from '@uispace/core/photo-sphere'

const props = defineProps<{ items: SpherePhoto[]; spin?: number; label?: string }>()
const emit = defineEmits<{ select: [event: { item: SpherePhoto }] }>()

const controller = createPhotoSphere({
  items: props.items,
  spin: props.spin,
  label: props.label,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.spin, (value) => controller.setSpin(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'photo-sphere', controller: controller, agent: {'actions':{'pick':'Bring a photo to the front: pass its id.','clear':'Put it back.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="photo-sphere" role="group" data-us="" ref="root" :aria-label="state.label" :data-picked="state.picked ? '' : undefined">
    <div data-slot="photo-sphere-ball">
      <button v-for="t in state.tiles" :key="t.key" type="button" data-slot="photo-sphere-tile" :data-at="t.at" :tabindex="t.real ? 0 : -1" :aria-hidden="t.real ? undefined : 'true'" :aria-label="t.label" :data-on="t.on ? '' : undefined" @click="controller.pick(t.id, t.at)" :style="{ '--lon': t.lon, '--lat': t.lat }">
        <img alt="" draggable="false" decoding="async" :src="t.image" />
      </button>
    </div>
    <p data-slot="photo-sphere-label" role="status">{{ state.picked }}</p>
  </div>
</template>
