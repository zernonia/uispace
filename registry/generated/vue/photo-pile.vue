<script setup lang="ts">
// Generated from registry/photo-pile/photo-pile.spec.mjs: edit the spec, then run `pnpm generate`.
// Prints scattered on a table. Pick one up, throw it and it slides to a stop; one press lays them all out in rows.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPhotoPile, type PilePhoto } from '@uispace/core/photo-pile'

const props = defineProps<{ photos: PilePhoto[]; label?: string }>()
const emit = defineEmits<{ pick: [event: { id: string }] }>()

const controller = createPhotoPile({
  photos: props.photos,
  label: props.label,
  onPick: (event) => emit('pick', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.photos, (value) => controller.setPhotos(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'photo-pile', controller: controller, agent: {'actions':{'toggle':'Lay the photos out in rows, or scatter them.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="photo-pile" role="group" data-us="" ref="root" :aria-label="state.label">
    <div data-slot="photo-pile-table">
      <figure v-for="p in state.photos" :key="p.id" data-slot="photo-pile-print" tabindex="0" role="group" :data-id="p.id" :aria-label="p.label" :style="{ '--i': p.i }">
        <img draggable="false" decoding="async" :src="p.image" :alt="p.alt" />
        <figcaption v-if="p.caption" aria-hidden="true">{{ p.caption }}</figcaption>
      </figure>
    </div>
    <button type="button" data-slot="photo-pile-tidy" @click="controller.toggle()">{{ state.tidy ? 'Scatter' : 'Tidy up' }}</button>
  </section>
</template>
