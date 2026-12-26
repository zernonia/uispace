<script setup lang="ts">
// Generated from registry/signature-pad/signature-pad.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import { createSignaturePad } from '@uispace/core/signature-pad'

const props = defineProps<{  }>()
const emit = defineEmits<{ change: [event: { empty: boolean; dataUrl: string }] }>()

const controller = createSignaturePad({

  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'signature-pad', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','clear':'Clear the signature.','toDataURL':'Read the signature as a PNG data URL.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="signature-pad" data-us="" ref="root" :data-empty-pad="state.empty ? '' : undefined">
    <div data-slot="signature-pad-surface" role="img" :aria-label="state.empty ? 'Signature, empty' : 'Signature'">
      <canvas data-slot="signature-pad-canvas" aria-hidden="true"></canvas>
    </div>
    <span v-if="state.empty" data-slot="signature-pad-hint" aria-hidden="true">Sign here</span>
    <span data-slot="signature-pad-line" aria-hidden="true"></span>
    <div data-slot="signature-pad-actions">
      <button type="button" data-slot="signature-pad-undo" :disabled="state.empty" @click="controller.undo()">Undo</button>
      <button type="button" data-slot="signature-pad-clear" :disabled="state.empty" @click="controller.clear()">Clear</button>
    </div>
  </div>
</template>
