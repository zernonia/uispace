<script setup lang="ts">
// Generated from registry/data-list/data-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Label and value pairs for details panels, with a copy button on values marked copyable.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDataList, type DataEntry } from '@uispace/core/data-list'

const props = defineProps<{ items: DataEntry[]; orientation?: 'horizontal' | 'vertical' }>()

const controller = createDataList({
  items: props.items,
  orientation: props.orientation,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.orientation, (value) => controller.setOrientation(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'data-list', controller: controller, agent: {'actions':{'copy':'Copy a value: pass the row id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <dl data-slot="data-list" data-us="" ref="root" :data-orientation="state.orientation">
    <div v-for="row in state.rows" :key="row.id" data-slot="data-list-item">
      <dt data-slot="data-list-label">{{ row.label }}</dt>
      <dd data-slot="data-list-value" :data-tone="row.tone">
        <span>{{ row.value }}</span>
        <button v-if="row.copyable" type="button" data-slot="data-list-copy" :aria-label="row.copied ? 'Copied' : 'Copy ' + row.label" :data-copied="row.copied ? '' : undefined" @click="controller.copy(row.id)"><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
      </dd>
    </div>
  </dl>
</template>
