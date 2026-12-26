<script setup lang="ts">
// Generated from registry/breadcrumb/breadcrumb.spec.mjs: edit the spec, then run `pnpm generate`.
// A trail of links to the current page; long trails fold their middle into an ellipsis.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBreadcrumb, type Crumb } from '@uispace/core/breadcrumb'

const props = defineProps<{ items: Crumb[]; max?: number }>()

const controller = createBreadcrumb({
  items: props.items,
  max: props.max,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.max, (value) => controller.setMax(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'breadcrumb', controller: controller, agent: {'actions':{'expand':'Show the folded middle of the trail.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <nav aria-label="Breadcrumb" data-slot="breadcrumb-nav" data-us="" ref="root">
    <ol data-slot="breadcrumb">
      <li v-for="crumb in state.entries" :key="crumb.id" data-slot="breadcrumb-item">
        <template v-if="crumb.ellipsis">
          <button type="button" data-slot="breadcrumb-ellipsis" aria-label="Show the full path" @click="controller.expand()">…</button>
        </template>
        <template v-else>
          <template v-if="crumb.current">
            <span aria-current="page" data-slot="breadcrumb-page">{{ crumb.label }}</span>
          </template>
          <template v-else>
            <a data-slot="breadcrumb-link" :href="crumb.href ?? '#'">{{ crumb.label }}</a>
          </template>
        </template>
      </li>
    </ol>
  </nav>
</template>
