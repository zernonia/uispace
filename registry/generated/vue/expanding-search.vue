<script setup lang="ts">
// Generated from registry/expanding-search/expanding-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import { createExpandingSearch } from '@uispace/core/expanding-search'

const props = defineProps<{  }>()
const emit = defineEmits<{ query: [event: { query: string }] }>()

const controller = createExpandingSearch({

  onSearch: (event) => emit('query', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'expanding-search', controller: controller, agent: {'actions':{'open':'Open the search field.','close':'Close the search field.','toggle':'Open the search field, or close it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="expanding-search" role="search" data-us="" ref="root" :data-open="state.open ? '' : undefined">
    <button type="button" data-slot="expanding-search-button" :aria-label="state.open ? 'Close search' : 'Search'" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.toggle()"></button>
    <input type="search" data-slot="expanding-search-input" placeholder="Search…" aria-label="Search" :tabindex="state.open ? 0 : -1" />
  </div>
</template>
