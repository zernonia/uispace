<script setup lang="ts">
// Generated from registry/features-scroll/features-scroll.spec.mjs: edit the spec, then run `pnpm generate`.
// Features told as you scroll: steps pass on one side while a sticky panel on the other cross-fades to the one in the middle of the screen.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeaturesScroll, type ScrollFeature } from '@uispace/core/blocks/features-scroll'

const props = defineProps<{ heading: string; subheading?: string; items: ScrollFeature[] }>()

const controller = createFeaturesScroll({
  heading: props.heading,
  subheading: props.subheading,
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'features-scroll', controller: controller, agent: {'actions':{'show':'Show one step in the sticky panel by its index.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="features-scroll" data-block="" data-us="" ref="root">
    <header data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="features-scroll-body">
      <ol data-slot="features-scroll-steps">
        <li v-for="it in state.items" :key="it.id" data-slot="features-scroll-step" :data-index="it.i" :data-active="it.on ? '' : undefined">
          <button type="button" :aria-current="it.on ? 'step' : undefined" @click="controller.show(it.i)"><span>{{ it.n }}</span><b>{{ it.title }}</b></button>
          <p>{{ it.text }}</p>
        </li>
      </ol>
      <div data-slot="features-scroll-sticky">
        <div data-slot="features-scroll-panel" aria-hidden="true">
          <div v-for="it in state.items" :key="it.id" data-slot="features-scroll-scene" :data-active="it.on ? '' : undefined" :style="{ '--hue': it.hue }">
            <img v-if="it.image" alt="" draggable="false" decoding="async" :src="it.image" />
            <i v-if="it.plain"></i>
            <i v-if="it.plain"></i>
            <i v-if="it.plain"></i>
            <b v-if="it.stat">{{ it.stat }}</b>
            <span v-if="it.plain">{{ it.title }}</span>
            <ul>
              <li v-for="x in it.lines" :key="x.id" :data-tone="x.tone" :style="{ '--j': x.j }">
                <span>{{ x.label }}</span>
                <small v-if="x.meta">{{ x.meta }}</small>
              </li>
            </ul>
          </div>
          <span data-slot="features-scroll-progress" :style="{ '--p': state.progress }"></span>
        </div>
      </div>
    </div>
  </section>
</template>
