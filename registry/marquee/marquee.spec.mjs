import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'Marquee',
  slug: 'marquee',
  description: 'An endless row that drifts sideways and eases to a crawl while hovered.',
  controller: { create: 'createMarquee', from: '@uispace/core/marquee', types: [] },
  props: [
    { name: 'items', type: 'string[]', sync: 'setItems' },
    // Pixels per second; negative runs the other way. Default 60.
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'marquee', ref: 'root' }, [
    el('div', { 'data-slot': 'marquee-track' }, [
      each('entry', 'state.loop', 'entry.key',
        el('span', { 'data-slot': 'marquee-item', ':aria-hidden': "entry.copy ? 'true' : undefined" }, [text('entry.item')])),
    ]),
  ]),
  demo: { imports: ['frameworks'], props: { items: 'frameworks' } },
})
