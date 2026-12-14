import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ContactForm',
  slug: 'contact-form',
  block: 'Contact',
  description: 'Contact details beside a form that checks each field on submit, shows what to fix, and thanks the sender when it is sent.',
  controller: { create: 'createContactForm', from: '@uispace/core/blocks/contact-form', types: ['ContactDetail'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'details', type: 'ContactDetail[]', sync: 'setDetails', optional: true },
  ],
  events: [{ name: 'send', type: '{ name: string; email: string; message: string }', option: 'onSend' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      reset: 'Clear the form to send another message.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'contact-form', 'data-block': '', ref: 'root' }, [
    el('div', { 'data-slot': 'contact-form-layout' }, [
    el('div', { 'data-slot': 'contact-form-info' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
      el('dl', {}, [each('d', 'state.details', 'd.id', el('div', {}, [el('dt', {}, [text('d.label')]), el('dd', {}, [text('d.value')])]))]),
    ]),
    when('!state.sent',
      el('form', { 'data-slot': 'contact-form-form', novalidate: '' }, [
        el('label', { 'data-slot': 'contact-form-field' }, [
          el('span', {}, ['Name']),
          el('input', { name: 'name', autocomplete: 'name', 'data-slot': 'input', ':aria-invalid': "state.errors.name ? 'true' : undefined" }),
          el('small', {}, [text('state.errors.name')]),
        ]),
        el('label', { 'data-slot': 'contact-form-field' }, [
          el('span', {}, ['Email']),
          el('input', { name: 'email', type: 'email', autocomplete: 'email', 'data-slot': 'input', ':aria-invalid': "state.errors.email ? 'true' : undefined" }),
          el('small', {}, [text('state.errors.email')]),
        ]),
        el('label', { 'data-slot': 'contact-form-field' }, [
          el('span', {}, ['Message']),
          el('textarea', { name: 'message', 'data-slot': 'textarea', ':aria-invalid': "state.errors.message ? 'true' : undefined" }),
          el('small', {}, [text('state.errors.message')]),
        ]),
        el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': 'state.sending' }, [text("state.sending ? 'Sending…' : 'Send message'")]),
      ]),
      el('div', { 'data-slot': 'contact-form-sent', role: 'status' }, [
        el('span', { 'data-slot': 'cta-email-check', 'aria-hidden': 'true' }),
        el('b', {}, ['Message sent']),
        el('p', {}, ['Thanks for writing. We reply within one working day.']),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.reset()' }, ['Send another']),
      ])),
    ]),
  ]),
  demo: { imports: ['contactDetails'], props: { title: "'Talk to us'", subtitle: "'Questions about Pro, licences or a custom component? We’re happy to help.'", details: 'contactDetails' }, events: { send: '`Sent by ${e.name}`' } },
})
