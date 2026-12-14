import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'LimelightNav',
  slug: 'limelight-nav',
  description: 'A bar of icon tabs with a lamp over the active one; the lamp and its cone of light glide to whichever you pick.',
  controller: { create: 'createLimelightNav', from: '@uispace/core/limelight-nav', types: ['LimelightItem'] },
  props: [
    { name: 'items', type: 'LimelightItem[]', sync: 'setItems' },
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string }', option: 'onValueChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Switch to a tab: pass its id.',
    },
  },
  mount: 'root',
  template: el('nav', { 'data-slot': 'limelight-nav', ref: 'root' }, [
    el('span', { 'data-slot': 'limelight-nav-light', 'aria-hidden': 'true' }),
    each('tab', 'state.tabs', 'tab.id',
      el('button', { type: 'button', 'data-slot': 'limelight-nav-tab', ':data-id': 'tab.id', ':aria-label': 'tab.label', ':aria-current': "tab.active ? 'page' : undefined", '@click': 'controller.select(tab.id)' }, [
        el('span', { 'data-slot': 'limelight-nav-icon', 'aria-hidden': 'true' }, [text('tab.icon')]),
      ])),
  ]),
  demo: { imports: ['limelightItems'], props: { items: 'limelightItems' }, events: { valueChange: '`Went to ${e.value}`' } },
})
