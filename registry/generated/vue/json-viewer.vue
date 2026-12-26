<script setup lang="ts">
// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createJsonViewer } from '@uispace/core/json-viewer'

import { Tree, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/vue/tree'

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
  <div data-slot="json-viewer" data-us="" ref="root">
    <Tree data-part="json-viewer-tree" aria-label="JSON" mode="none" :items="state.items" :expanded="state.expanded" @expanded-change="($value: any) => controller.setExpanded($value)">
      <TreeItem v-for="r in state.rows" :key="r.id" data-part="json-viewer-row" :style="{ '--depth': r.depth, '--i': r.i }" :value="r.path">
        <TreeItemLabel data-part="json-viewer-label">
          <template v-if="r.branch">
            <TreeItemIndicator data-part="json-viewer-toggle"></TreeItemIndicator>
          </template>
          <template v-else>
            <span data-part="json-viewer-spacer"></span>
          </template>
          <span v-if="r.key" data-part="json-viewer-key">{{ r.key }}:</span>
          <span data-part="json-viewer-value" :data-type="r.type">{{ r.value }}</span>
          <span v-if="r.comma" data-part="json-viewer-comma">,</span>
        </TreeItemLabel>
        <div v-for="c in r.after" :key="c.id" data-part="json-viewer-close" aria-hidden="true" :style="{ '--depth': c.depth }">
          <span data-part="json-viewer-value" data-type="close">{{ c.value }}</span>
          <span v-if="c.comma" data-part="json-viewer-comma">,</span>
        </div>
      </TreeItem>
    </Tree>
  </div>
</template>
