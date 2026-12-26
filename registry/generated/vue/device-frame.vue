<script setup lang="ts">
// Generated from registry/device-frame/device-frame.spec.mjs: edit the spec, then run `pnpm generate`.
// An iPhone, an Android phone or a browser window around whatever you put inside, for screenshots and live demos.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDeviceFrame, type Device } from '@uispace/core/device-frame'

const props = defineProps<{ device?: Device; url?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createDeviceFrame({
  device: props.device,
  url: props.url,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.device, (value) => controller.setDevice(value))
watch(() => props.url, (value) => controller.setUrl(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'device-frame', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="device-frame" data-us="" ref="root" :data-device="state.device">
    <template v-if="state.device === 'browser'">
      <div data-slot="device-frame-bar">
        <span data-slot="device-frame-dots" aria-hidden="true"></span>
        <span data-slot="device-frame-url">{{ state.url }}</span>
      </div>
    </template>
    <template v-else>
      <span data-slot="device-frame-notch" aria-hidden="true"></span>
    </template>
    <div data-slot="device-frame-screen">
      <slot>

      </slot>
    </div>
  </div>
</template>
