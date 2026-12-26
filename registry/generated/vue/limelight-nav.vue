<script setup lang="ts">
// Generated from registry/limelight-nav/limelight-nav.spec.mjs: edit the spec, then run `pnpm generate`.
// A bar of icon tabs with a lamp over the active one; the lamp and its cone of light glide to whichever you pick.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLimelightNav, type LimelightItem } from '@uispace/core/limelight-nav'

const props = defineProps<{ items: LimelightItem[]; value?: string }>()
const emit = defineEmits<{ valueChange: [event: { value: string }] }>()

const controller = createLimelightNav({
  items: props.items,
  value: props.value,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.value, (value) => controller.setValue(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'limelight-nav', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <nav data-slot="limelight-nav" data-us="" ref="root">
    <span data-slot="limelight-nav-light" aria-hidden="true"></span>
    <button v-for="tab in state.tabs" :key="tab.id" type="button" data-slot="limelight-nav-tab" :data-id="tab.id" :aria-label="tab.label" :aria-current="tab.active ? 'page' : undefined" @click="controller.select(tab.id)">
      <span data-slot="limelight-nav-icon" aria-hidden="true">{{ tab.icon }}</span>
    </button>
  </nav>
</template>
