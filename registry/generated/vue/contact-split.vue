<script setup lang="ts">
// Generated from registry/contact-split/contact-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact in two halves: ways to reach the team over a map with a bouncing pin, and a form with topic chips that turns into a thank-you once sent.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createContactSplit, type ContactWay } from '@uispace/core/blocks/contact-split'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading: string; subheading?: string; ways: ContactWay[]; topics?: string[]; city?: string }>()
const emit = defineEmits<{ send: [event: { topic: string; name: string; email: string; message: string }] }>()

const controller = createContactSplit({
  heading: props.heading,
  subheading: props.subheading,
  ways: props.ways,
  topics: props.topics,
  city: props.city,
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.ways, (value) => controller.setWays(value))
watch(() => props.topics, (value) => controller.setTopics(value))
watch(() => props.city, (value) => controller.setCity(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'contact-split', controller: controller, agent: {'actions':{'topic':'Choose a topic chip: pass its text.','again':'Clear the form to send another message.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="contact-split" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="contact-split-card">
      <div data-slot="contact-split-info">
        <h2>{{ state.heading }}</h2>
        <p>{{ state.subheading }}</p>
        <dl>
          <div v-for="w in state.ways" :key="w.id" :data-way="w.id" :style="{ '--i': w.i }"><dt>{{ w.label }}</dt><dd>{{ w.value }}</dd></div>
        </dl>
        <div data-slot="contact-split-map" aria-hidden="true"><i></i><span v-if="state.city">{{ state.city }}</span></div>
      </div>
      <div data-slot="contact-split-side">
        <template v-if="!state.done">
          <form data-slot="contact-split-form" novalidate>
            <RadioGroup data-part="contact-split-topics" data-variant="chips" aria-label="Topic" :value="state.topicPick" @value-change="($value: any) => controller.topic($value)">
              <Radio v-for="t in state.topics" :key="t.id" :value="t.id">{{ t.t }}</Radio>
            </RadioGroup>
            <label><span>Name</span><input name="name" autocomplete="name" /></label>
            <label>
              <span>Email</span>
              <input name="email" type="email" autocomplete="email" />
            </label>
            <label><span>Message</span><textarea name="message"></textarea></label>
            <p data-slot="contact-split-error" aria-live="polite">{{ state.error }}</p>
            <button type="submit" data-slot="button" data-variant="solid" :disabled="state.busy">
              <template v-if="state.busy">
                <span>Sending…</span>
              </template>
              <template v-else>
                <span>Send message</span>
              </template>
            </button>
          </form>
        </template>
        <template v-else>
          <div data-slot="contact-split-done" role="status">
            <span data-slot="contact-split-plane" aria-hidden="true"></span>
            <h3>Thanks, {{ state.name }}!</h3>
            <p>We usually reply within a working day.</p>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" @click="controller.again()">Send another</button>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
