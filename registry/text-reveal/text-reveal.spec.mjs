import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'TextReveal',
  slug: 'text-reveal',
  description: 'Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.',
  controller: { create: 'createTextReveal', from: '@uispace/core/text-reveal', types: [] },
  props: [
    { name: 'text', type: 'string', sync: 'setText' },
    { name: 'by', type: "'word' | 'letter'", sync: 'setBy', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { 'data-slot': 'text-reveal', ref: 'root' }, [
    el('span', { 'data-slot': 'sr-only' }, [text('state.text')]),
    each('part', 'state.parts', 'part.key',
      el('span', { 'data-slot': 'text-reveal-part', 'aria-hidden': 'true', ':data-space': "part.space ? '' : undefined", '--i': 'part.index' }, [text('part.text')])),
  ]),
  demo: { scene: { class: 'scene-hero scene-photo scene-photo-words', before: '<small class="scene-eyebrow">Our manifesto</small>' },
    imports: ['lines', 'nextLine'],
    state: { line: 'lines[0]' },
    props: { text: 'line' },
    controls: [{ label: 'Next line', set: ['line', 'nextLine(line)'] }],
  },
})
