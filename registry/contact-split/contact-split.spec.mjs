import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'ContactSplit',
  slug: 'contact-split',
  block: 'Contact',
  description: 'Contact in two halves: ways to reach the team over a map with a bouncing pin, and a form with topic chips that turns into a thank-you once sent.',
  controller: { create: 'createContactSplit', from: '@uispace/core/blocks/contact-split', types: ['ContactWay'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'ways', type: 'ContactWay[]', sync: 'setWays' },
    { name: 'topics', type: 'string[]', sync: 'setTopics', optional: true },
    { name: 'city', type: 'string', sync: 'setCity', optional: true },
  ],
  events: [{ name: 'send', type: '{ topic: string; name: string; email: string; message: string }', option: 'onSend' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      topic: 'Choose a topic chip: pass its text.',
      again: 'Clear the form to send another message.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'contact-split', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'contact-split-card' }, [
      el('div', { 'data-slot': 'contact-split-info' }, [
        el('h2', {}, [text('state.heading')]),
        el('p', {}, [text('state.subheading')]),
        el('dl', {}, [each('w', 'state.ways', 'w.id', el('div', { '--i': 'w.i', ':data-way': 'w.id' }, [el('dt', {}, [text('w.label')]), el('dd', {}, [text('w.value')])]))]),
        el('div', { 'data-slot': 'contact-split-map', 'aria-hidden': 'true' }, [el('i'), when('state.city', el('span', {}, [text('state.city')]))]),
      ]),
      el('div', { 'data-slot': 'contact-split-side' }, [
        when('!state.done',
          el('form', { 'data-slot': 'contact-split-form', novalidate: '' }, [
            prim('RadioGroup', { 'data-part': 'contact-split-topics', 'data-variant': 'chips', ':value': "state.topicPick", '@valueChange': "controller.topic($value)", 'aria-label': 'Topic' }, [
              each('t', 'state.topics', 't.id', prim('Radio', { ':value': "t.id" }, [text('t.t')])),
            ]),
            el('label', {}, [el('span', {}, ['Name']), el('input', { name: 'name', autocomplete: 'name' })]),
            el('label', {}, [el('span', {}, ['Email']), el('input', { name: 'email', type: 'email', autocomplete: 'email' })]),
            el('label', {}, [el('span', {}, ['Message']), el('textarea', { name: 'message' })]),
            el('p', { 'data-slot': 'contact-split-error', 'aria-live': 'polite' }, [text('state.error')]),
            el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': 'state.busy' }, [when('state.busy', el('span', {}, ['Sending…']), el('span', {}, ['Send message']))]),
          ]),
          el('div', { 'data-slot': 'contact-split-done', role: 'status' }, [
            el('span', { 'data-slot': 'contact-split-plane', 'aria-hidden': 'true' }),
            el('h3', {}, ['Thanks, ', text('state.name'), '!']),
            el('p', {}, ['We usually reply within a working day.']),
            el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', '@click': 'controller.again()' }, ['Send another']),
          ])),
      ]),
    ]),
  ]),
  demo: { imports: ['contactWays'], props: { heading: "'Talk to a human'", subheading: "'Questions about licences, a bug in a block, or a talk invitation: we read everything.'", ways: 'contactWays', city: "'Kuala Lumpur'" }, events: { send: '`Sent (${e.topic}) from ${e.email}`' } },
})
