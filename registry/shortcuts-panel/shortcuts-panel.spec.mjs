import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Kbd from '../kbd/kbd.spec.mjs'
import ToggleGroup from '../toggle-group/toggle-group.spec.mjs'
import ShortcutList from '../shortcut-list/shortcut-list.spec.mjs'

export default defineComponent({
  name: 'ShortcutsPanel',
  slug: 'shortcuts-panel',
  block: 'Application',
  description: 'Keyboard shortcuts, searchable, with a macOS / Windows switch that rewrites the keys.',
  controller: { create: 'createShortcutsPanel', from: '@uispace/core/blocks/shortcuts-panel', types: ['ShortcutGroup'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'groups', type: 'ShortcutGroup[]', sync: 'setGroups' },
    { name: 'platform', type: "'mac' | 'windows'", sync: 'setPlatform', optional: true },
  ],
  events: [
    { name: 'platformChange', type: '{ platform: string }', option: 'onPlatformChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      platform: 'Show the keys for a platform: pass ["mac"] or ["windows"].',
    },
  },
  mount: 'root',
  template: section('shortcuts-panel', [
    head(),
    el('div', { 'data-slot': 'shortcuts-panel-bar' }, [
      el('p', {}, ['Open this anytime with ', use(Kbd, { ':keys': 'state.hint' })]),
      use(ToggleGroup, { ':items': 'state.platforms', ':value': 'state.value', '@valueChange': 'controller.platform($event.value)' }),
    ]),
    use(ShortcutList, { ':groups': 'state.groups', placeholder: 'Search shortcuts' }),
    el('p', { 'data-slot': 'block-note' }, [text('state.count')]),
  ]),
  demo: { imports: ['shortcuts'], props: { heading: "'Keyboard shortcuts'", subheading: "'Everything without the mouse.'", groups: 'shortcuts' }, events: { platformChange: '`Platform: ${e.platform}`' } },
})
