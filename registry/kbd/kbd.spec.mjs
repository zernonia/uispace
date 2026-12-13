import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'Kbd',
  slug: 'kbd',
  description: 'A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.',
  controller: { create: 'createKbd', from: '@uispace/core/kbd', types: [] },
  props: [{ name: 'keys', type: 'string[] | string', sync: 'setKeys' }],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { 'data-slot': 'kbd-group', ref: 'root', ':data-pressed': "state.pressed ? '' : undefined" }, [
    each('key', 'state.keys', 'key.id', el('kbd', { 'data-slot': 'kbd' }, [text('key.label')])),
  ]),
  demo: { scene: { class: 'scene-keys', before: '<p><span>New file</span><span class=\"scene-kbd\">⌘ N</span></p><p><span>Save all</span><span class=\"scene-kbd\">⌘ ⌥ S</span></p><span class="scene-label">Search everything</span>' }, props: { keys: "'shift+k'" } },
})
