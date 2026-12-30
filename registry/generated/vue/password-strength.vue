<script setup lang="ts">
// Generated from registry/password-strength/password-strength.spec.mjs: edit the spec, then run `pnpm generate`.
// A new-password field scored as it is typed: a four-part meter fills and changes colour, and each rule ticks off once met.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPasswordStrength } from '@uispace/core/password-strength'

const props = defineProps<{ label?: string; minLength?: number }>()
const emit = defineEmits<{ score: [event: { score: number; strong: boolean; value: string }] }>()

const controller = createPasswordStrength({
  label: props.label,
  minLength: props.minLength,
  onScore: (event) => emit('score', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.minLength, (value) => controller.setMinLength(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'password-strength', controller: controller, agent: {'actions':{'reveal':'Show or hide the password.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="password-strength" data-us="" ref="root" :data-score="state.score">
    <label data-slot="password-strength-label">
      {{ state.label }}
      <span data-slot="password-strength-field">
        <input data-slot="password-strength-input" autocomplete="new-password" :type="state.type" />
        <button type="button" data-slot="password-strength-reveal" :aria-label="state.toggle" :aria-pressed="state.shown ? 'true' : 'false'" @click="controller.reveal()"></button>
      </span>
    </label>
    <div data-slot="password-strength-meter" aria-hidden="true">
      <i v-for="s in state.segments" :key="s.id" :data-on="s.on ? '' : undefined"></i>
    </div>
    <p data-slot="password-strength-word" aria-live="polite">{{ state.word }}</p>
    <ul data-slot="password-strength-rules">
      <li v-for="r in state.rules" :key="r.id" :data-met="r.met ? '' : undefined" :style="{ '--i': r.i }">{{ r.text }}</li>
    </ul>
  </div>
</template>
