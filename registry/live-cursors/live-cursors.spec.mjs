import { defineComponent, el, text, each, slot } from '../spec.mjs'

export default defineComponent({
  name: 'LiveCursors',
  slug: 'live-cursors',
  description: 'Live cursors: teammates’ pointers drift over a shared canvas with their names, gliding on springs to wherever they look next; yours gets a label when you move in.',
  controller: { create: 'createLiveCursors', from: '@uispace/core/live-cursors', types: ['Peer'] },
  props: [
    { name: 'peers', type: 'Peer[]', sync: 'setPeers' },
    { name: 'you', type: 'string', sync: 'setYou', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'live-cursors', ref: 'root' }, [
    el('div', { 'data-slot': 'live-cursors-area', ':data-me': "state.me ? '' : undefined" }, [
      slot('default', null),
      each('p', 'state.peers', 'p.id', el('span', { 'data-slot': 'live-cursors-peer', '--hue': 'p.hue', 'aria-hidden': 'true' }, [el('i'), el('b', {}, [text('p.name')])])),
      el('span', { 'data-slot': 'live-cursors-you', 'aria-hidden': 'true' }, [el('b', {}, [text('state.you')])]),
    ]),
  ]),
  demo: { imports: ['peers'], props: { peers: 'peers' }, content: '<div class="scene-plan"><b>Launch plan</b><span>Q3 · 4 people editing</span><i class="scene-plan-photo"></i><i></i><i></i></div>' },
})
