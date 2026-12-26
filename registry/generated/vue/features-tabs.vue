<script setup lang="ts">
// Generated from registry/features-tabs/features-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Features as tabs with a preview beside them; it moves on by itself, a bar filling under the current tab, and pauses while you look.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeaturesTabs, type FeatureTab } from '@uispace/core/blocks/features-tabs'

const props = defineProps<{ title: string; subtitle?: string; items: FeatureTab[]; interval?: number }>()

const controller = createFeaturesTabs({
  title: props.title,
  subtitle: props.subtitle,
  items: props.items,
  interval: props.interval,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.interval, (value) => controller.setInterval(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'features-tabs', controller: controller, agent: {'actions':{'select':'Show one tab: pass its id. This stops the rotation.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="features-tabs" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined" :data-paused="state.paused ? '' : undefined" :data-auto="state.auto ? '' : undefined" :style="{ '--duration': state.duration }">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <div data-slot="features-tabs-layout">
      <div data-slot="features-tabs-list" role="tablist" aria-label="Features" aria-orientation="vertical">
        <button v-for="t in state.items" :key="t.id" type="button" role="tab" data-slot="features-tabs-tab" :data-id="t.id" :aria-selected="t.active ? 'true' : 'false'" :tabindex="t.active ? 0 : -1" @click="controller.select(t.id)">
          <span data-slot="features-tabs-icon" aria-hidden="true">{{ t.icon }}</span>
          <span data-slot="features-tabs-copy"><strong>{{ t.title }}</strong><span>{{ t.text }}</span></span>
          <i data-slot="features-tabs-progress" aria-hidden="true"></i>
        </button>
      </div>
      <div data-slot="features-tabs-stage">
        <div v-for="t in state.items" :key="t.id" role="tabpanel" data-slot="features-tabs-panel" tabindex="0" :data-active="t.active ? '' : undefined" :aria-label="t.title">
          <template v-if="t.image">
            <img data-slot="features-tabs-image" alt="" draggable="false" decoding="async" :src="t.image" />
          </template>
          <template v-else>
            <div data-slot="features-tabs-art" aria-hidden="true"><span>{{ t.icon }}</span><i></i><i></i><i></i></div>
          </template>
          <h3>{{ t.title }}</h3>
          <ul><li v-for="p in t.points" :key="p.id">{{ p.text }}</li></ul>
        </div>
      </div>
    </div>
  </section>
</template>
