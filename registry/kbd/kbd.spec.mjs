import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'Kbd',
  slug: 'kbd',
  description: 'A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.',
  controller: { create: 'createKbd', from: '@uiverse/core/kbd', types: [] },
  props: [{ name: 'keys', type: 'string[] | string', sync: 'setKeys' }],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { 'data-slot': 'kbd-group', ref: 'root', ':data-pressed': "state.pressed ? '' : undefined" }, [
    each('key', 'state.keys', 'key.id', el('kbd', { 'data-slot': 'kbd' }, [text('key.label')])),
  ]),
  demo: { props: { keys: "'shift+k'" } },
})
