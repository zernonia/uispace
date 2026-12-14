import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ThemeToggle from '../theme-toggle/theme-toggle.spec.mjs'
import BlossomPicker from '../blossom-picker/blossom-picker.spec.mjs'

export default defineComponent({
  name: 'SettingsAppearance',
  slug: 'settings-appearance',
  block: 'Settings',
  description: 'Appearance settings: light or dark, an accent from the blossom picker, and a preview that takes both.',
  controller: { create: 'createSettingsAppearance', from: '@uispace/core/blocks/settings-appearance', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'dark', type: 'boolean', sync: 'setDark', optional: true },
    { name: 'selected', type: 'number', sync: 'setSelected', optional: true },
  ],
  events: [
    { name: 'change', type: '{ dark: boolean; accent: string }', option: 'onChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      mode: 'Use dark (true) or light (false).',
      accent: 'Set the accent colour: pass a hex like #3b82f6.',
    },
  },
  mount: 'root',
  template: section('settings-appearance', [
    head(),
    el('div', { 'data-slot': 'settings-appearance-grid' }, [
      panel('theme', 'Theme', [
        el('div', { 'data-slot': 'settings-appearance-mode' }, [use(ThemeToggle, { ':dark': 'state.dark', '@change': 'controller.mode($event.dark)' }), el('p', {}, [el('b', {}, [text('state.mode')]), el('small', {}, [text('state.modeText')])])]),
        el('div', { 'data-slot': 'settings-appearance-preview', ':data-dark': "state.dark ? '' : undefined", '--accent': 'state.accent' }, [
          el('header', {}, [el('i'), el('b', {}, ['Weekly report']), el('span', {}, ['Share'])]),
          el('div', { 'aria-hidden': 'true' }, [el('i'), el('i'), el('i'), el('i'), el('i')]),
          el('p', {}, ['Sign-ups are up 12% on last week.']),
        ]),
      ]),
      panel('accent', 'Accent', [use(BlossomPicker, { ':selected': 'state.selected', '@change': 'controller.accent($event.hex)' })]),
    ]),
  ]),
  demo: { props: { heading: "'Appearance'", subheading: "'Pick a mode and an accent; the preview follows.'" }, events: { change: '`${e.dark ? "Dark" : "Light"}, ${e.accent}`' } },
})
