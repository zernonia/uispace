<script setup lang="ts">
// Generated from registry/features-limelight/features-limelight.spec.mjs: edit the spec, then run `pnpm generate`.
// Features under a limelight nav: pick one and its card swaps in, its line revealed word by word.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeaturesLimelight, type LimelightFeature } from '@uispace/core/blocks/features-limelight'
import LimelightNav from './limelight-nav.vue'
import TextReveal from './text-reveal.vue'

const props = defineProps<{ heading?: string; subheading?: string; features: LimelightFeature[]; value?: string }>()
const emit = defineEmits<{ change: [event: { id: string }] }>()

const controller = createFeaturesLimelight({
  heading: props.heading,
  subheading: props.subheading,
  features: props.features,
  value: props.value,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.features, (value) => controller.setFeatures(value))
watch(() => props.value, (value) => controller.setValue(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'features-limelight', controller: controller, agent: {'actions':{'pick':'Show one feature: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="features-limelight" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <LimelightNav :items="state.items" :value="state.value" @valueChange="controller.pick($event.value)" />
    <article data-slot="features-limelight-card" aria-live="polite">
      <div>
        <h3>{{ state.title }}</h3>
        <TextReveal by="word" :text="state.text" />
        <ul><li v-for="x in state.points" :key="x.id">{{ x.t }}</li></ul>
      </div>
      <img v-if="state.image" alt="" decoding="async" :src="state.image" />
    </article>
  </section>
</template>
