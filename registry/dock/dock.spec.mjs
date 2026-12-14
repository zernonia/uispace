import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'Dock',
  slug: 'dock',
  description: 'A macOS-style dock: icons swell as the pointer passes and push their neighbours aside; a click bounces.',
  controller: { create: 'createDock', from: '@uispace/core/dock', types: ['DockItem'] },
  props: [{ name: 'items', type: 'DockItem[]', sync: 'setItems' }],
  events: [{ name: 'select', type: '{ item: DockItem }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Choose a dock item: pass its id.',
    },
  },
  mount: 'root',
  template: el('nav', { 'data-slot': 'dock', ref: 'root' }, [
    each('item', 'state.items', 'item.id',
      el('button', { type: 'button', 'data-slot': 'dock-item', ':data-id': 'item.id', ':aria-label': 'item.label', '--dock-color': 'item.color', '@click': 'controller.select(item.id)' }, [
        el('span', { 'data-slot': 'dock-icon', 'aria-hidden': 'true' }, [text('item.icon')]),
        el('span', { 'data-slot': 'dock-label', 'aria-hidden': 'true' }, [text('item.label')]),
      ])),
  ]),
})
