<script setup lang="ts">
// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

import { Tabs, TabsList, TabsTab } from '@ui-sdk/vue/tabs'

const props = defineProps<{ items: PillTab[]; value?: string }>()
const emit = defineEmits<{ change: [event: { item: PillTab }] }>()

const controller = createPillTabs({
  items: props.items,
  value: props.value,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.value, (value) => controller.setValue(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pill-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="pill-tabs" data-us="" ref="root">
    <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
    <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
    <Tabs data-part="pill-tabs-root" :value="state.value" @value-change="($value: any) => controller.select($value)">
      <TabsList data-part="pill-tabs-list">
        <TabsTab v-for="item in state.items" :key="item.id" data-part="pill-tabs-tab" :data-id="item.id" :value="item.id">{{ item.label }}</TabsTab>
      </TabsList>
    </Tabs>
  </div>
</template>
