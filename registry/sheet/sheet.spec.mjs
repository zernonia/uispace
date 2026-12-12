import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Sheet',
  slug: 'sheet',
  description: 'A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open.',
  controller: { create: 'createSheet', from: '@uiverse/core/sheet', types: [] },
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
      el('div', { 'data-slot': 'sheet-handle', 'aria-hidden': 'true' }),
      el('div', { 'data-slot': 'sheet-content', 'data-sheet-scroll': '' }, [slot('default', null)]),
    ]),
  ]),
})
