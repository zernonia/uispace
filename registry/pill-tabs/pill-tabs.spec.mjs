import { defineComponent, el, text, each } from '../spec.mjs'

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
  mount: 'root',
  template: el('div', { 'data-slot': 'pill-tabs', ref: 'root', role: 'tablist' }, [
    el('span', { 'data-slot': 'pill-tabs-hover', 'aria-hidden': 'true' }),
    el('span', { 'data-slot': 'pill-tabs-pill', 'aria-hidden': 'true' }),
    each('item', 'state.items', 'item.id',
      el('button', { type: 'button', role: 'tab', 'data-slot': 'pill-tabs-tab', ':data-id': 'item.id', ':aria-selected': "state.value === item.id ? 'true' : 'false'", '@click': 'controller.select(item.id)' }, [text('item.label')])),
  ]),
  demo: { imports: ['tabs'], props: { items: 'tabs' }, events: { change: '`Showing ${e.item.label}`' } },
})
