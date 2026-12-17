import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Sheet',
  slug: 'sheet',
  description: 'A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open. Its handle is a button for the keyboard, Escape closes it and focus moves in and back.',
  controller: { create: 'createSheet', from: '@uispace/core/sheet', types: [] },
  props: [
    // Heights as fractions of the container, lowest first; a 0 snap hides the sheet.
    { name: 'snaps', type: 'number[]', sync: 'setSnaps', optional: true },
    // The snap point to rest at; change it to move the sheet.
    { name: 'snap', type: 'number', sync: 'setSnap', optional: true },
  ],
  events: [{ name: 'snapChange', type: '{ snap: number }', option: 'onSnapChange' }],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'sheet', ref: 'root', ':data-snap': 'state.snap' }, [
    el('div', { 'data-slot': 'sheet-backdrop' }),
    el('div', { 'data-slot': 'sheet-panel', role: 'dialog', 'aria-modal': 'false', 'aria-label': 'Sheet' }, [
      // The handle is a button: press it for the next snap, or use the arrow keys, Home and End.
      el('button', { type: 'button', 'data-slot': 'sheet-handle', 'aria-label': 'Resize sheet', 'aria-keyshortcuts': 'ArrowUp ArrowDown Home End' }),
      el('div', { 'data-slot': 'sheet-content', 'data-sheet-scroll': '' }, [slot('default', null)]),
    ]),
  ]),
})
