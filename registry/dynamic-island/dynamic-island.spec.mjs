import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'DynamicIsland',
  slug: 'dynamic-island',
  description: 'A pill at the top of the screen that grows to hold what is happening, a call, a timer or a song, and springs back when it is over.',
  controller: { create: 'createDynamicIsland', from: '@uispace/core/dynamic-island', types: ['IslandActivity'] },
  props: [
    { name: 'activity', type: 'IslandActivity | null', sync: 'setActivity', optional: true },
    { name: 'expanded', type: 'boolean', sync: 'setExpanded', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [
    { name: 'expandedChange', type: '{ expanded: boolean }', option: 'onExpandedChange' },
    { name: 'action', type: '{ id: string; activity: string }', option: 'onAction' },
  ],
  slots: [],
  agent: { actions: { toggle: 'Open it, or fold it back to a pill.', act: 'Press one of its buttons: pass the button id.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'dynamic-island', ref: 'root', role: 'region', ':aria-label': 'state.label' }, [
    el('div', { 'data-slot': 'dynamic-island-shell', ':data-open': "state.open ? '' : undefined", ':data-kind': 'state.kind' }, [
      each('f', 'state.faces', 'f.id', el('div', { 'data-slot': 'dynamic-island-face', ':data-face': "state.open ? 'full' : state.has ? 'small' : 'rest'" }, [
        when('state.has', el('button', { type: 'button', 'data-slot': 'dynamic-island-toggle', ':aria-expanded': "state.open ? 'true' : 'false'", '@click': 'controller.toggle()' }, [
          when('state.image', el('img', { ':src': 'state.image', alt: '', decoding: 'async' }), el('i', { 'data-slot': 'dynamic-island-icon', 'aria-hidden': 'true' })),
          el('span', { 'data-slot': 'dynamic-island-words' }, [el('b', {}, [text('state.title')]), when('state.text', el('small', {}, [text('state.text')]))]),
          when('state.value', el('span', { 'data-slot': 'dynamic-island-value' }, [text('state.value')])),
          when("state.kind === 'music'", el('span', { 'data-slot': 'dynamic-island-beat', 'aria-hidden': 'true' }, [el('i', {}), el('i', {}), el('i', {}), el('i', {})])),
        ])),
        when('state.open', el('div', { 'data-slot': 'dynamic-island-more' }, [
          when('state.hasBar', el('span', { 'data-slot': 'dynamic-island-bar', 'aria-hidden': 'true', '--part': 'state.part' }, [el('i', {})])),
          el('div', { 'data-slot': 'dynamic-island-actions' }, [
            each('a', 'state.actions', 'a.id', el('button', { type: 'button', ':data-tone': 'a.tone', '@click': 'controller.act(a.id)' }, [text('a.label')])),
          ]),
        ])),
      ])),
    ]),
  ]),
  demo: {
    scene: { class: 'scene-island' },
    imports: ['islandCall', 'islandTimer', 'islandSong'],
    state: { now: 'islandSong' },
    props: { activity: 'now' },
    events: { action: '`${e.activity}: ${e.id}`', expandedChange: '`${e.expanded ? "Opened" : "Folded"}`' },
    sets: { action: ['now', 'null'] },
    controls: [
      { label: 'Call', set: ['now', 'islandCall'] },
      { label: 'Timer', set: ['now', 'islandTimer'] },
      { label: 'Song', set: ['now', 'islandSong'] },
      { label: 'Clear', set: ['now', 'null'] },
    ],
  },
})
