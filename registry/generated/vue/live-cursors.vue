<script setup lang="ts">
// Generated from registry/live-cursors/live-cursors.spec.mjs: edit the spec, then run `pnpm generate`.
// Live cursors: teammates’ pointers drift over a shared canvas with their names, gliding on springs to wherever they look next; yours gets a label when you move in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLiveCursors, type Peer } from '@uispace/core/live-cursors'

const props = defineProps<{ peers: Peer[]; you?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createLiveCursors({
  peers: props.peers,
  you: props.you,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.peers, (value) => controller.setPeers(value))
watch(() => props.you, (value) => controller.setYou(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'live-cursors', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="live-cursors" data-us="" ref="root">
    <div data-slot="live-cursors-area" :data-me="state.me ? '' : undefined">
      <slot>

      </slot>
      <span v-for="p in state.peers" :key="p.id" data-slot="live-cursors-peer" aria-hidden="true" :style="{ '--hue': p.hue }"><i></i><b>{{ p.name }}</b></span>
      <span data-slot="live-cursors-you" aria-hidden="true"><b>{{ state.you }}</b></span>
    </div>
  </div>
</template>
