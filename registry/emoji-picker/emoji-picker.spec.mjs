import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'EmojiPicker',
  slug: 'emoji-picker',
  description: 'An emoji picker: search, category tabs that follow your scroll, arrow-key navigation, a live preview and your recent picks on top.',
  controller: { create: 'createEmojiPicker', from: '@uiverse/core/emoji-picker', types: ['EmojiCategory', 'EmojiItem'] },
  props: [
    { name: 'categories', type: 'EmojiCategory[]', sync: 'setCategories', optional: true },
    { name: 'recent', type: 'string[]', sync: 'setRecent', optional: true },
    { name: 'columns', type: 'number', sync: 'setColumns', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
  ],
  events: [{ name: 'pick', type: '{ emoji: string; name: string }', option: 'onPick' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'emoji-picker', ref: 'root', '--cols': 'state.columns', '--tab': 'state.tab', '--tabs': 'state.tabs.length', ':data-searching': "state.searching ? '' : undefined" }, [
    el('input', { type: 'search', 'data-slot': 'emoji-picker-search', ':placeholder': 'state.placeholder', ':aria-label': 'state.placeholder', autocomplete: 'off' }),
    el('nav', { 'data-slot': 'emoji-picker-tabs', 'aria-label': 'Categories' }, [
      each('t', 'state.tabs', 't.id', el('button', { type: 'button', 'data-slot': 'emoji-picker-tab', ':aria-label': 't.label', ':title': 't.label', ':aria-current': "t.on ? 'true' : undefined", '@click': 'controller.go(t.id)' }, [text('t.icon')])),
      el('span', { 'data-slot': 'emoji-picker-marker', 'aria-hidden': 'true' }),
    ]),
    el('div', { 'data-slot': 'emoji-picker-grid', role: 'group', 'aria-label': 'Emoji' }, [
      each('s', 'state.sections', 's.id', el('section', { 'data-slot': 'emoji-picker-section', ':data-section': 's.id' }, [
        el('h4', {}, [text('s.label')]),
        el('div', { 'data-slot': 'emoji-picker-items' }, [
          each('x', 's.items', 'x.id', el('button', { type: 'button', 'data-slot': 'emoji-picker-emoji', ':aria-label': 'x.n', ':tabindex': 'x.on ? 0 : -1', ':data-active': "x.on ? '' : undefined", ':data-picked': "x.picked ? '' : undefined", '@pointerenter': 'controller.hover(x.id)', '@focus': 'controller.hover(x.id)', '@click': 'controller.pick(x.id)' }, [text('x.e')])),
        ]),
      ])),
      when('state.none', el('p', { 'data-slot': 'emoji-picker-empty' }, ['No emoji for “', text('state.q'), '”.'])),
    ]),
    el('footer', { 'data-slot': 'emoji-picker-preview', 'aria-live': 'polite' }, [
      el('span', { 'data-slot': 'emoji-picker-preview-emoji', 'aria-hidden': 'true' }, [text('state.preview')]),
      el('span', { 'data-slot': 'emoji-picker-preview-name' }, [text('state.previewName')]),
    ]),
  ]),
  demo: { events: { pick: '`Picked ${e.emoji} ${e.name}`' } },
})
