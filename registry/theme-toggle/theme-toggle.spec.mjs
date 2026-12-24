import { defineComponent, el } from '../spec.mjs'

export default defineComponent({
  name: 'ThemeToggle',
  slug: 'theme-toggle',
  description: 'A sun that turns into a moon: rays tuck in and a bite slides across.',
  controller: { create: 'createThemeToggle', from: '@uispace/core/theme-toggle', types: [] },
  props: [{ name: 'dark', type: 'boolean', sync: 'setDark', optional: true }],
  events: [{ name: 'change', type: '{ dark: boolean }', option: 'onChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Switch between light and dark.',
    },
  },
  mount: 'root',
  template: el('button', { type: 'button', 'data-slot': 'theme-toggle', ref: 'root', ':aria-label': 'state.label', ':aria-pressed': "state.dark ? 'true' : 'false'", '@click': 'controller.toggle()' }, [
    el('span', { 'data-slot': 'theme-toggle-icon', 'aria-hidden': 'true' }),
  ]),
  demo: { scene: { class: 'scene-bar scene-bar-site', before: '<b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>', after: '<div class="scene-site"><b>Slow trips, well planned</b><span>Trains, small hotels and one good meal a day.</span></div>' }, events: { change: "`${e.dark ? 'Dark' : 'Light'} theme`" } },
})
