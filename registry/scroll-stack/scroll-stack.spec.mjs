import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ScrollStack',
  slug: 'scroll-stack',
  description: 'Cards that pin and pile up as you scroll, each sinking back as the next lands on it. For features, chapters or case studies.',
  controller: { create: 'createScrollStack', from: '@uispace/core/scroll-stack', types: ['ScrollStackItem'] },
  props: [
    { name: 'items', type: 'ScrollStackItem[]', sync: 'setItems' },
    // How much a covered card shrinks, per card on top.
    { name: 'depth', type: 'number', sync: 'setDepth', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'scroll-stack', ref: 'root', role: 'list', ':aria-label': 'state.label' }, [
    each('x', 'state.items', 'x.id', el('div', { 'data-slot': 'scroll-stack-item', role: 'listitem', '--i': 'x.i' }, [
      el('article', { 'data-slot': 'scroll-stack-card', '--tint': 'x.color' }, [
        el('div', { 'data-slot': 'scroll-stack-words' }, [when('x.eyebrow', el('small', {}, [text('x.eyebrow')])), el('h3', {}, [text('x.title')]), when('x.text', el('p', {}, [text('x.text')]))]),
        when('x.image', el('img', { ':src': 'x.image', alt: '', draggable: 'false', decoding: 'async' })),
      ]),
    ])),
  ]),
  demo: { scene: { class: 'scene-scroll' }, imports: ['stackCards'], props: { items: 'stackCards', label: "'A day in Kyoto'" } },
})
