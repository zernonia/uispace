import { defineComponent, el, text, each, when, prim } from '../spec.mjs'
import { appWindow } from '../_app-window.mjs'

export default defineComponent({
  name: 'AuthSplit',
  slug: 'auth-split',
  block: 'Account',
  description: 'Sign in, create an account or reset a password on one page, the form changing in place beside the product and a customer’s words.',
  controller: { create: 'createAuthSplit', from: '@uispace/core/blocks/auth-split', types: ['AppScreen'] },
  props: [
    { name: 'brand', type: 'string', sync: 'setBrand' },
    { name: 'mode', type: "'signin' | 'signup' | 'reset'", sync: 'setMode', optional: true },
    { name: 'signinTitle', type: 'string', sync: 'setSigninTitle', optional: true },
    { name: 'signupTitle', type: 'string', sync: 'setSignupTitle', optional: true },
    { name: 'signupText', type: 'string', sync: 'setSignupText', optional: true },
    { name: 'resetTitle', type: 'string', sync: 'setResetTitle', optional: true },
    { name: 'providers', type: 'string[]', sync: 'setProviders', optional: true },
    { name: 'app', type: 'AppScreen', sync: 'setApp' },
    { name: 'quote', type: 'string', sync: 'setQuote', optional: true },
    { name: 'author', type: 'string', sync: 'setAuthor', optional: true },
    { name: 'byline', type: 'string', sync: 'setByline', optional: true },
    { name: 'avatar', type: 'string', sync: 'setAvatar', optional: true },
    { name: 'loading', type: 'boolean', sync: 'setLoading', optional: true },
    { name: 'error', type: 'string', sync: 'setError', optional: true },
  ],
  events: [
    { name: 'authenticate', type: "{ mode: 'signin' | 'signup' | 'reset'; email: string; password: string; name: string }", option: 'onAuthenticate' },
    { name: 'provider', type: '{ provider: string }', option: 'onProvider' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      go: 'Show another form: pass "signin", "signup" or "reset".',
      provider: 'Continue with a provider: pass its name.',
      toggleReveal: 'Show or hide the password.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'auth-split', 'data-block': '', ref: 'root' }, [
    el('div', { 'data-slot': 'auth-split-layout' }, [
      el('div', { 'data-slot': 'auth-split-main' }, [
        el('p', { 'data-slot': 'auth-split-brand' }, [el('i', { 'aria-hidden': 'true' }, [text('state.mark')]), text('state.brand')]),
        el('form', { 'data-slot': 'auth-split-form', novalidate: '' }, [
          el('h1', {}, [text('state.title')]),
          when('state.text', el('p', { 'data-slot': 'auth-split-text' }, [text('state.text')])),
          when('state.hasProviders', el('div', { 'data-slot': 'auth-split-providers' }, [each('p', 'state.providers', 'p.id', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.provider(p.id)' }, ['Continue with ', text('p.label')]))])),
          when('state.hasProviders', el('p', { 'data-slot': 'login-card-or' }, [el('span', {}, ['or'])])),
          when('state.up', el('label', { 'data-slot': 'contact-form-field' }, [el('span', {}, ['Your name']), el('input', { name: 'name', type: 'text', autocomplete: 'name', 'data-slot': 'input' })])),
          el('label', { 'data-slot': 'contact-form-field' }, [el('span', {}, ['Email']), el('input', { name: 'email', type: 'email', autocomplete: 'email', 'data-slot': 'input' })]),
          when('!state.reset', el('div', { 'data-slot': 'contact-form-field' }, [
            el('span', { 'data-slot': 'login-card-label' }, [
              el('label', { for: 'auth-split-password' }, ['Password']),
              when('!state.up', el('button', { type: 'button', 'data-slot': 'login-card-link', '@click': "controller.go('reset')" }, ['Forgot it?'])),
            ]),
            el('span', { 'data-slot': 'login-card-password' }, [
              el('input', { id: 'auth-split-password', name: 'password', ':type': 'state.passwordKind', ':autocomplete': 'state.passwordFill', 'data-slot': 'input' }),
              el('button', { type: 'button', 'data-slot': 'login-card-reveal', ':aria-label': "state.reveal ? 'Hide password' : 'Show password'", ':aria-pressed': "state.reveal ? 'true' : 'false'", '@click': 'controller.toggleReveal()' }),
            ]),
          ])),
          el('p', { 'data-slot': 'auth-split-error', 'aria-live': 'polite' }, [text('state.error')]),
          el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', ':disabled': 'state.loading' }, [text('state.submit')]),
          el('p', { 'data-slot': 'auth-split-sent', role: 'status' }, [text('state.sent')]),
        ]),
        el('p', { 'data-slot': 'auth-split-other' }, [text('state.ask'), ' ', el('button', { type: 'button', 'data-slot': 'login-card-link', '@click': 'controller.swap()' }, [text('state.other')])]),
      ]),
      el('aside', { 'data-slot': 'auth-split-side' }, [
        when('state.quote', el('figure', {}, [
          el('blockquote', {}, [text('state.quote')]),
          el('figcaption', {}, [when('state.avatar', el('img', { ':src': 'state.avatar', alt: '', draggable: 'false', decoding: 'async' })), el('span', {}, [el('b', {}, [text('state.author')]), el('small', {}, [text('state.byline')])])]),
        ])),
        el('div', { 'data-slot': 'auth-split-app' }, [appWindow('state.app')]),
      ]),
    ]),
  ]),
  demo: { imports: ['ledgerApp', 'authFace'], props: { brand: "'Tally'", signinTitle: "'Welcome back'", signupTitle: "'Start your free month'", signupText: "'No card needed.'", providers: "['Google', 'Apple']", app: 'ledgerApp', quote: "'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.'", author: "'Nadia Okafor'", byline: "'Founder, Juno Ceramics'", avatar: 'authFace' }, events: { authenticate: '`${e.mode}: ${e.email}`', provider: '`Continue with ${e.provider}`' } },
})
