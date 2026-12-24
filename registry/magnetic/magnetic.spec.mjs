import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Magnetic',
  slug: 'magnetic',
  description: 'Whatever you put inside leans toward a nearby pointer and springs back when it leaves.',
  controller: { create: 'createMagnetic', from: '@uispace/core/magnetic', types: [] },
  // 0–1: how far it leans toward the pointer. Default 0.35.
  props: [{ name: 'strength', type: 'number', sync: 'setStrength', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('span', { 'data-slot': 'magnetic', ref: 'root' }, [
    el('span', { 'data-slot': 'magnetic-content' }, [slot('default', null)]),
  ]),
  demo: { scene: { class: 'scene-canvas scene-photo', before: '<p class="scene-hint">Move the pointer close: the button leans toward it</p>' }, content: '<button type="button" data-slot="button" data-variant="solid">Hover near me</button>' },
})
