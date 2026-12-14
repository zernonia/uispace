import { defineComponent, el, text, each, use } from '../spec.mjs'
import ColumnChart from '../column-chart/column-chart.spec.mjs'
import BarList from '../bar-list/bar-list.spec.mjs'

export default defineComponent({
  name: 'DashboardTraffic',
  slug: 'dashboard-traffic',
  block: 'Dashboard',
  description: 'A traffic panel: visitors by day as stacked columns, beside a ranked list with tabs for pages, sources and countries whose bars ease to each list.',
  controller: { create: 'createDashboardTraffic', from: '@uispace/core/blocks/dashboard-traffic', types: ['TrafficList', 'ChartSeries', 'ChartRow'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    // The kinds of visit stacked in each column, e.g. desktop and mobile.
    { name: 'series', type: 'ChartSeries[]', sync: 'setSeries' },
    // One row per day with a value for each series.
    { name: 'days', type: 'ChartRow[]', sync: 'setDays' },
    // The ranked lists behind the tabs: id, label and items.
    { name: 'lists', type: 'TrafficList[]', sync: 'setLists' },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Switch the ranked list: pass the tab id (pages, sources or countries).',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'dashboard-traffic', 'data-block': '', ref: 'root' }, [
    el('div', { 'data-slot': 'dashboard-traffic-layout' }, [
      el('div', { 'data-slot': 'dashboard-card' }, [
        el('header', { 'data-slot': 'dashboard-card-head' }, [
          el('div', {}, [
            el('h2', { 'data-slot': 'dashboard-heading' }, [text('state.heading')]),
            el('p', { 'data-slot': 'dashboard-total' }, [el('b', {}, [text('state.visitors')]), el('span', { 'data-slot': 'dashboard-note' }, [text('state.subtitle')])]),
          ]),
        ]),
        use(ColumnChart, { ':series': 'state.series', ':data': 'state.days', ':stacked': 'true', ':format': "{ notation: 'compact' }" }),
      ]),
      el('div', { 'data-slot': 'dashboard-card' }, [
        el('div', { 'data-slot': 'dashboard-tabs', role: 'tablist', 'aria-label': 'Top lists' }, [
          each('t', 'state.tabs', 't.id', el('button', { type: 'button', role: 'tab', 'data-slot': 'dashboard-tab', ':data-id': 't.id', ':aria-selected': "t.active ? 'true' : 'false'", ':tabindex': 't.active ? 0 : -1', '@click': 'controller.select(t.id)' }, [text('t.label')])),
        ]),
        el('div', { 'data-slot': 'dashboard-tab-panel', role: 'tabpanel', ':aria-label': 'state.listLabel' }, [
          use(BarList, { ':data': 'state.items', ':limit': '6', ':valueLabel': "'visitors'" }),
        ]),
      ]),
    ]),
  ]),
  demo: { imports: ['deviceSeries', 'weekDays', 'trafficLists'], props: { heading: "'Visitors'", subtitle: "'last 7 days'", series: 'deviceSeries', days: 'weekDays', lists: 'trafficLists' } },
})
