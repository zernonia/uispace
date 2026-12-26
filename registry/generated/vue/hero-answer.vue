<script setup lang="ts">
// Generated from registry/hero-answer/hero-answer.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for an assistant that shows its work: pick a question and the answer arrives sentence by sentence, each number opening the source and the line behind it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroAnswer, type AnswerQuestion } from '@uispace/core/blocks/hero-answer'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading: string; subheading?: string; primary?: string; secondary?: string; note?: string; questions: AnswerQuestion[]; questionsLabel?: string; sourcesLabel?: string }>()
const emit = defineEmits<{ action: [event: { action: 'primary' | 'secondary' }]; source: [event: { id: string }] }>()

const controller = createHeroAnswer({
  heading: props.heading,
  subheading: props.subheading,
  primary: props.primary,
  secondary: props.secondary,
  note: props.note,
  questions: props.questions,
  questionsLabel: props.questionsLabel,
  sourcesLabel: props.sourcesLabel,
  onAction: (event) => emit('action', event),
  onSource: (event) => emit('source', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.questions, (value) => controller.setQuestions(value))
watch(() => props.questionsLabel, (value) => controller.setQuestionsLabel(value))
watch(() => props.sourcesLabel, (value) => controller.setSourcesLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-answer', controller: controller, agent: {'actions':{'choose':'Ask one of the questions: pass its id.','cite':'Light up a source: pass its id.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-answer" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-answer-copy">
      <h1>{{ state.heading }}</h1>
      <p v-if="state.subheading" data-slot="hero-answer-subheading">{{ state.subheading }}</p>
      <div data-slot="hero-answer-actions">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act('primary')">{{ state.primary }}</button>
        <button v-if="state.secondary" type="button" data-slot="button" data-variant="ghost" data-size="lg" @click="controller.act('secondary')">{{ state.secondary }}</button>
      </div>
      <p v-if="state.note" data-slot="hero-answer-note">{{ state.note }}</p>
    </div>
    <div data-slot="hero-answer-panel">
      <RadioGroup data-variant="chips" data-part="hero-answer-questions" :aria-label="state.questionsLabel" :value="state.pick" @value-change="($value: any) => controller.choose($value)">
        <Radio v-for="c in state.chips" :key="c.id" :value="c.id">{{ c.label }}</Radio>
      </RadioGroup>
      <div data-slot="hero-answer-body">
        <div data-slot="hero-answer-text">
          <h2>{{ state.question }}</h2>
          <p>
            <span v-for="s in state.sentences" :key="s.id" data-slot="hero-answer-sentence" :data-shown="s.shown ? '' : undefined" :data-on="s.on ? '' : undefined">
              {{ s.text }}
              <button v-if="s.n" type="button" data-slot="hero-answer-cite" :data-source="s.source" :aria-label="s.label" @click="controller.cite(s.source)">{{ s.n }}</button>
            </span>
          </p>
          <p data-slot="hero-answer-work" role="status" :data-done="state.done ? '' : undefined">{{ state.done ? state.work : '' }}</p>
        </div>
        <div data-slot="hero-answer-sources">
          <h3>{{ state.sourcesLabel }}</h3>
          <ol>
            <li v-for="x in state.sources" :key="x.id" :data-shown="x.shown ? '' : undefined" :data-on="x.on ? '' : undefined">
              <i aria-hidden="true">{{ x.n }}</i>
              <div>
                <b>{{ x.title }}</b>
                <small>{{ x.from }}</small>
                <q>{{ x.quote }}</q>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>
