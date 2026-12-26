<script setup lang="ts">
// Generated from registry/toc/toc.spec.mjs: edit the spec, then run `pnpm generate`.
// A table of contents that follows your scroll: the current section lights up and a pill slides behind it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createToc, type TocEntry } from '@uispace/core/toc'

const props = defineProps<{ items: TocEntry[] }>()
const emit = defineEmits<{ navigate: [event: { id: string }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createToc({
  items: props.items,
  onNavigate: (event) => emit('navigate', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'toc', controller: controller, agent: {'actions':{'go':'Scroll to a section: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="toc" data-us="" ref="root">
    <div data-slot="toc-content" tabindex="0">
      <slot>

      </slot>
    </div>
    <nav aria-label="On this page" data-slot="toc-nav">
      <p data-slot="toc-heading">On this page</p>
      <div data-slot="toc-rail">
        <span data-slot="toc-marker" aria-hidden="true"></span>
        <button v-for="row in state.rows" :key="row.id" type="button" data-slot="toc-link" :data-id="row.id" :aria-current="row.active ? 'location' : undefined" @click="controller.go(row.id)" :style="{ '--depth': row.depth }">{{ row.label }}</button>
      </div>
    </nav>
  </div>
</template>
