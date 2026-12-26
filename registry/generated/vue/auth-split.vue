<script setup lang="ts">
// Generated from registry/auth-split/auth-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in, create an account or reset a password on one page, the form changing in place beside the product and a customer’s words.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAuthSplit, type AppScreen } from '@uispace/core/blocks/auth-split'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ brand: string; mode?: 'signin' | 'signup' | 'reset'; signinTitle?: string; signupTitle?: string; signupText?: string; resetTitle?: string; providers?: string[]; app: AppScreen; quote?: string; author?: string; byline?: string; avatar?: string; loading?: boolean; error?: string }>(), { loading: undefined })
const emit = defineEmits<{ authenticate: [event: { mode: 'signin' | 'signup' | 'reset'; email: string; password: string; name: string }]; provider: [event: { provider: string }] }>()

const controller = createAuthSplit({
  brand: props.brand,
  mode: props.mode,
  signinTitle: props.signinTitle,
  signupTitle: props.signupTitle,
  signupText: props.signupText,
  resetTitle: props.resetTitle,
  providers: props.providers,
  app: props.app,
  quote: props.quote,
  author: props.author,
  byline: props.byline,
  avatar: props.avatar,
  loading: props.loading,
  error: props.error,
  onAuthenticate: (event) => emit('authenticate', event),
  onProvider: (event) => emit('provider', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.brand, (value) => controller.setBrand(value))
watch(() => props.mode, (value) => controller.setMode(value))
watch(() => props.signinTitle, (value) => controller.setSigninTitle(value))
watch(() => props.signupTitle, (value) => controller.setSignupTitle(value))
watch(() => props.signupText, (value) => controller.setSignupText(value))
watch(() => props.resetTitle, (value) => controller.setResetTitle(value))
watch(() => props.providers, (value) => controller.setProviders(value))
watch(() => props.app, (value) => controller.setApp(value))
watch(() => props.quote, (value) => controller.setQuote(value))
watch(() => props.author, (value) => controller.setAuthor(value))
watch(() => props.byline, (value) => controller.setByline(value))
watch(() => props.avatar, (value) => controller.setAvatar(value))
watch(() => props.loading, (value) => controller.setLoading(value))
watch(() => props.error, (value) => controller.setError(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'auth-split', controller: controller, agent: {'actions':{'go':'Show another form: pass \'signin\', \'signup\' or \'reset\'.','provider':'Continue with a provider: pass its name.','toggleReveal':'Show or hide the password.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="auth-split" data-block="" data-us="" ref="root">
    <div data-slot="auth-split-layout">
      <div data-slot="auth-split-main">
        <p data-slot="auth-split-brand"><i aria-hidden="true">{{ state.mark }}</i>{{ state.brand }}</p>
        <form data-slot="auth-split-form" novalidate>
          <h1>{{ state.title }}</h1>
          <p v-if="state.text" data-slot="auth-split-text">{{ state.text }}</p>
          <div v-if="state.hasProviders" data-slot="auth-split-providers">
            <button v-for="p in state.providers" :key="p.id" type="button" data-slot="button" data-variant="outline" @click="controller.provider(p.id)">Continue with {{ p.label }}</button>
          </div>
          <p v-if="state.hasProviders" data-slot="login-card-or"><span>or</span></p>
          <label v-if="state.up" data-slot="contact-form-field">
            <span>Your name</span>
            <input name="name" type="text" autocomplete="name" data-slot="input" />
          </label>
          <label data-slot="contact-form-field">
            <span>Email</span>
            <input name="email" type="email" autocomplete="email" data-slot="input" />
          </label>
          <div v-if="!state.reset" data-slot="contact-form-field">
            <span data-slot="login-card-label">
              <label for="auth-split-password">Password</label>
              <button v-if="!state.up" type="button" data-slot="login-card-link" @click="controller.go('reset')">Forgot it?</button>
            </span>
            <span data-slot="login-card-password">
              <input id="auth-split-password" name="password" data-slot="input" :type="state.passwordKind" :autocomplete="state.passwordFill" />
              <button type="button" data-slot="login-card-reveal" :aria-label="state.reveal ? 'Hide password' : 'Show password'" :aria-pressed="state.reveal ? 'true' : 'false'" @click="controller.toggleReveal()"></button>
            </span>
          </div>
          <p data-slot="auth-split-error" aria-live="polite">{{ state.error }}</p>
          <button type="submit" data-slot="button" data-variant="solid" data-size="lg" :disabled="state.loading">{{ state.submit }}</button>
          <p data-slot="auth-split-sent" role="status">{{ state.sent }}</p>
        </form>
        <p data-slot="auth-split-other">
          {{ state.ask }}

          <button type="button" data-slot="login-card-link" @click="controller.swap()">{{ state.other }}</button>
        </p>
      </div>
      <aside data-slot="auth-split-side">
        <figure v-if="state.quote">
          <blockquote>{{ state.quote }}</blockquote>
          <figcaption>
            <img v-if="state.avatar" alt="" draggable="false" decoding="async" :src="state.avatar" />
            <span><b>{{ state.author }}</b><small>{{ state.byline }}</small></span>
          </figcaption>
        </figure>
        <div data-slot="auth-split-app">
          <div data-slot="app-window" aria-hidden="true">
            <div data-slot="app-chrome">
              <i></i>
              <i></i>
              <i></i>
              <span v-if="state.app.url" data-slot="app-url">{{ state.app.url }}</span>
            </div>
            <div data-slot="app-body">
              <div data-slot="app-side">
                <div data-slot="app-brand">
                  <b>{{ state.app.mark }}</b>
                  <span>{{ state.app.name }}</span>
                </div>
                <span v-for="nv in state.app.nav" :key="nv.id" data-slot="app-nav" :data-active="nv.active ? '' : undefined">{{ nv.label }}</span>
              </div>
              <div data-slot="app-main">
                <div data-slot="app-head">
                  <strong>{{ state.app.heading }}</strong>
                  <span v-if="state.app.action" data-slot="app-action">{{ state.app.action }}</span>
                </div>
                <div v-if="state.app.hasStats" data-slot="app-stats">
                  <div v-for="st in state.app.stats" :key="st.id" data-slot="app-stat" :style="{ '--i': st.index }">
                    <small>{{ st.label }}</small>
                    <b>{{ st.value }}</b>
                    <em v-if="st.delta">{{ st.delta }}</em>
                  </div>
                </div>
                <div data-slot="app-table">
                  <div data-slot="app-row" data-head="">
                    <span v-for="co in state.app.columns" :key="co.id">{{ co.label }}</span>
                  </div>
                  <div v-for="rw in state.app.rows" :key="rw.id" data-slot="app-row" :style="{ '--i': rw.index }">
                    <span data-slot="app-lead"><i>{{ rw.avatar }}</i>{{ rw.lead }}</span>
                    <span v-for="ce in rw.cells" :key="ce.id">{{ ce.text }}</span>
                    <span v-if="rw.status">
                      <em data-slot="app-status" :data-tone="rw.tone">{{ rw.status }}</em>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>
