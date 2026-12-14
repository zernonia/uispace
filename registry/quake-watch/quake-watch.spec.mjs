import { defineComponent, el, text, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import HeatmapMap from '../heatmap-map/heatmap-map.spec.mjs'
import ToggleGroup from '../toggle-group/toggle-group.spec.mjs'
import BarList from '../bar-list/bar-list.spec.mjs'

export default defineComponent({
  name: 'QuakeWatch',
  slug: 'quake-watch',
  block: 'Maps',
  description: 'A heatmap of where earthquakes cluster, on a globe, with a magnitude filter that thins the heat and the strongest of them listed beside it.',
  controller: { create: 'createQuakeWatch', from: '@uispace/core/blocks/quake-watch', types: ['MapPoint'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    // Events with a magnitude (or any value) to filter by.
    { name: 'points', type: 'MapPoint[]', sync: 'setPoints' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    // The filter's steps (default 5 and 6).
    { name: 'thresholds', type: 'number[]', sync: 'setThresholds', optional: true },
    { name: 'minimum', type: 'number', sync: 'setMinimum', optional: true },
  ],
  events: [{ name: 'filter', type: '{ minimum: number }', option: 'onFilter' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      filter: 'Keep earthquakes of at least a magnitude: pass it in a list, like ["5"].',
    },
  },
  mount: 'root',
  template: section('quake-watch', [
    head(),
    el('div', { 'data-slot': 'quake-watch-bar' }, [
      use(ToggleGroup, { ':items': 'state.filters', ':value': 'state.filter', '@valueChange': 'controller.filter($event.value)' }),
      el('small', {}, [text('state.count')]),
    ]),
    el('div', { 'data-slot': 'quake-watch-grid' }, [
      panel('map', 'Where the ground shook', [use(HeatmapMap, { ':points': 'state.points', ':label': 'state.label', ':globe': 'true', ':format': 'state.format' })]),
      panel('strongest', 'Strongest', [when('state.strongestTitle', el('p', { 'data-slot': 'block-note' }, [text('state.strongestTitle')])), use(BarList, { ':data': 'state.strongest', valueLabel: 'Magnitude', ':limit': '6', ':format': 'state.format' })]),
    ]),
  ]),
  demo: { imports: ['quakes'], props: { heading: "'Earthquakes this month'", subheading: "'Magnitude 4.5 and up, along the plate edges.'", points: 'quakes' }, events: { filter: '`Magnitude ${e.minimum}+`' } },
})
