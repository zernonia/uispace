import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'RadialMenu',
  slug: 'radial-menu',
  description: 'A round button that fans its actions out in an arc, one after another.',
  controller: { create: 'createRadialMenu', from: '@uispace/core/radial-menu', types: ['RadialItem'] },
  props: [{ name: 'items', type: 'RadialItem[]', sync: 'setItems' }],
  events: [{ name: 'select', type: '{ item: RadialItem }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Fan the actions out, or fold them back.',
      select: 'Choose an action: pass its id.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'radial-menu', ref: 'root', ':data-open': "state.open ? '' : undefined" }, [
    each('item', 'state.items', 'item.id',
      el('button', { type: 'button', 'data-slot': 'radial-menu-item', ':aria-label': 'item.label', ':title': 'item.label', ':tabindex': 'state.open ? 0 : -1', '--angle': 'item.angle', '--i': 'item.i', '@click': 'controller.select(item.id)' }, [text('item.icon')])),
    el('button', { type: 'button', 'data-slot': 'radial-menu-trigger', 'aria-label': 'Actions', ':aria-expanded': "state.open ? 'true' : 'false'", '@click': 'controller.toggle()' }),
  ]),
  demo: { scene: { class: 'scene-canvas scene-photo scene-photo-dusk', before: '<p class="scene-hint">Press + for quick actions</p>' }, imports: ['actions'], props: { items: 'actions' }, events: { select: '`${e.item.label}`' } },
})
