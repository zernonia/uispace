<script setup lang="ts">
// Generated from registry/bar-list/bar-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ranked rows (pages, sources, countries) with a bar behind each label: bars grow in one after another and ease to new widths, with a button for the rest.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBarList, type BarListItem } from '@uispace/core/bar-list'

const props = defineProps<{ data: BarListItem[]; limit?: number; valueLabel?: string; format?: Intl.NumberFormatOptions }>()

const controller = createBarList({
  data: props.data,
  limit: props.limit,
  valueLabel: props.valueLabel,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.limit, (value) => controller.setLimit(value))
watch(() => props.valueLabel, (value) => controller.setValueLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'bar-list', controller: controller, agent: {'actions':{'showAll':'Show the rows that are folded away.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="bar-list" data-us="" ref="root">
    <ol data-slot="bar-list-rows" :aria-label="'Ranked by ' + state.valueLabel">
      <li v-for="r in state.rows" :key="r.id" data-slot="bar-list-row" :style="{ '--w': r.width, '--i': r.index }">
        <span data-slot="bar-list-bar" aria-hidden="true"></span>
        <span data-slot="bar-list-label">{{ r.label }}<small v-if="r.detail">{{ r.detail }}</small></span>
        <span data-slot="bar-list-value">{{ r.value }}<small>{{ r.share }}</small></span>
      </li>
    </ol>
    <button v-if="state.more" type="button" data-slot="bar-list-more" @click="controller.showAll()">{{ state.rest }}</button>
  </figure>
</template>
