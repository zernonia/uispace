import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'LoginCard',
  slug: 'login-card',
  block: 'Login',
  description: 'Sign in with email and password (with a show / hide toggle) or another provider; it shakes when the details are wrong.',
  controller: { create: 'createLoginCard', from: '@uispace/core/blocks/login-card', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'providers', type: 'string[]', sync: 'setProviders', optional: true },
    // An error from your server, such as a wrong password.
    { name: 'error', type: 'string', sync: 'setError', optional: true },
    { name: 'loading', type: 'boolean', sync: 'setLoading', optional: true },
  ],
  events: [
    { name: 'login', type: '{ email: string; password: string }', option: 'onLogin' },
    { name: 'provider', type: '{ provider: string }', option: 'onProvider' },
    // “Forgot?” or “Create one” was pressed.
    { name: 'link', type: "{ link: 'forgot' | 'signup' }", option: 'onLink' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggleReveal: 'Show or hide the password.',
      link: 'Follow a link: pass "forgot" or "signup".',
      provider: 'Sign in with another provider: pass its id.',
    },
  },
  mount: 'root',
  template: el('form', { 'data-slot': 'login-card', 'data-block': '', ref: 'root', novalidate: '' }, [
    el('span', { 'data-slot': 'login-card-logo', 'aria-hidden': 'true' }),
    el('h2', {}, [text('state.heading')]),
    el('p', { 'data-slot': 'login-card-subtitle' }, [text('state.subtitle')]),
    when('state.providers.length > 0', el('div', { 'data-slot': 'login-card-providers' }, [
      each('p', 'state.providers', 'p.id', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.provider(p.id)' }, ['Continue with ', text('p.label')])),
    ])),
    when('state.providers.length > 0', el('p', { 'data-slot': 'login-card-or' }, [el('span', {}, ['or'])])),
    el('label', { 'data-slot': 'contact-form-field' }, [
      el('span', {}, ['Email']),
      el('input', { name: 'email', type: 'email', autocomplete: 'email', 'data-slot': 'input' }),
    ]),
    el('div', { 'data-slot': 'contact-form-field' }, [
      el('span', { 'data-slot': 'login-card-label' }, [
        el('label', { for: 'login-card-password' }, ['Password']),
        el('button', { type: 'button', 'data-slot': 'login-card-link', '@click': "controller.link('forgot')" }, ['Forgot?']),
      ]),
      el('span', { 'data-slot': 'login-card-password' }, [
        el('input', { id: 'login-card-password', name: 'password', ':type': "state.reveal ? 'text' : 'password'", autocomplete: 'current-password', 'data-slot': 'input' }),
        el('button', { type: 'button', 'data-slot': 'login-card-reveal', ':aria-label': "state.reveal ? 'Hide password' : 'Show password'", ':aria-pressed': "state.reveal ? 'true' : 'false'", '@click': 'controller.toggleReveal()' }),
      ]),
    ]),
    el('p', { 'data-slot': 'login-card-error', 'aria-live': 'polite' }, [text('state.error')]),
    el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': 'state.loading' }, [text("state.loading ? 'Signing in…' : 'Sign in'")]),
    el('p', { 'data-slot': 'login-card-foot' }, ['No account? ', el('button', { type: 'button', 'data-slot': 'login-card-link', '@click': "controller.link('signup')" }, ['Create one'])]),
  ]),
  demo: { imports: ['loginProviders'], props: { providers: 'loginProviders' }, events: { login: '`Signing in ${e.email}`', provider: '`Continue with ${e.provider}`' } },
})
