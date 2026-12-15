import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ChoroplethMap',
  slug: 'choropleth-map',
  description: 'Regions filled by value in stepped shades of one colour, with a legend of the steps: the region under the pointer shows its value, a click zooms in on it, and the arrows walk the map west to east.',
  controller: { create: 'createChoroplethMap', from: '@uispace/core/choropleth-map', types: ['MapValue', 'GeoInput', 'MapProjection'] },
  props: [
    // TopoJSON (world-atlas works as is) or a GeoJSON FeatureCollection.
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    // Values by feature id or name.
    { name: 'data', type: 'MapValue[]', sync: 'setData', optional: true },
    // Which object of a topology to draw (default: countries, else the first).
    { name: 'object', type: 'string', sync: 'setObject', optional: true },
    { name: 'projection', type: 'MapProjection', sync: 'setProjection', optional: true },
    { name: 'steps', type: 'number', sync: 'setSteps', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
    // Any CSS colour; the steps are shades of it.
    { name: 'tint', type: 'string', sync: 'setTint', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      zoom: 'Zoom in on a region by its index; -1 zooms back out.',
      reset: 'Zoom back out to the whole map.',
      highlight: 'Show one region’s value by its index; -1 clears it.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'choropleth-map', ref: 'root', ':data-shown': "state.shown ? '' : undefined", ':data-zoomed': "state.zoomed ? '' : undefined" }, [
    el('div', { 'data-slot': 'choropleth-map-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'map', ':aria-label': 'state.summary', '--ratio': 'state.ratio' }, [
      el('svg', { 'data-slot': 'choropleth-map-svg', ':viewBox': 'state.box', 'aria-hidden': 'true' }, [
        el('g', { 'data-slot': 'choropleth-map-view', '--x': 'state.view.x', '--y': 'state.view.y', '--k': 'state.view.k' }, [
          each('a', 'state.areas', 'a.id', el('path', { 'data-slot': 'choropleth-map-area', ':d': 'a.d', ':data-index': 'a.index', '--c': 'a.color', ':data-active': "a.active ? '' : undefined", ':data-dim': "a.dim ? '' : undefined", ':data-empty': "a.has ? undefined : ''" })),
        ]),
      ]),
      when('state.zoomed', el('button', { type: 'button', 'data-slot': 'choropleth-map-reset', '@click': 'controller.reset()' }, [text("'Zoom out'")])),
      when('state.tip', el('div', { 'data-slot': 'choropleth-map-tip', ':data-below': "state.tip?.below ? '' : undefined", '--x': "state.tip?.x ?? '0%'", '--y': "state.tip?.y ?? '0%'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        el('b', {}, [text("state.tip?.value ?? ''")]),
      ])),
    ]),
    el('figcaption', { 'data-slot': 'choropleth-map-legend' }, [
      el('span', {}, [text('state.label')]),
      el('ol', {}, [
        each('l', 'state.legend', 'l.id', el('li', { '--c': 'l.color' }, [el('i', { 'aria-hidden': 'true' }), el('small', {}, [text('l.label')])])),
      ]),
    ]),
  ]),
  demo: { scene: { class: 'scene-map', before: "<div class=\"scene-chart-head\"><span><small>Life expectancy at birth</small><b>73.4 years</b></span><span class=\"scene-range\">Click a country to zoom</span></div>" }, imports: ['worldAtlas', 'lifeExpectancy', 'lifeExpectancyLater', 'wholeNumber'], state: { data: 'lifeExpectancy' }, props: { geo: 'worldAtlas', data: 'data', label: "'Years'", format: 'wholeNumber' }, controls: [{ label: 'New data', set: ['data', 'data[0].value === lifeExpectancy[0].value ? lifeExpectancyLater : lifeExpectancy'] }] },
})
