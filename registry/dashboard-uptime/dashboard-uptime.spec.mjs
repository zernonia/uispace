import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Status from '../status/status.spec.mjs'
import UptimeBars from '../uptime-bars/uptime-bars.spec.mjs'
import LineChart from '../line-chart/line-chart.spec.mjs'

export default defineComponent({
  name: 'DashboardUptime',
  slug: 'dashboard-uptime',
  block: 'Status',
  description: 'Uptime at a glance: the overall status and figures, bars per service and a response-time chart.',
  controller: { create: 'createDashboardUptime', from: '@uiverse/core/blocks/dashboard-uptime', types: ['Service', 'ChartDatum', 'StatusKind'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'services', type: 'Service[]', sync: 'setServices' },
    { name: 'latency', type: 'ChartDatum[]', sync: 'setLatency' },
    { name: 'status', type: 'StatusKind', sync: 'setStatus', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: section('dashboard-uptime', [
    head(),
    el('div', { 'data-slot': 'dashboard-uptime-top' }, [
      use(Status, { ':status': 'state.status', ':label': 'state.label' }),
      el('dl', { 'data-slot': 'block-figures' }, [
        each('f', 'state.figures', 'f.id', el('div', {}, [el('dt', {}, [text('f.label')]), el('dd', {}, [text('f.value')])])),
      ]),
    ]),
    el('div', { 'data-slot': 'dashboard-uptime-grid' }, [
      use(UptimeBars, { ':services': 'state.services' }),
      panel('latency', 'Response time (ms)', [use(LineChart, { ':data': 'state.latency' })]),
    ]),
  ]),
  demo: { imports: ['services', 'latency'], props: { heading: "'Status'", subheading: "'Every service, the last ninety days.'", services: 'services', latency: 'latency' } },
})
