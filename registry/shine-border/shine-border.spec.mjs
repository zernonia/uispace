import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'ShineBorder',
  slug: 'shine-border',
  description: 'A light that runs around the border of whatever is inside.',
  controller: { create: 'createShineBorder', from: '@uispace/core/shine-border', types: [] },
  props: [],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'shine-border', ref: 'root' }, [
    el('div', { 'data-slot': 'shine-border-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<div class="shine-demo"><strong>Team, yearly</strong><span>$240 a year. Every framework.</span></div>' },
})
