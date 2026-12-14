import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'ToggleGroup',
  slug: 'toggle-group',
  description: 'Options where one (or several) can be on; a pill springs to the chosen one. Arrow keys move between them.',
  controller: { create: 'createToggleGroup', from: '@uispace/core/toggle-group', types: ['ToggleOption'] },
  props: [
    { name: 'items', type: 'ToggleOption[]', sync: 'setItems' },
    { name: 'value', type: 'string[]', sync: 'setValue', optional: true },
    { name: 'multiple', type: 'boolean', sync: 'setMultiple', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string[] }', option: 'onValueChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Switch an option on or off: pass its value.',
    },
  },
  mount: 'root',
  template: el('div', { role: 'group', 'data-slot': 'toggle-group', 'data-us': '', ref: 'root', ':data-multiple': "state.multiple ? '' : undefined" }, [
    el('span', { 'data-slot': 'toggle-group-pill', 'aria-hidden': 'true' }),
    each('item', 'state.items', 'item.value',
      el('button', { type: 'button', 'data-slot': 'toggle-group-item', ':data-value': 'item.value', ':aria-pressed': "item.on ? 'true' : 'false'", ':tabindex': 'item.tabindex', ':disabled': 'item.disabled', '@click': 'controller.toggle(item.value)' }, [text('item.label')])),
  ]),
  demo: { scene: { class: 'scene-editor', before: '<p class="scene-text">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p>' }, imports: ['alignOptions'], props: { items: 'alignOptions' }, events: { valueChange: "`Aligned ${e.value.join(', ')}`" } },
})
