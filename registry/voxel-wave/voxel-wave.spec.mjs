import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'VoxelWave',
  slug: 'voxel-wave',
  description: 'A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.',
  controller: { create: 'createVoxelWave', from: '@uiverse/scenes/voxel-wave', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'voxel-wave', ref: 'root' }, [
    el('canvas', { 'data-slot': 'voxel-wave-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'voxel-wave-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Make waves</strong>' },
})
