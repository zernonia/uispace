<script setup lang="ts">
// Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBrowserTabs, type BrowserTab } from '@uispace/core/browser-tabs'

const props = defineProps<{ tabs: BrowserTab[] }>()
const emit = defineEmits<{ select: [event: { id: string }] }>()

const controller = createBrowserTabs({
  tabs: props.tabs,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.tabs, (value) => controller.setTabs(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'browser-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.','close':'Close a tab: pass its id.','open':'Open a new tab.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="browser-tabs" data-us="" ref="root">
    <div data-slot="browser-tabs-strip">
      <span data-slot="browser-tabs-lights" aria-hidden="true"><i></i><i></i><i></i></span>
      <div data-slot="browser-tabs-list" role="tablist" aria-label="Tabs">
        <div v-for="t in state.tabs" :key="t.id" data-slot="browser-tabs-tab" role="presentation" :data-id="t.id" :data-active="t.on ? '' : undefined" :style="{ '--hue': t.hue, '--i': t.i }">
          <button type="button" role="tab" aria-keyshortcuts="Delete" :aria-selected="t.on ? 'true' : 'false'" :tabindex="t.on ? 0 : -1" @click="controller.select(t.id)">
            <span data-slot="browser-tabs-icon" aria-hidden="true">{{ t.initial }}</span>
            <span data-slot="browser-tabs-title">{{ t.title }}</span>
          </button>
          <button type="button" data-slot="browser-tabs-close" tabindex="-1" aria-hidden="true" @click="controller.close(t.id)">×</button>
        </div>
      </div>
      <button type="button" data-slot="browser-tabs-new" aria-label="New tab" @click="controller.open()">+</button>
    </div>
    <div data-slot="browser-tabs-bar"><span data-slot="browser-tabs-url">{{ state.url }}</span></div>
    <div data-slot="browser-tabs-page" role="tabpanel">
      <template v-if="state.empty">
        <p>No tabs open. Press + for one.</p>
      </template>
      <template v-else>
        <p><b>{{ state.title }}</b></p>
      </template>
    </div>
  </div>
</template>
