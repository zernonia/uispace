<script setup lang="ts">
// Generated from registry/tool-call/tool-call.spec.mjs: edit the spec, then run `pnpm generate`.
// What an agent wants to run, with its inputs, and a clear Allow or Deny. Once it runs it folds to one line you can open for the result.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createToolCall, type ToolCallStatus } from '@uispace/core/tool-call'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ name: string; status: ToolCallStatus; summary?: string; input?: Record<string, unknown>; output?: string; duration?: number; allowAlways?: boolean }>(), { allowAlways: undefined })
const emit = defineEmits<{ approve: [event: { always: boolean }]; deny: [event: object] }>()

const controller = createToolCall({
  name: props.name,
  status: props.status,
  summary: props.summary,
  input: props.input,
  output: props.output,
  duration: props.duration,
  allowAlways: props.allowAlways,
  onApprove: (event) => emit('approve', event),
  onDeny: (event) => emit('deny', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.name, (value) => controller.setName(value))
watch(() => props.status, (value) => controller.setStatus(value))
watch(() => props.summary, (value) => controller.setSummary(value))
watch(() => props.input, (value) => controller.setInput(value))
watch(() => props.output, (value) => controller.setOutput(value))
watch(() => props.duration, (value) => controller.setDuration(value))
watch(() => props.allowAlways, (value) => controller.setAllowAlways(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'tool-call', controller: controller, agent: {'actions':{'toggle':'Open or fold the details.','approve':'Let the tool run.','deny':'Refuse to let it run.'},'confirm':{'approve':'Let this tool run?'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="tool-call" data-us="" ref="root" :data-status="state.status" :data-open="state.open ? '' : undefined">
    <button type="button" data-slot="tool-call-head" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.toggle()">
      <span data-slot="tool-call-mark" aria-hidden="true"></span>
      <code>{{ state.name }}</code>
      <span data-slot="tool-call-word">{{ state.word }}</span>
      <small v-if="state.time">{{ state.time }}</small>
      <i data-slot="tool-call-caret" aria-hidden="true"></i>
    </button>
    <div data-slot="tool-call-panel" :inert="state.open ? undefined : true">
      <div data-slot="tool-call-body">
        <p v-if="state.summary">{{ state.summary }}</p>
        <dl data-slot="tool-call-input">
          <div v-for="r in state.rows" :key="r.key"><dt>{{ r.key }}</dt><dd>{{ r.value }}</dd></div>
        </dl>
        <pre v-if="state.output" data-slot="tool-call-output" tabindex="0" aria-label="Result">{{ state.output }}</pre>
      </div>
    </div>
    <div data-slot="tool-call-ask" :data-show="state.ask ? '' : undefined" :inert="state.ask ? undefined : true">
      <div>
        <button type="button" data-slot="tool-call-allow" data-agent-confirm="Let this tool run?" @click="controller.approve(false)">Allow once</button>
        <button v-if="state.always" type="button" data-slot="tool-call-always" data-agent-confirm="Let this tool run?" @click="controller.approve(true)">Always allow</button>
        <button type="button" data-slot="tool-call-deny" @click="controller.deny()">Deny</button>
      </div>
    </div>
  </section>
</template>
