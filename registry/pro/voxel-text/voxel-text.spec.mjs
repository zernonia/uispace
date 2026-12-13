import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'VoxelText',
  slug: 'voxel-text',
  description: 'Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.',
  controller: { create: 'createVoxelText', from: '@uispace/pro/voxel-text', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
    // The words to show.
    { name: 'text', type: 'string', sync: 'setText', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'voxel-text', ref: 'root' }, [
    el('canvas', { 'data-slot': 'voxel-text-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'voxel-text-content' }, [slot('default', null)]),
  ]),
  demo: { props: { text: "'uispace'" } },
})
