import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'Typewriter',
  slug: 'typewriter',
  description: 'Types a phrase, pauses, deletes it and types the next, with a blinking caret.',
  controller: { create: 'createTypewriter', from: '@uispace/core/typewriter', types: [] },
  props: [{ name: 'words', type: 'string[]', sync: 'setWords' }],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { 'data-slot': 'typewriter', ref: 'root', ':data-typing': "state.typing ? '' : undefined" }, [
    el('span', { 'data-slot': 'typewriter-text' }, [text('state.text')]),
    el('span', { 'data-slot': 'typewriter-caret', 'aria-hidden': 'true' }),
  ]),
  demo: { scene: { class: 'scene-hero', before: '<small class="scene-eyebrow">Write it once</small>' }, imports: ['phrases'], props: { words: 'phrases' } },
})
