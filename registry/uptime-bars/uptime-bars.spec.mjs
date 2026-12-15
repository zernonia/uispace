import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'UptimeBars',
  slug: 'uptime-bars',
  description: 'A status page’s uptime: a bar per day per service that rises in one after another and tells its day and state on hover or focus.',
  controller: { create: 'createUptimeBars', from: '@uispace/core/uptime-bars', types: ['Service', 'Day'] },
  props: [
    { name: 'services', type: 'Service[]', sync: 'setServices' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: { actions: [] },
  mount: 'root',
  template: el('section', { 'data-slot': 'uptime-bars', ref: 'root', ':data-visible': "state.visible ? '' : undefined", ':data-warm': "state.warm ? '' : undefined" }, [
    el('header', { 'data-slot': 'uptime-bars-head', ':data-ok': "state.ok ? '' : undefined" }, [el('span', { 'aria-hidden': 'true' }), el('b', {}, [text('state.all')])]),
    each('s', 'state.services', 's.id', el('div', { 'data-slot': 'uptime-bars-service' }, [
      el('p', { 'data-slot': 'uptime-bars-name' }, [el('b', {}, [text('s.name')]), el('span', { ':data-state': 's.state' }, [text('s.stateText')])]),
      el('ol', { 'data-slot': 'uptime-bars-days', ':aria-label': "s.name + ', ' + s.uptime" }, [
        each('d', 's.days', 'd.id', el('li', { 'data-slot': 'uptime-bars-day', ':data-day': 'd.d', '--i': 'd.i', tabindex: '0', ':aria-label': 'd.tip', '@pointerenter': 'controller.hover(d.key)', '@focus': 'controller.hover(d.key)', '@pointerleave': 'controller.leave()', '@blur': 'controller.leave()' }, [
          when('d.on', el('span', { 'data-slot': 'uptime-bars-tip', role: 'tooltip' }, [text('d.tip')])),
        ])),
      ]),
      el('p', { 'data-slot': 'uptime-bars-foot' }, [el('small', {}, [text('s.span')]), el('small', {}, [text('s.uptime')]), el('small', {}, ['Today'])]),
    ])),
  ]),
  demo: { imports: ['services'], props: { services: 'services' } },
})
