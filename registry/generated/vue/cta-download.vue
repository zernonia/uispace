<script setup lang="ts">
// Generated from registry/cta-download/cta-download.spec.mjs: edit the spec, then run `pnpm generate`.
// A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCtaDownload, type Platform } from '@uispace/core/blocks/cta-download'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

const props = defineProps<{ heading: string; subheading?: string; app?: string; version?: string; platforms: Platform[] }>()
const emit = defineEmits<{ download: [event: { platform: string }] }>()

const controller = createCtaDownload({
  heading: props.heading,
  subheading: props.subheading,
  app: props.app,
  version: props.version,
  platforms: props.platforms,
  onDownload: (event) => emit('download', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.app, (value) => controller.setApp(value))
watch(() => props.version, (value) => controller.setVersion(value))
watch(() => props.platforms, (value) => controller.setPlatforms(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'cta-download', controller: controller, agent: {'actions':{'choose':'Choose the platform: pass its id.','download':'Start the download for the chosen platform.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="cta-download" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="cta-download-panel">
      <div data-slot="cta-download-icon" aria-hidden="true"><b>{{ state.mark }}</b></div>
      <div data-slot="cta-download-copy">
        <h2>{{ state.heading }}</h2>
        <p>{{ state.subheading }}</p>
        <SegmentedControl data-part="cta-download-platforms" aria-label="Platform" :value="state.platformPick" @value-change="($value: any) => controller.choose($value)">
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <SegmentedControlItem v-for="x in state.platforms" :key="x.id" :value="x.id">{{ x.label }}</SegmentedControlItem>
        </SegmentedControl>
        <button type="button" data-slot="cta-download-button" :data-busy="state.busy ? '' : undefined" :data-done="state.done ? '' : undefined" @click="controller.download()">
          <i aria-hidden="true"></i>
          <span aria-live="polite">{{ state.label }}</span>
        </button>
        <small data-slot="cta-download-meta">
          {{ state.app }}
          <span v-if="state.version"> {{ state.version }}</span>
          <span v-if="state.detail"> · {{ state.detail }}</span>
        </small>
      </div>
    </div>
  </section>
</template>
