<script setup lang="ts">
// Generated from registry/settings-developer/settings-developer.spec.mjs: edit the spec, then run `pnpm generate`.
// Developer settings: the API key (rotating it updates the example request), usage on the plan and a first request to copy.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSettingsDeveloper, type Usage } from '@uispace/core/blocks/settings-developer'
import ApiKey from './api-key.vue'
import CodeBlock from './code-block.vue'
import UsageMeter from './usage-meter.vue'

const props = defineProps<{ heading?: string; subheading?: string; apiKey: string; usage: Usage[]; endpoint?: string; plan?: string }>()
const emit = defineEmits<{ rotate: [event: { previous: string }] }>()

const controller = createSettingsDeveloper({
  heading: props.heading,
  subheading: props.subheading,
  apiKey: props.apiKey,
  usage: props.usage,
  endpoint: props.endpoint,
  plan: props.plan,
  onRotate: (event) => emit('rotate', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.apiKey, (value) => controller.setApiKey(value))
watch(() => props.usage, (value) => controller.setUsage(value))
watch(() => props.endpoint, (value) => controller.setEndpoint(value))
watch(() => props.plan, (value) => controller.setPlan(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'settings-developer', controller: controller, agent: {'actions':[],'secret':['key','code']} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="settings-developer" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="settings-developer-grid">
      <div data-slot="settings-developer-key" data-agent-secret="">
        <ApiKey name="Production" :value="state.key" @rotate="controller.rotate($event.previous)" />
        <CodeBlock filename="request.sh" :code="state.code" />
      </div>
      <UsageMeter :items="state.usage" :plan="state.plan" />
    </div>
  </section>
</template>
