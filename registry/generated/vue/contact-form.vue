<script setup lang="ts">
// Generated from registry/contact-form/contact-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact details beside a form that checks each field on submit, shows what to fix, and thanks the sender when it is sent.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createContactForm, type ContactDetail } from '@uispace/core/blocks/contact-form'

const props = defineProps<{ title: string; subtitle?: string; details?: ContactDetail[] }>()
const emit = defineEmits<{ send: [event: { name: string; email: string; message: string }] }>()

const controller = createContactForm({
  title: props.title,
  subtitle: props.subtitle,
  details: props.details,
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.details, (value) => controller.setDetails(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'contact-form', controller: controller, agent: {'actions':{'reset':'Clear the form to send another message.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="contact-form" data-block="" data-us="" ref="root">
    <div data-slot="contact-form-layout">
      <div data-slot="contact-form-info">
        <h2>{{ state.title }}</h2>
        <p>{{ state.subtitle }}</p>
        <dl>
          <div v-for="d in state.details" :key="d.id"><dt>{{ d.label }}</dt><dd>{{ d.value }}</dd></div>
        </dl>
      </div>
      <template v-if="!state.sent">
        <form data-slot="contact-form-form" novalidate>
          <label data-slot="contact-form-field">
            <span>Name</span>
            <input name="name" autocomplete="name" data-slot="input" :aria-invalid="state.errors.name ? 'true' : undefined" />
            <small>{{ state.errors.name }}</small>
          </label>
          <label data-slot="contact-form-field">
            <span>Email</span>
            <input name="email" type="email" autocomplete="email" data-slot="input" :aria-invalid="state.errors.email ? 'true' : undefined" />
            <small>{{ state.errors.email }}</small>
          </label>
          <label data-slot="contact-form-field">
            <span>Message</span>
            <textarea name="message" data-slot="textarea" :aria-invalid="state.errors.message ? 'true' : undefined"></textarea>
            <small>{{ state.errors.message }}</small>
          </label>
          <button type="submit" data-slot="button" data-variant="solid" :disabled="state.sending">{{ state.sending ? 'Sending…' : 'Send message' }}</button>
        </form>
      </template>
      <template v-else>
        <div data-slot="contact-form-sent" role="status">
          <span data-slot="cta-email-check" aria-hidden="true"></span>
          <b>Message sent</b>
          <p>Thanks for writing. We reply within one working day.</p>
          <button type="button" data-slot="button" data-variant="outline" @click="controller.reset()">Send another</button>
        </div>
      </template>
    </div>
  </section>
</template>
