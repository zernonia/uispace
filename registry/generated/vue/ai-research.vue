<script setup lang="ts">
// Generated from registry/ai-research/ai-research.spec.mjs: edit the spec, then run `pnpm generate`.
// Research with an assistant: ask, watch the reasoning stream, then read the answer and its sources.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAiResearch, type Source, type PromptModel } from '@uispace/core/blocks/ai-research'
import PromptInput from './prompt-input.vue'
import Reasoning from './reasoning.vue'
import Sources from './sources.vue'

const props = defineProps<{ heading?: string; subheading?: string; thought: string; answer: string; sources: Source[]; placeholder?: string; models?: PromptModel[] }>()
const emit = defineEmits<{ ask: [event: { text: string }] }>()

const controller = createAiResearch({
  heading: props.heading,
  subheading: props.subheading,
  thought: props.thought,
  answer: props.answer,
  sources: props.sources,
  placeholder: props.placeholder,
  models: props.models,
  onAsk: (event) => emit('ask', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.thought, (value) => controller.setThought(value))
watch(() => props.answer, (value) => controller.setAnswer(value))
watch(() => props.sources, (value) => controller.setSources(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
watch(() => props.models, (value) => controller.setModels(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ai-research', controller: controller, agent: {'actions':{'ask':'Ask a research question: pass the text. The reasoning streams, then the answer and its sources.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="ai-research" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="ai-research-body">
      <PromptInput :placeholder="state.placeholder" :loading="state.streaming" :models="state.models" @send="controller.ask($event.text)" />
      <div v-if="state.asked" data-slot="ai-research-run">
        <p data-slot="ai-research-question">{{ state.question }}</p>
        <Reasoning :text="state.thought" :streaming="state.streaming" />
        <div v-if="state.done" data-slot="ai-research-answer" aria-live="polite"><p>{{ state.answer }}</p><Sources :items="state.sources" /></div>
      </div>
    </div>
  </section>
</template>
