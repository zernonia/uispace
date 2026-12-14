import { defineComponent, el, text, each, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

const btn = (label, icon, click, extra = {}) => el('button', { type: 'button', 'data-slot': 'transform-box-button', 'aria-label': label, title: label, '@click': click, ...extra }, [icon])

export default defineComponent({
  name: 'TransformBox',
  slug: 'transform-box',
  description: 'Select, move, resize and rotate items on a board, after react-moveable: eight resize handles and a rotate handle, snapping guides to the other items and the board, and a live size and angle badge.',
  controller: { create: 'createTransformBox', from: '@uispace/core/transform-box', types: ['BoardItem'] },
  props: [
    // Items: id, x, y, w, h (px), and optional rotate (degrees), kind ('rect', 'ellipse', 'text', 'image'), label, color, src.
    { name: 'items', type: 'BoardItem[]', sync: 'setItems' },
    { name: 'disableSnap', type: 'boolean', sync: 'setDisableSnap', optional: true },
  ],
  events: [
    { name: 'change', type: '{ items: BoardItem[] }', option: 'onChange' },
    { name: 'select', type: '{ id: string | null }', option: 'onSelect' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Select an item: pass its id, or null for none.',
      remove: 'Delete the selected item.',
      duplicate: 'Copy the selected item and select the copy.',
      bringToFront: 'Bring the selected item in front of the others.',
    },
    // A person approves these first.
    confirm: { remove: 'Delete the selected item.' },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'transform-box', ref: 'root', ':data-mode': 'state.mode || undefined' }, [
    el('div', { 'data-slot': 'transform-box-board', tabindex: '-1', role: 'group', 'aria-roledescription': 'design board', ':aria-label': 'state.summary' }, [
      each('i', 'state.items', 'i.id', el('div', { 'data-slot': 'transform-box-item', ':data-id': 'i.id', ':data-kind': 'i.kind', tabindex: '0', role: 'button', ':aria-pressed': "i.selected ? 'true' : 'false'", ':aria-label': 'i.aria', '--x': 'i.x', '--y': 'i.y', '--w': 'i.w', '--h': 'i.h', '--rotate': 'i.rotate', '--c': 'i.color', '--z': 'i.z' }, [
        when("i.kind === 'image'", el('img', { ':src': 'i.src', alt: '', decoding: 'async', draggable: 'false' })),
        when("i.kind !== 'image' && i.label", el('span', { 'data-slot': 'transform-box-label' }, [text('i.label')])),
      ])),
      each('g', 'state.guides', 'g.id', el('i', { 'data-slot': 'transform-box-guide', ':data-axis': 'g.axis', '--at': 'g.pos', '--from': 'g.start', '--size': 'g.size', 'aria-hidden': 'true' })),
      when('state.selection', el('div', { 'data-slot': 'transform-box-frame', 'aria-hidden': 'true', '--x': "state.selection?.x ?? '0px'", '--y': "state.selection?.y ?? '0px'", '--w': "state.selection?.w ?? '0px'", '--h': "state.selection?.h ?? '0px'", '--rotate': "state.selection?.rotate ?? '0deg'", '--counter': "state.selection?.counter ?? '0deg'" }, [
        el('span', { 'data-slot': 'transform-box-rotate' }),
        each('h', 'state.handles', 'h.id', el('span', { 'data-slot': 'transform-box-handle', ':data-handle': 'h.id', '--cursor': 'h.cursor' })),
        when('state.badge', el('span', { 'data-slot': 'transform-box-badge' }, [text('state.badge')])),
      ])),
    ]),
    when('state.hasSelection', el('div', { 'data-slot': 'transform-box-toolbar', role: 'toolbar', 'aria-label': 'Selected item' }, [
      btn('Duplicate (D)', icons.copy(), 'controller.duplicate()'),
      btn('Bring to front', icons.front(), 'controller.bringToFront()'),
      btn('Delete', icons.trash(), 'controller.remove()'),
    ])),
  ]),
  demo: { scene: { class: 'scene-board' }, imports: ['boardItems'], props: { items: 'boardItems' } },
})
