import { defineComponent, el, text, each, when } from '../spec.mjs'

const icon = (...d) => el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, d.map((x) => el('path', { d: x })))
const I = {
  strike: () => icon('M3 8h10', 'M11 5.200C10.700 3.800 9.500 3 8 3 6.300 3 5 3.900 5 5.300c0 .9.500 1.500 1.300 1.900', 'M5 10.800C5.300 12.200 6.500 13 8 13c1.700 0 3-.9 3-2.300 0-.4-.1-.8-.3-1.100'),
  code: () => icon('M5.500 4.500 2 8l3.500 3.500', 'M10.500 4.500 14 8l-3.500 3.500'),
  link: () => icon('M7 9a2.800 2.800 0 0 0 4.200.3l1.700-1.700a2.800 2.800 0 0 0-4-4L8 4.600', 'M9 7a2.800 2.800 0 0 0-4.200-.3L3.100 8.400a2.800 2.800 0 0 0 4 4L8 11.400'),
  bullet: () => icon('M6.500 4H14', 'M6.500 8H14', 'M6.500 12H14', 'M2.500 4h.01', 'M2.500 8h.01', 'M2.500 12h.01'),
  number: () => icon('M7 4h7', 'M7 8h7', 'M7 12h7', 'M2.200 3 3.500 2.500V6', 'M2.200 10.300c.3-.6 2-.7 2 .4 0 .8-2 1.300-2 2.600h2.200'),
  quote: () => icon('M3 9.500h3v-3H3v3c0 1.500.5 2.500 2 3', 'M9.500 9.500h3v-3h-3v3c0 1.500.5 2.500 2 3'),
  undo: () => icon('M6 9.500 2.500 6 6 2.500', 'M2.500 6h7a3.750 3.750 0 0 1 0 7.500H7'),
  redo: () => icon('m10 9.500 3.500-3.500L10 2.500', 'M13.500 6h-7a3.750 3.750 0 0 0 0 7.500H9'),
  check: () => icon('m3 8.500 3.200 3.200L13 5'),
}
const tool = (label, on, press, kids, extra = {}) => el('button', { type: 'button', 'data-slot': 'rich-text-tool', 'aria-label': label, ...(on ? { ':aria-pressed': `${on} ? 'true' : 'false'` } : {}), '@click': press, ...extra }, kids)
const marks = () => [
  tool('Bold', 'state.bold', "controller.mark('bold')", [el('b', { 'aria-hidden': 'true' }, ['B'])]),
  tool('Italic', 'state.italic', "controller.mark('italic')", [el('i', { 'aria-hidden': 'true' }, ['I'])]),
  tool('Underline', 'state.underline', "controller.mark('underline')", [el('u', { 'aria-hidden': 'true' }, ['U'])]),
  tool('Strikethrough', 'state.strike', "controller.mark('strike')", [I.strike()]),
  tool('Code', 'state.code', "controller.mark('code')", [I.code()]),
  tool('Link', 'state.linked', 'controller.askLink()', [I.link()]),
]

export default defineComponent({
  name: 'RichText',
  slug: 'rich-text',
  description: 'A writing box on Tiptap: headings, lists, quotes and links, a bar over what you select, and a menu of blocks when you press /.',
  controller: { create: 'createRichText', from: '@uispace/core/rich-text', types: [] },
  props: [
    // HTML in, HTML out.
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'toolbar', type: 'boolean', sync: 'setToolbar', optional: true },
    { name: 'readonly', type: 'boolean', sync: 'setReadonly', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string; text: string; words: number }', option: 'onValueChange' }],
  slots: [],
  agent: {
    actions: {
      insert: 'Put text or HTML in at the cursor.',
      block: 'Turn the block at the cursor into text, h1, h2, h3, bullet, number, quote or code; "line" adds a divider.',
      mark: 'Turn bold, italic, underline, strike or code on or off for the selection.',
      link: 'Link the selection to an address; an empty one removes the link.',
      undo: 'Undo the last change.',
      redo: 'Do it again.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'rich-text', ref: 'root', ':data-ready': "state.ready ? '' : undefined" }, [
    when('state.tools', el('div', { 'data-slot': 'rich-text-bar', role: 'toolbar', 'aria-label': 'Formatting' }, [
      el('span', { 'data-slot': 'rich-text-kinds' }, [
        el('select', { 'data-slot': 'rich-text-kind', 'aria-label': 'Kind of block' }, [each('k', 'state.kinds', 'k.id', el('option', { ':value': 'k.id', ':selected': 'k.id === state.kind' }, [text('k.label')]))]),
        icon('m4.500 6.500 3.500 3.500 3.500-3.500'),
      ]),
      el('span', { 'data-slot': 'rich-text-group' }, marks()),
      el('span', { 'data-slot': 'rich-text-group' }, [
        tool('List', "state.kind === 'bullet'", "controller.block('bullet')", [I.bullet()]),
        tool('Numbered list', "state.kind === 'number'", "controller.block('number')", [I.number()]),
        tool('Quote', "state.kind === 'quote'", "controller.block('quote')", [I.quote()]),
      ]),
      el('span', { 'data-slot': 'rich-text-group', 'data-end': '' }, [
        tool('Undo', '', 'controller.undo()', [I.undo()], { ':disabled': '!state.canUndo' }),
        tool('Redo', '', 'controller.redo()', [I.redo()], { ':disabled': '!state.canRedo' }),
      ]),
    ])),
    el('div', { 'data-slot': 'rich-text-page' }, []),
    when('state.empty', el('p', { 'data-slot': 'rich-text-placeholder', 'aria-hidden': 'true', ':data-bar': "state.tools ? '' : undefined" }, [text('state.placeholder')])),
    el('div', { 'data-slot': 'rich-text-foot' }, [el('span', {}, [text('state.count')])]),
    el('div', { 'data-slot': 'rich-text-bubble', popover: 'manual', role: 'group', 'aria-label': 'Format the selection' }, [
      when('state.linking', el('span', { 'data-slot': 'rich-text-linker' }, [el('input', { 'data-slot': 'rich-text-address', type: 'text', inputmode: 'url', 'aria-label': 'Address of the link', placeholder: 'Paste an address, press Enter', autocomplete: 'off' })]), el('span', { 'data-slot': 'rich-text-group' }, marks())),
    ]),
    el('div', { 'data-slot': 'rich-text-menu', popover: 'manual', role: 'listbox', 'aria-label': 'Blocks' }, [
      each('b', 'state.blocks', 'b.id', el('div', { ':id': 'b.dom', role: 'option', 'data-slot': 'rich-text-block', ':aria-selected': "b.active ? 'true' : 'false'", ':data-active': "b.active ? '' : undefined", ':data-kind': 'b.id', '@click': 'controller.block(b.id)' }, [
        el('span', { 'data-slot': 'rich-text-mark', 'aria-hidden': 'true' }, []),
        el('span', {}, [el('b', {}, [text('b.label')]), el('small', {}, [text('b.hint')])]),
        el('kbd', { 'aria-hidden': 'true' }, [text('b.keys')]),
      ])),
    ]),
  ]),
  demo: {
    imports: ['boatNote'],
    state: { note: 'boatNote' },
    props: { value: 'note', label: "'Note to passengers'" },
    sets: { valueChange: ['note', 'e.value'] },
    events: { valueChange: '`${e.words} words`' },
    controls: [{ label: 'Empty page', set: ['note', "''"] }, { label: 'The note', set: ['note', 'boatNote'] }],
  },
})
