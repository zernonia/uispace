<script setup lang="ts">
// Generated from registry/api-explorer/api-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createApiExplorer, type Endpoint } from '@uispace/core/blocks/api-explorer'
import NativeSelect from './native-select.vue'
import Spinner from './spinner.vue'
import CodeBlock from './code-block.vue'
import JsonViewer from './json-viewer.vue'

const props = defineProps<{ heading?: string; subheading?: string; endpoints: Endpoint[]; base?: string }>()
const emit = defineEmits<{ send: [event: { id: string }] }>()

const controller = createApiExplorer({
  heading: props.heading,
  subheading: props.subheading,
  endpoints: props.endpoints,
  base: props.base,
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.endpoints, (value) => controller.setEndpoints(value))
watch(() => props.base, (value) => controller.setBase(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'api-explorer', controller: controller, agent: {'actions':{'pick':'Choose an endpoint: pass its id.','send':'Send the request for the chosen endpoint and show the response.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="api-explorer" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="api-explorer-bar">
      <NativeSelect :options="state.options" :value="state.id" @valueChange="controller.pick($event.value)" />
      <button type="button" data-slot="button" data-variant="solid" :disabled="state.loading" @click="controller.send()">
        <template v-if="state.loading">
          <Spinner size="sm" label="Sending" />
        </template>
        Send
      </button>
      <span data-slot="block-note" aria-live="polite">{{ state.status }}</span>
    </div>
    <div data-slot="api-explorer-grid">
      <CodeBlock filename="request.sh" :code="state.code" />
      <template v-if="state.sent">
        <JsonViewer label="response" :data="state.response" :expand="2" />
      </template>
      <template v-else>
        <p data-slot="api-explorer-empty">{{ state.label }} — press Send to see the response.</p>
      </template>
    </div>
  </section>
</template>
