<script setup lang="ts">
// Generated from registry/cta-email/cta-email.spec.mjs: edit the spec, then run `pnpm generate`.
// A call to action with an email field that checks the address, shakes when it is wrong and turns into a thank-you with a drawn check.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCtaEmail } from '@uispace/core/blocks/cta-email'

const props = defineProps<{ title: string; subtitle?: string; placeholder?: string; button?: string }>()
const emit = defineEmits<{ subscribe: [event: { email: string }] }>()

const controller = createCtaEmail({
  title: props.title,
  subtitle: props.subtitle,
  placeholder: props.placeholder,
  button: props.button,
  onSubscribe: (event) => emit('subscribe', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
watch(() => props.button, (value) => controller.setButton(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'cta-email', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="cta-email" data-block="" data-us="" ref="root" :data-done="state.done ? '' : undefined">
    <div data-slot="cta-email-panel">
      <h2>{{ state.title }}</h2>
      <p>{{ state.subtitle }}</p>
      <template v-if="!state.done">
        <form data-slot="cta-email-form" novalidate>
          <input data-slot="cta-email-input" type="email" name="email" autocomplete="email" aria-label="Email address" :placeholder="state.placeholder" :aria-invalid="state.error ? 'true' : undefined" />
          <button type="submit" data-slot="button" data-variant="solid">{{ state.button }}</button>
        </form>
      </template>
      <template v-else>
        <p data-slot="cta-email-done" role="status">
          <span data-slot="cta-email-check" aria-hidden="true"></span>
          You’re on the list. We sent a confirmation to 
          <b>{{ state.email }}</b>
          .
        </p>
      </template>
      <p data-slot="cta-email-error" aria-live="polite">{{ state.error }}</p>
    </div>
  </section>
</template>
