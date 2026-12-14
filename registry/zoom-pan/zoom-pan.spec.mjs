import { defineComponent, el, text, slot, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

const btn = (label, icon, click, extra = {}) => el('button', { type: 'button', 'data-slot': 'zoom-pan-button', 'aria-label': label, title: label, '@click': click, ...extra }, [icon])

export default defineComponent({
  name: 'ZoomPan',
  slug: 'zoom-pan',
  description: 'Pan and zoom anything, after react-zoom-pan-pinch: wheel, pinch and double-click to zoom, drag and fling to pan with a rubber-band edge, and a small zoom bar.',
  controller: { create: 'createZoomPan', from: '@uispace/core/zoom-pan', types: [] },
  props: [
    { name: 'minScale', type: 'number', sync: 'setMinScale', optional: true },
    { name: 'maxScale', type: 'number', sync: 'setMaxScale', optional: true },
    { name: 'initialScale', type: 'number', sync: 'setInitialScale', optional: true },
    { name: 'step', type: 'number', sync: 'setStep', optional: true },
    { name: 'controls', type: 'boolean', sync: 'setControls', optional: true },
    { name: 'free', type: 'boolean', sync: 'setFree', optional: true },
  ],
  events: [{ name: 'transform', type: '{ x: number; y: number; scale: number }', option: 'onTransform' }],
  slots: [{ name: 'default' }],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      zoomIn: 'Zoom in.',
      zoomOut: 'Zoom out.',
      reset: 'Go back to the starting scale, centred.',
      zoomTo: 'Zoom to a scale, like 2 for twice the size.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'zoom-pan', ref: 'root', tabindex: '0', role: 'group', 'aria-roledescription': 'zoomable view', 'aria-label': 'Drag to pan, wheel or pinch to zoom', ':data-dragging': "state.dragging ? '' : undefined" }, [
    el('div', { 'data-slot': 'zoom-pan-content', '--x': 'state.x', '--y': 'state.y', '--scale': 'state.scale' }, [slot('default', null)]),
    when('state.controls', el('div', { 'data-slot': 'zoom-pan-controls', role: 'toolbar', 'aria-label': 'Zoom' }, [
      btn('Zoom out', icons.minus(), 'controller.zoomOut()', { ':disabled': '!state.canZoomOut' }),
      el('output', { 'data-slot': 'zoom-pan-percent', 'aria-live': 'polite' }, [text('state.percent')]),
      btn('Zoom in', icons.plus(), 'controller.zoomIn()', { ':disabled': '!state.canZoomIn' }),
      btn('Reset', icons.reset(), 'controller.reset()', { ':disabled': '!state.zoomed' }),
    ])),
  ]),
  demo: { scene: { class: 'scene-board' }, props: { controls: 'true', maxScale: '6' }, content: '<img class="zoom-pan-demo" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=2000&q=75" alt="Yasaka pagoda above the rooftops of Kyoto" width="2000" height="1333" decoding="async" draggable="false" />' },
})
