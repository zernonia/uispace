import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'FaqSplit',
  slug: 'faq-split',
  block: 'FAQ',
  description: 'A heading on one side and questions on the other; one answer opens at a time, its height easing open.',
  controller: { create: 'createFaqSplit', from: '@uispace/core/blocks/faq-split', types: ['Faq'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'Faq[]', sync: 'setItems' },
    // The id of the question open at first.
    { name: 'open', type: 'string', sync: 'setOpen', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Open or close an answer: pass the question id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'faq-split', 'data-block': '', ref: 'root' }, [
    el('div', { 'data-slot': 'faq-split-layout' }, [
    el('header', { 'data-slot': 'faq-split-head' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
    ]),
    el('div', { 'data-slot': 'faq-split-list' }, [
      each('f', 'state.rows', 'f.id', el('div', { 'data-slot': 'faq-split-item', ':data-open': "f.open ? '' : undefined" }, [
        el('h3', {}, [
          el('button', { type: 'button', 'data-slot': 'faq-split-question', ':aria-expanded': "f.open ? 'true' : 'false'", '@click': 'controller.toggle(f.id)' }, [
            el('span', {}, [text('f.question')]),
            el('i', { 'aria-hidden': 'true' }),
          ]),
        ]),
        el('div', { 'data-slot': 'faq-split-answer' }, [el('div', {}, [el('p', {}, [text('f.answer')])])]),
      ])),
    ]),
    ]),
  ]),
  demo: { imports: ['faqs'], props: { title: "'Questions, answered'", subtitle: "'Can’t find what you need? Write to us and a person will reply.'", items: 'faqs' } },
})
