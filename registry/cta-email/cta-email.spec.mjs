import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'CtaEmail',
  slug: 'cta-email',
  block: 'CTA',
  description: 'A call to action with an email field that checks the address, shakes when it is wrong and turns into a thank-you with a drawn check.',
  controller: { create: 'createCtaEmail', from: '@uiverse/core/blocks/cta-email', types: [] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
  ],
  events: [{ name: 'subscribe', type: '{ email: string }', option: 'onSubscribe' }],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'cta-email', 'data-block': '', ref: 'root', ':data-done': "state.done ? '' : undefined" }, [
    el('div', { 'data-slot': 'cta-email-panel' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
      when('!state.done',
        el('form', { 'data-slot': 'cta-email-form', novalidate: '' }, [
          el('input', { 'data-slot': 'cta-email-input', type: 'email', name: 'email', autocomplete: 'email', 'aria-label': 'Email address', ':placeholder': 'state.placeholder', ':aria-invalid': "state.error ? 'true' : undefined" }),
          el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid' }, [text('state.button')]),
        ]),
        el('p', { 'data-slot': 'cta-email-done', role: 'status' }, [el('span', { 'data-slot': 'cta-email-check', 'aria-hidden': 'true' }), 'You’re on the list. We sent a confirmation to ', el('b', {}, [text('state.email')]), '.'])),
      el('p', { 'data-slot': 'cta-email-error', 'aria-live': 'polite' }, [text('state.error')]),
    ]),
  ]),
  demo: { props: { title: "'Be first to try uiverse Pro'", subtitle: "'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'" }, events: { subscribe: '`Subscribed ${e.email}`' } },
})
