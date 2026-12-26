<script setup lang="ts">
// Generated from registry/feedback-form/feedback-form.spec.mjs: edit the spec, then run `pnpm generate`.
// A feedback form: five faces for how it felt, topics, a note and Send; it thanks you once sent.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeedbackForm, type ToggleOption } from '@uispace/core/blocks/feedback-form'
import ToggleGroup from './toggle-group.vue'
import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading?: string; subheading?: string; topics: ToggleOption[] }>()
const emit = defineEmits<{ send: [event: { mood: number; topics: string[]; note: string }] }>()

const controller = createFeedbackForm({
  heading: props.heading,
  subheading: props.subheading,
  topics: props.topics,
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.topics, (value) => controller.setTopics(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'feedback-form', controller: controller, agent: {'actions':{'mood':'Choose how it felt by the face’s index, 0 (worst) to 4 (best).','topics':'Set the chosen topics: pass a list of their values.','send':'Send the feedback: pass the note text.','again':'Clear the form to send more feedback.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="feedback-form" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="feedback-form-card">
      <template v-if="state.sent">
        <div data-slot="feedback-form-thanks" role="status">
          <b>Thank you!</b>
          <p>We read every note.</p>
          <button type="button" data-slot="button" data-variant="outline" @click="controller.again()">Send another</button>
        </div>
      </template>
      <template v-else>
        <form>
          <p data-slot="feedback-form-label">How was it? <small>{{ state.moodText }}</small></p>
          <RadioGroup data-part="feedback-form-moods" data-variant="tiles" aria-label="How was it?" :value="state.moodPick" @value-change="($value: any) => controller.mood($value)">
            <Radio v-for="m in state.moods" :key="m.id" :aria-label="m.label" :value="m.id">{{ m.e }}</Radio>
          </RadioGroup>
          <p data-slot="feedback-form-label">What about?</p>
          <ToggleGroup :items="state.topics" :value="state.picked" :multiple="true" @valueChange="controller.topics($event.value)" />
          <textarea data-slot="textarea" name="note" placeholder="Anything else? (optional)" aria-label="Note"></textarea>
          <button type="submit" data-slot="button" data-variant="solid" :disabled="!state.canSend">Send feedback</button>
        </form>
      </template>
    </div>
  </section>
</template>
