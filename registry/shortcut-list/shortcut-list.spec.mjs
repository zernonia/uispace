import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ShortcutList',
  slug: 'shortcut-list',
  description: 'A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.',
  controller: { create: 'createShortcutList', from: '@uispace/core/shortcut-list', types: ['ShortcutGroup'] },
  props: [
    { name: 'groups', type: 'ShortcutGroup[]', sync: 'setGroups' },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      search: 'Filter the shortcuts: pass the search text.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'shortcut-list', ref: 'root' }, [
    el('input', { type: 'search', 'data-slot': 'shortcut-list-search', ':placeholder': 'state.placeholder', ':aria-label': 'state.placeholder' }),
    each('g', 'state.groups', 'g.id', el('section', { 'data-slot': 'shortcut-list-group' }, [
      el('h3', {}, [text('g.label')]),
      el('ul', {}, [
        each('it', 'g.items', 'it.id', el('li', { 'data-slot': 'shortcut-list-item', '--i': 'it.i' }, [
          el('span', {}, [text('it.before'), el('mark', {}, [text('it.hit')]), text('it.after')]),
          el('span', { 'data-slot': 'shortcut-list-keys' }, [each('k', 'it.keys', 'k.id', el('kbd', { 'data-slot': 'kbd' }, [text('k.k')]))]),
        ])),
      ]),
    ])),
    when('state.none', el('p', { 'data-slot': 'shortcut-list-empty' }, ['No shortcut matches “', text('state.q'), '”.'])),
  ]),
  demo: { imports: ['shortcuts'], props: { groups: 'shortcuts' } },
})
