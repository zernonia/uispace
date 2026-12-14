import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'StatusPage',
  slug: 'status-page',
  block: 'Status',
  description: 'A public status page: the overall state, each component with uptime bars that rise in, and incidents whose earlier updates unfold as a timeline.',
  controller: { create: 'createStatusPage', from: '@uispace/core/blocks/status-page', types: ['StatusComponent', 'Incident'] },
  props: [
    { name: 'brand', type: 'string', sync: 'setBrand' },
    { name: 'components', type: 'StatusComponent[]', sync: 'setComponents' },
    { name: 'incidents', type: 'Incident[]', sync: 'setIncidents', optional: true },
  ],
  events: [{ name: 'subscribe', type: 'Record<string, never>', option: 'onSubscribe' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Unfold or fold an incident’s earlier updates: pass its id.',
      follow: 'Subscribe to status updates.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'status-page', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'status-page-head' }, [
      el('b', {}, [text('state.brand'), ' status']),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':disabled': 'state.subscribed', '@click': 'controller.follow()' }, [when('state.subscribed', el('span', {}, ['✓ Subscribed']), el('span', {}, ['Subscribe to updates']))]),
    ]),
    el('p', { 'data-slot': 'status-page-banner', ':data-state': 'state.state', role: 'status' }, [el('i', { 'aria-hidden': 'true' }), text('state.headline')]),
    el('ul', { 'data-slot': 'status-page-components' }, [
      each('c', 'state.components', 'c.id', el('li', { '--i': 'c.i' }, [
        el('p', {}, [el('b', {}, [text('c.name')]), el('span', { 'data-slot': 'status-page-state', ':data-state': 'c.state' }, [text('c.word')])]),
        el('ol', { 'data-slot': 'status-page-days', 'aria-hidden': 'true' }, [each('d', 'c.days', 'd.id', el('li', { ':data-day': 'd.d', '--j': 'd.j' }))]),
        el('small', {}, [el('span', {}, ['90 days ago']), text('c.uptime'), el('span', {}, ['Today'])]),
      ])),
    ]),
    el('div', { 'data-slot': 'status-page-incidents' }, [
      el('h3', {}, ['Past incidents']),
      when('state.quiet', el('p', { 'data-slot': 'status-page-quiet' }, ['No incidents in the last 90 days.'])),
      each('x', 'state.incidents', 'x.id', el('article', { 'data-slot': 'status-page-incident', '--i': 'x.i' }, [
        el('p', { 'data-slot': 'status-page-when' }, [text('x.date')]),
        el('h4', {}, [text('x.title')]),
        el('p', {}, [el('span', { 'data-slot': 'status-page-step', ':data-step': 'x.latestState' }, [text('x.latest')]), ' ', text('x.summary')]),
        when('x.more', el('button', { type: 'button', 'data-slot': 'status-page-more', ':aria-expanded': "x.open ? 'true' : 'false'", '@click': 'controller.toggle(x.id)' }, [text('x.more')])),
        when('x.open', el('ol', { 'data-slot': 'status-page-updates' }, [
          each('u', 'x.earlier', 'u.id', el('li', { '--j': 'u.j' }, [el('span', { 'data-slot': 'status-page-step', ':data-step': 'u.state' }, [text('u.word')]), el('small', {}, [text('u.time')]), el('p', {}, [text('u.text')])])),
        ])),
      ])),
    ]),
  ]),
  demo: { imports: ['statusComponents', 'incidents'], props: { brand: "'uispace'", components: 'statusComponents', incidents: 'incidents' }, events: { subscribe: "'Subscribed'" } },
})
