import { defineComponent, el, text, each, prim } from '../spec.mjs'

export default defineComponent({
  name: 'PillTabs',
  slug: 'pill-tabs',
  description: 'Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.',
  controller: { create: 'createPillTabs', from: '@uispace/core/pill-tabs', types: ['PillTab'] },
  props: [
    { name: 'items', type: 'PillTab[]', sync: 'setItems' },
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
  ],
  events: [{ name: 'change', type: '{ item: PillTab }', option: 'onChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Switch to a tab: pass its id.',
    },
  },
  mount: 'root',
  // The tabs are UI SDK's: one tab stop, and the arrow keys, Home and End move between them.
  template: el('div', { 'data-slot': 'pill-tabs', ref: 'root' }, [
    el('span', { 'data-slot': 'pill-tabs-hover', 'aria-hidden': 'true' }),
    el('span', { 'data-slot': 'pill-tabs-pill', 'aria-hidden': 'true' }),
    prim('Tabs', { 'data-part': 'pill-tabs-root', ':value': 'state.value', '@valueChange': 'controller.select($value)' }, [
      prim('TabsList', { 'data-part': 'pill-tabs-list' }, [
        each('item', 'state.items', 'item.id',
          prim('TabsTab', { 'data-part': 'pill-tabs-tab', ':value': 'item.id', ':data-id': 'item.id' }, [text('item.label')])),
      ]),
    ]),
  ]),
  demo: { imports: ['tabs'], props: { items: 'tabs' }, events: { change: '`Showing ${e.item.label}`' } },
})
