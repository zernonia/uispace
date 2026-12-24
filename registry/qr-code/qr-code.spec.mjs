import { defineComponent, el } from '../spec.mjs'

export default defineComponent({
  name: 'QrCode',
  slug: 'qr-code',
  description: 'Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.',
  controller: { create: 'createQrCode', from: '@uispace/core/qr-code', types: ['QrLevel'] },
  props: [
    { name: 'value', type: 'string', sync: 'setValue' },
    { name: 'level', type: 'QrLevel', sync: 'setLevel', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  // The wrapper is the image; the canvas inside draws it.
  template: el('div', { 'data-slot': 'qr-code', ref: 'root', role: 'img', ':aria-label': 'state.label' }, [
    el('canvas', { 'data-slot': 'qr-code-canvas', 'aria-hidden': 'true' }),
  ]),
  demo: {
    scene: { class: 'scene-ring', before: '<span class="scene-who"><b>☕ Café Lua</b><small>Scan to see the menu</small></span>' },
    state: { value: "'https://uispace.dev'" },
    props: { value: 'value' },
    controls: [{ label: 'Change link', set: ['value', "value.endsWith('/components/') ? 'https://uispace.dev' : 'https://uispace.dev/components/'"] }],
  },
})
