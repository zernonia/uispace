import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'MentionInput',
  slug: 'mention-input',
  description: 'A message box that knows @people and /commands: a list opens at the caret, and what you pick becomes a chip inside the text.',
  controller: { create: 'createMentionInput', from: '@uispace/core/mention-input', types: ['MentionTrigger', 'Mention'] },
  props: [
    { name: 'triggers', type: 'MentionTrigger[]', sync: 'setTriggers' },
    // Plain text, each mention as @[Name](id).
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [
    { name: 'valueChange', type: '{ value: string; mentions: Mention[] }', option: 'onValueChange' },
  ],
  slots: [],
  agent: { actions: [] },
  mount: 'root',
  template: el('div', { 'data-slot': 'mention-input', ref: 'root' }, [
    when('state.empty', el('span', { 'data-slot': 'mention-input-hint', 'aria-hidden': 'true' }, [text('state.placeholder')])),
    el('div', { 'data-slot': 'mention-input-field', role: 'textbox', tabindex: '0', 'aria-multiline': 'true', 'aria-autocomplete': 'list', 'aria-haspopup': 'listbox', ':aria-label': 'state.label', ':aria-placeholder': 'state.placeholder', ':aria-controls': "state.open ? 'mention-input-options' : undefined", ':aria-activedescendant': 'state.activeId' }),
    when('state.open', el('div', { 'data-slot': 'mention-input-list', popover: 'manual', id: 'mention-input-options', role: 'listbox', ':aria-label': 'state.listLabel', ':data-up': "state.up ? '' : undefined", '--x': 'state.x', '--y': 'state.y' }, [
      each('m', 'state.items', 'm.id', el('div', { 'data-slot': 'mention-input-option', ':id': 'm.dom', role: 'option', ':aria-selected': "m.active ? 'true' : 'false'", ':data-active': "m.active ? '' : undefined", '@pointermove': 'controller.hover(m.i)', '@click': 'controller.pick(m.id)' }, [
        when('m.image', el('img', { ':src': 'm.image', alt: '', width: '28', height: '28', decoding: 'async' })),
        when('m.icon', el('i', { 'aria-hidden': 'true' }, [text('m.icon')])),
        el('span', {}, [el('b', {}, [text('m.label')]), when('m.hint', el('small', {}, [text('m.hint')]))]),
      ])),
    ])),
  ]),
  demo: {
    imports: ['mentionTriggers', 'mentionDraft'],
    props: { triggers: 'mentionTriggers', value: 'mentionDraft', placeholder: "'Write an update… @ for people, / for actions'", label: "'Update'" },
    events: { valueChange: '`${e.mentions.length} mentioned: ${e.mentions.map((m) => m.label).join(", ")}`' },
  },
})
