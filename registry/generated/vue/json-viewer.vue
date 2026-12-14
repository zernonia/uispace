<script setup lang="ts">
// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createJsonViewer } from '@uispace/core/json-viewer'

const props = defineProps<{ data: unknown; expand?: number; label?: string }>()

const controller = createJsonViewer({
  data: props.data,
  expand: props.expand,
  label: props.label,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.expand, (value) => controller.setExpand(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'json-viewer', controller: controller, agent: {'actions':{'toggle':'Fold or unfold a node: pass its path.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="json-viewer" role="tree" aria-label="JSON" ref="root">
    <div v-for="r in state.rows" :key="r.id" data-slot="json-viewer-row" :role="r.close ? 'none' : 'treeitem'" :aria-expanded="r.branch ? (r.open ? 'true' : 'false') : undefined" :style="{ '--depth': r.depth, '--i': r.i }">
      <template v-if="r.branch">
        <button type="button" data-slot="json-viewer-toggle" :aria-label="r.open ? 'Fold' : 'Unfold'" :data-open="r.open ? '' : undefined" @click="controller.toggle(r.path)"></button>
      </template>
      <template v-else>
        <span data-slot="json-viewer-spacer"></span>
      </template>
      <span v-if="r.key" data-slot="json-viewer-key">{{ r.key }}:</span>
      <span data-slot="json-viewer-value" :data-type="r.type">{{ r.value }}</span>
      <span v-if="r.comma" data-slot="json-viewer-comma">,</span>
    </div>
  </div>
</template>
