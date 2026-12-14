import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import BlossomPicker from '../blossom-picker/blossom-picker.spec.mjs'
import ColorPalette from '../color-palette/color-palette.spec.mjs'

export default defineComponent({
  name: 'ColorStudio',
  slug: 'color-studio',
  block: 'Tools',
  description: 'A colour studio: pick and shade a colour on the blossom, add it to the palette, copy any swatch.',
  controller: { create: 'createColorStudio', from: '@uispace/core/blocks/color-studio', types: ['Swatch'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'colors', type: 'Swatch[]', sync: 'setColors', optional: true },
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
  ],
  events: [
    { name: 'add', type: '{ value: string }', option: 'onAdd' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Set the colour: pass a hex like #3b82f6.',
      add: 'Add the current colour to the palette.',
    },
  },
  mount: 'root',
  template: section('color-studio', [
    head(),
    el('div', { 'data-slot': 'color-studio-grid' }, [
      panel('pick', 'Pick a colour', [
        use(BlossomPicker, { '@change': 'controller.pick($event.hex)' }),
        el('button', { type: 'button', 'data-slot': 'button', '--swatch': 'state.hex', ':disabled': '!state.canAdd', '@click': 'controller.add()' }, [el('i', { 'aria-hidden': 'true' }), text('state.addLabel')]),
      ]),
      use(ColorPalette, { ':colors': 'state.swatches', ':heading': 'state.paletteHeading' }),
    ]),
  ]),
  demo: { imports: ['studioColors'], props: { heading: "'Colour studio'", subheading: "'Bloom, shade, keep.'", colors: 'studioColors' }, events: { add: '`Added ${e.value}`' } },
})
