<script setup lang="ts">
// Generated from registry/hero-request/hero-request.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a request to try: real code beside the promise, a choice of who it goes to, and each step of the delivery landing one by one until the message arrives on a phone.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroRequest, type RequestSample, type RequestCase } from '@uispace/core/blocks/hero-request'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'
import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading: string; subheading?: string; primary?: string; secondary?: string; note?: string; samples: RequestSample[]; cases: RequestCase[]; sender?: string; message?: string; button?: string }>()
const emit = defineEmits<{ action: [event: { action: 'primary' | 'secondary' }]; send: [event: { id: string }] }>()

const controller = createHeroRequest({
  heading: props.heading,
  subheading: props.subheading,
  primary: props.primary,
  secondary: props.secondary,
  note: props.note,
  samples: props.samples,
  cases: props.cases,
  sender: props.sender,
  message: props.message,
  button: props.button,
  onAction: (event) => emit('action', event),
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.samples, (value) => controller.setSamples(value))
watch(() => props.cases, (value) => controller.setCases(value))
watch(() => props.sender, (value) => controller.setSender(value))
watch(() => props.message, (value) => controller.setMessage(value))
watch(() => props.button, (value) => controller.setButton(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-request', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.','choose':'Choose who the message goes to and send it: pass the case’s id.','language':'Show the code in another language: pass the sample’s id.','dispatch':'Send the example request again.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-request" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-request-layout">
      <div data-slot="hero-request-copy">
        <h1>{{ state.heading }}</h1>
        <p v-if="state.subheading" data-slot="hero-request-subheading">{{ state.subheading }}</p>
        <div data-slot="hero-request-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act('primary')">{{ state.primary }}</button>
          <button v-if="state.secondary" type="button" data-slot="button" data-variant="ghost" data-size="lg" @click="controller.act('secondary')">{{ state.secondary }}</button>
        </div>
        <p v-if="state.note" data-slot="hero-request-note">{{ state.note }}</p>
      </div>
      <div data-slot="hero-request-panel">
        <div data-slot="hero-request-bar">
          <SegmentedControl data-part="hero-request-languages" aria-label="Language" :value="state.sample" @value-change="($value: any) => controller.language($value)">
            <SegmentedControlIndicator></SegmentedControlIndicator>
            <SegmentedControlItem v-for="s in state.samples" :key="s.id" :value="s.id">{{ s.label }}</SegmentedControlItem>
          </SegmentedControl>
        </div>
        <pre data-slot="hero-request-code" tabindex="0" aria-label="The request">
          <code>
            <span v-for="l in state.lines" :key="l.id" data-slot="hero-request-line">
              <span v-for="t in l.tokens" :key="t.id" :data-kind="t.kind">{{ t.text }}</span>
            </span>
          </code>
        </pre>
        <div data-slot="hero-request-try">
          <RadioGroup data-variant="chips" data-part="hero-request-cases" aria-label="Send it to" :value="state.pick" @value-change="($value: any) => controller.choose($value)">
            <Radio v-for="c in state.cases" :key="c.id" :value="c.id">{{ c.label }}</Radio>
          </RadioGroup>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" :disabled="state.running" @click="controller.dispatch()">{{ state.sendLabel }}</button>
        </div>
        <div data-slot="hero-request-result">
          <ol data-slot="hero-request-steps">
            <li v-for="x in state.steps" :key="x.id" :data-state="x.state" :data-shown="x.shown ? '' : undefined">
              <i aria-hidden="true">
                <template v-if="x.state === 'ok'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                </template>
                <template v-else>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>
                </template>
              </i>
              <span><b>{{ x.label }}</b><small>{{ x.text }}</small></span>
              <time v-if="x.time">{{ x.time }}</time>
            </li>
          </ol>
          <div data-slot="hero-request-phone" aria-hidden="true" :data-arrived="state.arrived ? '' : undefined">
            <div data-slot="hero-request-message">
              <p><b>{{ state.sender }}</b><small>{{ state.app }}</small></p>
              <p>{{ state.message }}</p>
            </div>
          </div>
        </div>
        <p data-slot="hero-request-status" role="status">{{ state.status }}</p>
      </div>
    </div>
  </section>
</template>
