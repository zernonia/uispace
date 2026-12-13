import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import Sparkline from '../sparkline/sparkline.spec.mjs'

export default defineComponent({
  name: 'DashboardKpis',
  slug: 'dashboard-kpis',
  block: 'Dashboard',
  description: 'A row of metric cards for a dashboard: numbers count up as it appears, each with its change and a sparkline of the trend.',
  controller: { create: 'createDashboardKpis', from: '@uispace/core/blocks/dashboard-kpis', types: ['Kpi'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    // Cards: id, label, value, and optional prefix, suffix, decimals, delta (percent), trend, hint and better ('down' when a fall is good).
    { name: 'items', type: 'Kpi[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'dashboard-kpis', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    when('state.heading', el('h2', { 'data-slot': 'dashboard-heading' }, [text('state.heading')])),
    el('ul', { 'data-slot': 'dashboard-kpis-list' }, [
      each('k', 'state.items', 'k.id', el('li', { 'data-slot': 'dashboard-kpis-card', '--i': 'k.index' }, [
        el('p', { 'data-slot': 'dashboard-kpis-label' }, [text('k.label')]),
        el('p', { 'data-slot': 'dashboard-kpis-value' }, [el('span', { 'data-slot': 'sr-only' }, [text('k.final')]), el('span', { 'aria-hidden': 'true' }, [text('k.text')])]),
        el('div', { 'data-slot': 'dashboard-kpis-foot' }, [
          el('p', { 'data-slot': 'dashboard-delta', ':data-up': "k.good ? '' : undefined" }, [el('span', { 'aria-hidden': 'true' }, [text('k.delta')]), el('span', { 'data-slot': 'sr-only' }, [text('k.deltaLabel')])]),
          use(Sparkline, { ':data': 'k.trend', ':label': 'k.label', ':tone': 'k.tone' }),
        ]),
        when('k.hint', el('p', { 'data-slot': 'dashboard-kpis-hint' }, [text('k.hint')])),
      ])),
    ]),
  ]),
  demo: { imports: ['kpis'], props: { items: 'kpis' } },
})
