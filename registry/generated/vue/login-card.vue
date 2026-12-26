<script setup lang="ts">
// Generated from registry/login-card/login-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in with email and password (with a show / hide toggle) or another provider; it shakes when the details are wrong.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLoginCard } from '@uispace/core/blocks/login-card'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ heading?: string; subtitle?: string; providers?: string[]; error?: string; loading?: boolean }>(), { loading: undefined })
const emit = defineEmits<{ login: [event: { email: string; password: string }]; provider: [event: { provider: string }]; link: [event: { link: 'forgot' | 'signup' }] }>()

const controller = createLoginCard({
  heading: props.heading,
  subtitle: props.subtitle,
  providers: props.providers,
  error: props.error,
  loading: props.loading,
  onLogin: (event) => emit('login', event),
  onProvider: (event) => emit('provider', event),
  onLink: (event) => emit('link', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.providers, (value) => controller.setProviders(value))
watch(() => props.error, (value) => controller.setError(value))
watch(() => props.loading, (value) => controller.setLoading(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'login-card', controller: controller, agent: {'actions':{'toggleReveal':'Show or hide the password.','link':'Follow a link: pass \'forgot\' or \'signup\'.','provider':'Sign in with another provider: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <form data-slot="login-card" data-block="" novalidate data-us="" ref="root">
    <span data-slot="login-card-logo" aria-hidden="true"></span>
    <h2>{{ state.heading }}</h2>
    <p data-slot="login-card-subtitle">{{ state.subtitle }}</p>
    <div v-if="state.providers.length > 0" data-slot="login-card-providers">
      <button v-for="p in state.providers" :key="p.id" type="button" data-slot="button" data-variant="outline" @click="controller.provider(p.id)">Continue with {{ p.label }}</button>
    </div>
    <p v-if="state.providers.length > 0" data-slot="login-card-or"><span>or</span></p>
    <label data-slot="contact-form-field">
      <span>Email</span>
      <input name="email" type="email" autocomplete="email" data-slot="input" />
    </label>
    <div data-slot="contact-form-field">
      <span data-slot="login-card-label">
        <label for="login-card-password">Password</label>
        <button type="button" data-slot="login-card-link" @click="controller.link('forgot')">Forgot?</button>
      </span>
      <span data-slot="login-card-password">
        <input id="login-card-password" name="password" autocomplete="current-password" data-slot="input" :type="state.reveal ? 'text' : 'password'" />
        <button type="button" data-slot="login-card-reveal" :aria-label="state.reveal ? 'Hide password' : 'Show password'" :aria-pressed="state.reveal ? 'true' : 'false'" @click="controller.toggleReveal()"></button>
      </span>
    </div>
    <p data-slot="login-card-error" aria-live="polite">{{ state.error }}</p>
    <button type="submit" data-slot="button" data-variant="solid" :disabled="state.loading">{{ state.loading ? 'Signing in…' : 'Sign in' }}</button>
    <p data-slot="login-card-foot">
      No account? 
      <button type="button" data-slot="login-card-link" @click="controller.link('signup')">Create one</button>
    </p>
  </form>
</template>
