<script setup lang="ts">
// Generated from registry/sources/sources.spec.mjs: edit the spec, then run `pnpm generate`.
// The links an AI answer drew on, folded into “Used 4 sources” with a stack of site badges; they slide in when opened.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSources, type Source } from '@uispace/core/sources'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ items: Source[]; open?: boolean }>(), { open: undefined })

const controller = createSources({
  items: props.items,
  open: props.open,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.open, (value) => controller.setOpen(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sources', controller: controller, agent: {'actions':{'toggle':'Unfold the list of sources, or fold it away.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="sources" data-us="" ref="root" :data-open="state.open ? '' : undefined">
    <button type="button" data-slot="sources-trigger" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.toggle()">
      <span data-slot="sources-stack" aria-hidden="true">
        <i v-for="row in state.rows.slice(0, 4)" :key="row.id" :style="{ '--hue': row.hue }">{{ row.initial }}</i>
      </span>
      <span>{{ state.label }}</span>
      <span data-slot="sources-caret" aria-hidden="true"></span>
    </button>
    <div data-slot="sources-panel">
      <ol data-slot="sources-list">
        <li v-for="row in state.rows" :key="row.id" :style="{ '--i': row.index }">
          <a data-slot="sources-link" target="_blank" rel="noopener" :href="row.url">
            <i aria-hidden="true" :style="{ '--hue': row.hue }">{{ row.initial }}</i>
            <span><b>{{ row.title }}</b><small>{{ row.host }}</small></span>
          </a>
        </li>
      </ol>
    </div>
  </div>
</template>
