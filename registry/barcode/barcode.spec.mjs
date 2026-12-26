import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Barcode',
  slug: 'barcode',
  description: 'Barcodes that scan: Code 128, EAN-13, UPC-A and Code 39 as crisp SVG, with the check digit worked out for you. The bars grow in when the value changes.',
  controller: { create: 'createBarcode', from: '@uispace/core/barcode', types: ['BarcodeFormat'] },
  props: [
    { name: 'value', type: 'string', sync: 'setValue' },
    { name: 'format', type: 'BarcodeFormat', sync: 'setFormat', optional: true },
    { name: 'showText', type: 'boolean', sync: 'setShowText', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'barcode', ref: 'root', ':data-invalid': "state.ok ? undefined : ''" }, [
    when('state.ok', el('svg', { 'data-slot': 'barcode-bars', ':viewBox': 'state.box', preserveAspectRatio: 'none', role: 'img', ':aria-label': 'state.label', '--w': 'state.width' }, [
      each('b', 'state.bars', 'b.id', el('rect', { ':x': 'b.x', y: '0', ':width': 'b.w', height: '60', '--d': 'b.d' })),
    ]), el('p', { 'data-slot': 'barcode-error', role: 'alert' }, [text('state.label')])),
    when('state.text', el('figcaption', { 'data-slot': 'barcode-text', 'aria-hidden': 'true' }, [text('state.text')])),
  ]),
  demo: {
    scene: { class: 'scene-parcel', before: '<div class="scene-parcel-head"><b>Northwind Freight</b><span>2-day</span></div><div class="scene-parcel-to"><small>Ship to</small><b>Ines Carvalho</b><span>Rua da Rosa 114, 1200-389 Lisbon</span></div>' },
    state: { code: "'NW-8841-2207-LIS'" },
    props: { value: 'code' },
    controls: [{ label: 'Next parcel', set: ['code', "code === 'NW-8841-2207-LIS' ? 'NW-8841-2208-OPO' : 'NW-8841-2207-LIS'"] }],
  },
})
