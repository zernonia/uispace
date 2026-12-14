import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'CaseStudy',
  slug: 'case-study',
  block: 'Testimonials',
  description: 'A customer story: the quote and who said it beside the results, as figures that count up when the section scrolls in.',
  controller: { create: 'createCaseStudy', from: '@uispace/core/blocks/case-study', types: ['CaseMetric'] },
  props: [
    { name: 'company', type: 'string', sync: 'setCompany' },
    { name: 'quote', type: 'string', sync: 'setQuote' },
    { name: 'author', type: 'string', sync: 'setAuthor' },
    { name: 'byline', type: 'string', sync: 'setByline', optional: true },
    { name: 'metrics', type: 'CaseMetric[]', sync: 'setMetrics' },
    { name: 'hue', type: 'number', sync: 'setHue', optional: true },
    { name: 'link', type: 'string', sync: 'setLink', optional: true },
  ],
  events: [{ name: 'read', type: 'Record<string, never>', option: 'onRead' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      read: 'Open the full story.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'case-study', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", '--hue': 'state.hue' }, [
    el('div', { 'data-slot': 'case-study-card' }, [
      el('div', { 'data-slot': 'case-study-quote' }, [
        el('p', { 'data-slot': 'case-study-company' }, [el('i', { 'aria-hidden': 'true' }, [text('state.mark')]), text('state.company')]),
        el('blockquote', {}, [el('p', {}, [text('state.quote')])]),
        el('div', { 'data-slot': 'case-study-author' }, [el('span', { 'aria-hidden': 'true' }, [text('state.initials')]), el('b', {}, [text('state.author')]), el('small', {}, [text('state.byline')])]),
        el('button', { type: 'button', 'data-slot': 'case-study-link', '@click': 'controller.read()' }, [text('state.link'), el('i', { 'aria-hidden': 'true' }, ['→'])]),
      ]),
      el('dl', { 'data-slot': 'case-study-metrics' }, [
        each('m', 'state.metrics', 'm.id', el('div', { 'data-slot': 'case-study-metric', '--i': 'm.i', '--n': 'm.n' }, [
          el('dt', {}, [text('m.label')]),
          el('dd', {}, [el('span', { 'aria-hidden': 'true' }, [text('m.prefix'), el('b'), text('m.suffix')]), el('span', { 'data-slot': 'sr-only' }, [text('m.spoken')])]),
        ])),
      ]),
    ]),
  ]),
  demo: { imports: ['caseMetrics'], props: { company: "'Northwind'", quote: "'We rebuilt our onboarding with uispace in a sprint. The motion is what people mention first, and it shipped to our React app and our Vue admin from the same code.'", author: "'Ada Lovelace'", byline: "'Head of Product, Northwind'", metrics: 'caseMetrics', hue: '160' }, events: { read: "'Read the story'" } },
})
