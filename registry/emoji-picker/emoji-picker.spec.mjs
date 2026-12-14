import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

// The picker's pieces, shared by the ready-made template and the parts (EmojiPickerRoot,
// EmojiPickerSearch, …) that let people arrange their own.
const ROOT = (children) => el('div', { 'data-slot': 'emoji-picker', ref: 'root', '--cols': 'state.columns', '--tab': 'state.tab', '--tabs': 'state.tabs.length', ':data-searching': "state.searching ? '' : undefined" }, children)
const SEARCH = el('input', { type: 'search', 'data-slot': 'emoji-picker-search', ':placeholder': 'state.placeholder', ':aria-label': 'state.placeholder', autocomplete: 'off' })
const TABS = el('nav', { 'data-slot': 'emoji-picker-tabs', 'aria-label': 'Categories' }, [
  each('t', 'state.tabs', 't.id', el('button', { type: 'button', 'data-slot': 'emoji-picker-tab', ':aria-label': 't.label', ':title': 't.label', ':aria-current': "t.on ? 'true' : undefined", '@click': 'controller.go(t.id)' }, [text('t.icon')])),
  el('span', { 'data-slot': 'emoji-picker-marker', 'aria-hidden': 'true' }),
])
const SECTIONS = each('s', 'state.sections', 's.id', el('section', { 'data-slot': 'emoji-picker-section', ':data-section': 's.id' }, [
  el('h4', {}, [text('s.label')]),
  el('div', { 'data-slot': 'emoji-picker-items' }, [
    each('x', 's.items', 'x.id', el('button', { type: 'button', 'data-slot': 'emoji-picker-emoji', ':aria-label': 'x.n', ':tabindex': 'x.on ? 0 : -1', ':data-active': "x.on ? '' : undefined", ':data-picked': "x.picked ? '' : undefined", '@pointerenter': 'controller.hover(x.id)', '@focus': 'controller.hover(x.id)', '@click': 'controller.pick(x.id)' }, [text('x.e')])),
  ]),
]))
const GRID = (extra) => el('div', { 'data-slot': 'emoji-picker-grid', role: 'group', 'aria-label': 'Emoji' }, [SECTIONS, ...extra])
const EMPTY = (content) => when('state.none', el('p', { 'data-slot': 'emoji-picker-empty' }, content))
const NO_MATCH = ['No emoji for “', text('state.q'), '”.']
const PREVIEW = el('footer', { 'data-slot': 'emoji-picker-preview', 'aria-live': 'polite' }, [
  el('span', { 'data-slot': 'emoji-picker-preview-emoji', 'aria-hidden': 'true' }, [text('state.preview')]),
  el('span', { 'data-slot': 'emoji-picker-preview-name' }, [text('state.previewName')]),
])

export default defineComponent({
  name: 'EmojiPicker',
  slug: 'emoji-picker',
  description: 'An emoji picker: search, category tabs that follow your scroll, arrow-key navigation, a live preview and your recent picks on top.',
  controller: { create: 'createEmojiPicker', from: '@uispace/core/emoji-picker', types: ['EmojiCategory', 'EmojiItem'] },
  props: [
    { name: 'categories', type: 'EmojiCategory[]', sync: 'setCategories', optional: true },
    { name: 'recent', type: 'string[]', sync: 'setRecent', optional: true },
    { name: 'columns', type: 'number', sync: 'setColumns', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
  ],
  events: [{ name: 'pick', type: '{ emoji: string; name: string }', option: 'onPick' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      search: 'Filter the emoji: pass the search text.',
      go: 'Scroll to a category: pass its id.',
      pick: 'Choose an emoji: pass its id.',
    },
  },
  mount: 'root',
  template: ROOT([SEARCH, TABS, GRID([EMPTY(NO_MATCH)]), PREVIEW]),
  // As a primitive: <EmojiPickerRoot> holds the controller; the parts go inside in any order,
  // or not at all. The grid's children (an Empty, say) sit in its scroll area.
  parts: {
    description: 'The emoji picker as parts: holds the controller, and the parts inside (search, tabs, grid, empty, preview) go in any order.',
    // How the docs show them composed.
    example: ['Search', 'Tabs', { part: 'Grid', children: [{ part: 'Empty', text: 'No emoji found.' }] }, 'Preview'],
    root: ROOT([slot('default')]),
    list: [
      { name: 'Search', description: 'The search field: typing filters every category; Down moves into the grid, Enter picks the first match.', template: SEARCH },
      { name: 'Tabs', description: 'The category tabs: one jumps to its category, and the marker follows your scroll.', template: TABS },
      { name: 'Grid', description: 'The scrolling emoji grid, in sections: arrow keys move, Enter or a click picks. Its children (an Empty) sit inside it.', template: GRID([slot('default')]), slots: [{ name: 'default' }] },
      { name: 'Empty', description: 'Shown when a search finds nothing; its children replace the default message.', template: EMPTY([slot('default', undefined, NO_MATCH)]), slots: [{ name: 'default' }] },
      { name: 'Preview', description: 'The emoji under the pointer or focus, and its name.', template: PREVIEW },
    ],
  },
  demo: { events: { pick: '`Picked ${e.emoji} ${e.name}`' } },
})
