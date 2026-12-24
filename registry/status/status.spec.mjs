import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'Status',
  slug: 'status',
  description: 'A live dot and label for operational, degraded, down and maintenance states.',
  controller: { create: 'createStatus', from: '@uispace/core/status', types: ['StatusKind'] },
  props: [
    { name: 'status', type: 'StatusKind', sync: 'setStatus', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { 'data-slot': 'status', ref: 'root', ':data-status': 'state.status' }, [
    el('span', { 'data-slot': 'status-dot', 'aria-hidden': 'true' }),
    el('span', { 'data-slot': 'status-label' }, [text('state.text')]),
  ]),
  demo: { scene: { class: 'scene-people', before: '<span class="scene-icon scene-icon-api">⚡</span><span class="scene-who"><b>API gateway</b><small>eu-west · 99.98% this month</small></span>', after: '<span class="scene-icon scene-icon-hook">🪝</span><span class="scene-who"><b>Webhooks</b><small>us-east · 100% this month</small></span><span class="scene-pill">Online</span>' },
    imports: ['cycle', 'statuses'],
    state: { status: "'online'" },
    props: { status: 'status' },
    controls: [{ label: 'Next state', set: ['status', 'cycle(statuses, status)'] }],
  },
})
