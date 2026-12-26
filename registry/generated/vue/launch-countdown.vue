<script setup lang="ts">
// Generated from registry/launch-countdown/launch-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown: a flip clock to the date, the people waiting, and an email form that adds you.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLaunchCountdown, type Avatar } from '@uispace/core/blocks/launch-countdown'
import FlipClock from './flip-clock.vue'
import AvatarStack from './avatar-stack.vue'

const props = defineProps<{ heading?: string; subheading?: string; to?: number; days?: number; people?: Avatar[]; count?: number; button?: string }>()
const emit = defineEmits<{ join: [event: { email: string }] }>()

const controller = createLaunchCountdown({
  heading: props.heading,
  subheading: props.subheading,
  to: props.to,
  days: props.days,
  people: props.people,
  count: props.count,
  button: props.button,
  onJoin: (event) => emit('join', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.to, (value) => controller.setTo(value))
watch(() => props.days, (value) => controller.setDays(value))
watch(() => props.people, (value) => controller.setPeople(value))
watch(() => props.count, (value) => controller.setCount(value))
watch(() => props.button, (value) => controller.setButton(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'launch-countdown', controller: controller, agent: {'actions':{'join':'Join the waitlist: pass the email address.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="launch-countdown" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <FlipClock :to="state.to" />
    <template v-if="state.joined">
      <p data-slot="launch-countdown-thanks" role="status">{{ state.thanks }}</p>
    </template>
    <template v-else>
      <form data-slot="launch-countdown-form" novalidate>
        <input data-slot="input" type="email" name="email" placeholder="you@company.com" aria-label="Email" autocomplete="email" />
        <button type="submit" data-slot="button" data-variant="solid">{{ state.button }}</button>
      </form>
    </template>
    <p v-if="state.error" data-slot="launch-countdown-error" role="alert">{{ state.error }}</p>
    <div data-slot="launch-countdown-people">
      <AvatarStack :items="state.people" :max="5" />
      <small>{{ state.countText }}</small>
    </div>
  </section>
</template>
