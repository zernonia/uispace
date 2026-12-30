<script setup lang="ts">
// Generated from registry/hero-booking/hero-booking.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero that books: a full-width photo with the promise on it and, across its foot, what, when and a button that says exactly what you are booking and for how much.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroBooking, type BookingChoice, type BookingDay } from '@uispace/core/blocks/hero-booking'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading: string; subheading?: string; image: string; alt?: string; ink?: 'light' | 'dark'; note?: string; choices: BookingChoice[]; choicesLabel?: string; days: BookingDay[]; daysLabel?: string; cta?: string; currency?: string; done?: string }>()
const emit = defineEmits<{ book: [event: { choice: string; day: string; price: number }] }>()

const controller = createHeroBooking({
  heading: props.heading,
  subheading: props.subheading,
  image: props.image,
  alt: props.alt,
  ink: props.ink,
  note: props.note,
  choices: props.choices,
  choicesLabel: props.choicesLabel,
  days: props.days,
  daysLabel: props.daysLabel,
  cta: props.cta,
  currency: props.currency,
  done: props.done,
  onBook: (event) => emit('book', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.image, (value) => controller.setImage(value))
watch(() => props.alt, (value) => controller.setAlt(value))
watch(() => props.ink, (value) => controller.setInk(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.choices, (value) => controller.setChoices(value))
watch(() => props.choicesLabel, (value) => controller.setChoicesLabel(value))
watch(() => props.days, (value) => controller.setDays(value))
watch(() => props.daysLabel, (value) => controller.setDaysLabel(value))
watch(() => props.cta, (value) => controller.setCta(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.done, (value) => controller.setDone(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-booking', controller: controller, agent: {'actions':{'choose':'Choose what to book: pass the choice’s id.','pick':'Choose the day: pass its id.','book':'Book what is chosen.'},'confirm':{'book':'Book this?'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-booking" data-block="" data-us="" ref="root" :data-ink="state.ink" :data-visible="state.visible ? '' : undefined">
    <img data-slot="hero-booking-image" draggable="false" decoding="async" :src="state.image" :alt="state.alt" />
    <div data-slot="hero-booking-layout">
      <div data-slot="hero-booking-copy">
        <h1>{{ state.heading }}</h1>
        <p v-if="state.subheading">{{ state.subheading }}</p>
        <p v-if="state.note" data-slot="hero-booking-note">{{ state.note }}</p>
      </div>
      <div data-slot="hero-booking-bar">
        <div data-slot="hero-booking-field">
          <b>{{ state.choicesLabel }}</b>
          <RadioGroup data-variant="tiles" data-part="hero-booking-choices" :aria-label="state.choicesLabel" :value="state.choice" @value-change="($value: any) => controller.choose($value)">
            <Radio v-for="c in state.choices" :key="c.id" :value="c.id">
              <span>
                <strong>{{ c.label }}</strong>
                <small v-if="c.text">{{ c.text }}</small>
              </span>
            </Radio>
          </RadioGroup>
        </div>
        <div data-slot="hero-booking-field">
          <b>{{ state.daysLabel }}</b>
          <RadioGroup data-variant="tiles" data-part="hero-booking-days" :aria-label="state.daysLabel" :value="state.day" @value-change="($value: any) => controller.pick($value)">
            <Radio v-for="d in state.days" :key="d.id" :value="d.id" :disabled="d.full">
              <span>
                <strong>{{ d.label }}</strong>
                <small v-if="d.detail">{{ d.detail }}</small>
                <small v-if="d.left" :data-low="d.low ? '' : undefined">{{ d.left }}</small>
              </span>
            </Radio>
          </RadioGroup>
        </div>
        <div data-slot="hero-booking-go">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Book this?" :disabled="state.none" @click="controller.book()">
            <span>{{ state.action }}</span>
            <span v-if="state.price" data-slot="hero-booking-price">{{ state.price }}</span>
          </button>
          <p role="status">{{ state.thanks }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
