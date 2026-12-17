import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'GlobeMap',
  slug: 'globe-map',
  description: 'An orthographic Earth that turns slowly by itself: drag to spin it and fling to let it coast, places breathe on its face, arcs follow great circles with a light running along them, and choosing a place turns the globe to face it.',
  controller: { create: 'createGlobeMap', from: '@uispace/maps/globe-map', types: ['MapPoint', 'GlobeArc', 'GeoInput'] },
  props: [
    // TopoJSON (world-atlas works as is) or a GeoJSON FeatureCollection, drawn as the land.
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    { name: 'markers', type: 'MapPoint[]', sync: 'setMarkers', optional: true },
    // Great-circle arcs between markers, by id.
    { name: 'arcs', type: 'GlobeArc[]', sync: 'setArcs', optional: true },
    { name: 'object', type: 'string', sync: 'setObject', optional: true },
    // Stops the slow turn.
    { name: 'still', type: 'boolean', sync: 'setStill', optional: true },
    // Degrees a second (default 6).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
    // The place the globe faces, chosen from outside (no select event).
    { name: 'selected', type: 'string', sync: 'setSelected', optional: true },
    // Shows the list of places beside the globe (default true).
    { name: 'list', type: 'boolean', sync: 'setList', optional: true },
  ],
  events: [{ name: 'select', type: '{ id: string }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      focus: 'Turn the globe to face a place and select it: pass its id.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'globe-map', ref: 'root', ':data-dragging': "state.dragging ? '' : undefined" }, [
    el('div', { 'data-slot': 'globe-map-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'map', ':aria-label': 'state.summary' }, [
      el('canvas', { 'data-slot': 'globe-map-canvas', 'aria-hidden': 'true' }),
      when('state.tip', el('div', { 'data-slot': 'globe-map-tip', ':data-below': "state.tip?.below ? '' : undefined", '--x': "state.tip?.x ?? '0%'", '--y': "state.tip?.y ?? '0%'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        when('state.tip?.value', el('b', {}, [text("state.tip?.value ?? ''")])),
      ])),
    ]),
    when('state.list', el('ul', { 'data-slot': 'globe-map-places', 'aria-label': 'Places' }, [
      each('m', 'state.markers', 'm.id', el('li', {}, [
        el('button', { type: 'button', 'data-slot': 'globe-map-place', ':aria-pressed': "m.selected ? 'true' : 'false'", ':data-active': "m.active ? '' : undefined", '@click': 'controller.focus(m.id)' }, [
          el('i', { 'aria-hidden': 'true' }),
          el('span', {}, [text('m.label')]),
          when('m.value', el('b', {}, [text('m.value')])),
        ]),
      ])),
    ])),
  ]),
  demo: { scene: { class: 'scene-map scene-globe-map' }, imports: ['worldAtlas', 'offices', 'officeLinks', 'wholeNumber'], props: { geo: 'worldAtlas', markers: 'offices', arcs: 'officeLinks', format: 'wholeNumber' }, events: { select: '`Facing ${e.id}`' } },
})
