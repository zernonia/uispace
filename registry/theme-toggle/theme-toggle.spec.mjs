import { defineComponent, el } from '../spec.mjs'

export default defineComponent({
  name: 'ThemeToggle',
  slug: 'theme-toggle',
  description: 'A sun that turns into a moon: rays tuck in and a bite slides across.',
  controller: { create: 'createThemeToggle', from: '@uiverse/core/theme-toggle', types: [] },
  props: [{ name: 'dark', type: 'boolean', sync: 'setDark', optional: true }],
  events: [{ name: 'change', type: '{ dark: boolean }', option: 'onChange' }],
  slots: [],
  mount: 'root',
  template: el('button', { type: 'button', 'data-slot': 'theme-toggle', ref: 'root', ':aria-label': 'state.label', ':aria-pressed': "state.dark ? 'true' : 'false'", '@click': 'controller.toggle()' }, [
    el('span', { 'data-slot': 'theme-toggle-icon', 'aria-hidden': 'true' }),
  ]),
  demo: { events: { change: "`${e.dark ? 'Dark' : 'Light'} theme`" } },
})
