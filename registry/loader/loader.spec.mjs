import { defineComponent, el, text, each } from '../spec.mjs'

// Ported from Amicro (MIT © 2026 Syed Subhan Uddin, github.com/Subhan-code/Amicro--Micro-transitions-).
export default defineComponent({
  name: 'Loader',
  slug: 'loader',
  description: 'A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.',
  controller: { create: 'createLoader', from: '@uiverse/core/loader', types: ['LoaderVariant'] },
  props: [
    { name: 'variant', type: 'LoaderVariant', sync: 'setVariant', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'text', type: 'string', sync: 'setText', optional: true },
    { name: 'size', type: "'sm' | 'md' | 'lg'", sync: 'setSize', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { role: 'status', 'data-slot': 'loader', ref: 'root', ':data-size': 'state.size' }, [
    el('span', { 'data-slot': 'loader-art', 'aria-hidden': 'true', ':data-loader': 'state.variant', '--n': 'state.count' }, [
      each('p', 'state.parts', 'p.i', el('i', { '--i': 'p.i' }, [text('p.t')])),
    ]),
    el('span', { 'data-slot': 'loader-label' }, [text('state.label')]),
  ]),
  demo: {
    scene: { class: 'scene-loaders scene-cycle', before: '<span class="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>' },
    state: { variant: "'bounce-dots'" },
    props: { variant: 'variant' },
    controls: [{ label: 'Next style', set: ['variant', "LOADER_CYCLE[(LOADER_CYCLE.indexOf(variant) + 1) % LOADER_CYCLE.length]"] }],
    imports: ['LOADER_CYCLE'],
  },
})
