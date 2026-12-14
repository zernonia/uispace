import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FaqSearch',
  slug: 'faq-search',
  block: 'FAQ',
  description: 'Questions with a search field: typing filters them and marks the words that matched; answers ease open and shut.',
  controller: { create: 'createFaqSearch', from: '@uispace/core/blocks/faq-search', types: ['FaqEntry'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'FaqEntry[]', sync: 'setItems' },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Open or close an answer: pass the question id.',
      clear: 'Clear the search.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'faq-search', 'data-block': '', ref: 'root' }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')]), el('p', {}, [text('state.subtitle')])]),
    el('div', { 'data-slot': 'faq-search-body' }, [
      el('div', { 'data-slot': 'faq-search-field' }, [
        el('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'aria-hidden': 'true' }, [el('circle', { cx: '11', cy: '11', r: '7' }), el('path', { d: 'm20 20-3.5-3.5' })]),
        el('input', { type: 'search', 'data-slot': 'faq-search-input', 'aria-label': 'Search questions', ':placeholder': 'state.placeholder', autocomplete: 'off' }),
        when('state.query', el('button', { type: 'button', 'data-slot': 'faq-search-clear', 'aria-label': 'Clear search', '@click': 'controller.clear()' }, ['×'])),
      ]),
      el('p', { 'data-slot': 'faq-search-count', role: 'status' }, [text('state.count')]),
      el('div', { 'data-slot': 'faq-search-list' }, [
        each('f', 'state.rows', 'f.id', el('div', { 'data-slot': 'faq-search-item', ':data-open': "f.open ? '' : undefined", '--i': 'f.index' }, [
          el('h3', {}, [
            el('button', { type: 'button', 'data-slot': 'faq-search-question', ':aria-expanded': "f.open ? 'true' : 'false'", '@click': 'controller.toggle(f.id)' }, [
              el('span', {}, [each('p', 'f.question', 'p.id', el('span', { ':data-hit': "p.hit ? '' : undefined" }, [text('p.text')]))]),
              el('i', { 'aria-hidden': 'true' }),
            ]),
          ]),
          el('div', { 'data-slot': 'faq-search-answer' }, [el('div', {}, [el('p', {}, [each('p', 'f.answer', 'p.id', el('span', { ':data-hit': "p.hit ? '' : undefined" }, [text('p.text')]))])])]),
        ])),
      ]),
      when('state.empty', el('div', { 'data-slot': 'faq-search-empty' }, [
        el('p', {}, ['No questions match “', text('state.query'), '”.']),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.clear()' }, ['Clear search']),
      ])),
    ]),
  ]),
  demo: { imports: ['faqs'], props: { title: "'How can we help?'", subtitle: "'Search the questions people ask most.'", items: 'faqs' } },
})
