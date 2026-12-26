<script setup lang="ts">
// Generated from registry/dev-playground/dev-playground.spec.mjs: edit the spec, then run `pnpm generate`.
// A code playground: the file beside a terminal; Run plays the output into the terminal.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDevPlayground, type TerminalLine } from '@uispace/core/blocks/dev-playground'
import CodeBlock from './code-block.vue'
import Terminal from './terminal.vue'

const props = defineProps<{ heading?: string; subheading?: string; code: string; filename?: string; output: TerminalLine[] }>()
const emit = defineEmits<{ run: [event: { runs: number }] }>()

const controller = createDevPlayground({
  heading: props.heading,
  subheading: props.subheading,
  code: props.code,
  filename: props.filename,
  output: props.output,
  onRun: (event) => emit('run', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.code, (value) => controller.setCode(value))
watch(() => props.filename, (value) => controller.setFilename(value))
watch(() => props.output, (value) => controller.setOutput(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dev-playground', controller: controller, agent: {'actions':{'run':'Run the code and play its output into the terminal.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dev-playground" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="dev-playground-grid">
      <article data-slot="block-panel" data-panel="code">
        <header data-slot="block-panel-head">
          <h3>Editor</h3>
          <button type="button" data-slot="button" data-variant="solid" :disabled="state.running" @click="controller.run()">{{ state.runLabel }}</button>
        </header>
        <CodeBlock :code="state.code" :filename="state.filename" />
      </article>
      <article data-slot="block-panel" data-panel="output">
        <header data-slot="block-panel-head"><h3>Output</h3></header>
        <Terminal heading="zsh — playground" :lines="state.lines" />
        <p v-if="state.empty" data-slot="block-note">Press Run to see the output.</p>
      </article>
    </div>
  </section>
</template>
