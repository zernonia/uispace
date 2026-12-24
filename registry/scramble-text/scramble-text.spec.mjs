import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'ScrambleText',
  slug: 'scramble-text',
  description: 'Letters churn through random glyphs and settle into the text, on show, on change and on hover.',
  controller: { create: 'createScrambleText', from: '@uispace/core/scramble-text', types: [] },
  props: [{ name: 'text', type: 'string', sync: 'setText' }],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { 'data-slot': 'scramble-text', ref: 'root' }, [
    el('span', { 'data-slot': 'sr-only' }, [text('state.text')]),
    each('char', 'state.chars', 'char.key',
      el('span', { 'data-slot': 'scramble-text-char', 'aria-hidden': 'true', ':data-settled': "char.settled ? '' : undefined" }, [text('char.char')])),
  ]),
  demo: { scene: { class: 'scene-hero scene-departures', before: '<small class="scene-eyebrow">Now boarding</small>' }, imports: ['lines', 'nextLine'], state: { line: 'lines[1]' }, props: { text: 'line' }, controls: [{ label: 'Next line', set: ['line', 'nextLine(line)'] }] },
})
