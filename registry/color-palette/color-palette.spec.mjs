import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ColorPalette',
  slug: 'color-palette',
  description: 'A colour palette whose swatches widen under the pointer to show their name and value, copied with a click.',
  controller: { create: 'createColorPalette', from: '@uispace/core/color-palette', types: ['Swatch'] },
  props: [
    { name: 'colors', type: 'Swatch[]', sync: 'setColors' },
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
  ],
  events: [{ name: 'copy', type: '{ value: string }', option: 'onCopy' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      copy: 'Copy a swatch’s value: pass the value as shown.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'color-palette', ref: 'root' }, [
    when('state.heading', el('p', { 'data-slot': 'color-palette-title' }, [text('state.heading')])),
    el('div', { 'data-slot': 'color-palette-swatches' }, [
      each('c', 'state.swatches', 'c.id', el('button', { type: 'button', 'data-slot': 'color-palette-swatch', '--swatch': 'c.value', '--i': 'c.i', ':aria-label': 'c.label', ':data-copied': "c.copied ? '' : undefined", '@click': 'controller.copy(c.value)' }, [
        el('span', { 'data-slot': 'color-palette-name' }, [el('b', {}, [text('c.name')]), el('small', {}, [text('c.note')])]),
      ])),
    ]),
  ]),
  demo: { imports: ['palette'], props: { colors: 'palette', heading: "'Tidepool'" }, events: { copy: '`Copied ${e.value}`' } },
})
