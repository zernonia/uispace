import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Agenda',
  slug: 'agenda',
  description: 'A day agenda: events placed on an hour grid by their times, a line for now, and the chosen event lifted with its details.',
  controller: { create: 'createAgenda', from: '@uispace/core/agenda', types: ['AgendaEvent'] },
  props: [
    { name: 'events', type: 'AgendaEvent[]', sync: 'setEvents' },
    { name: 'day', type: 'string', sync: 'setDay', optional: true },
    // The first and last hour on the grid.
    { name: 'from', type: 'number', sync: 'setFrom', optional: true },
    { name: 'to', type: 'number', sync: 'setTo', optional: true },
    // The time to mark as now, as "HH:MM".
    { name: 'now', type: 'string', sync: 'setNow', optional: true },
  ],
  events: [{ name: 'select', type: '{ id: string }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Lift an event to show its details: pass the event id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'agenda', ref: 'root' }, [
    el('header', { 'data-slot': 'agenda-head' }, [el('h3', {}, [text('state.day')]), el('small', {}, [text('state.count')])]),
    el('div', { 'data-slot': 'agenda-grid' }, [
      each('h', 'state.hours', 'h.id', el('span', { 'data-slot': 'agenda-hour', '--top': 'h.top' }, [text('h.label')])),
      when('state.hasNow', el('span', { 'data-slot': 'agenda-now', '--top': 'state.now', 'aria-hidden': 'true' }, [el('i', {}, [text('state.nowLabel')])])),
      each('e', 'state.events', 'e.id', el('button', { type: 'button', 'data-slot': 'agenda-event', ':data-tone': 'e.tone', '--top': 'e.top', '--h': 'e.height', '--i': 'e.i', ':aria-pressed': "e.on ? 'true' : 'false'", '@click': 'controller.select(e.id)' }, [
        el('b', {}, [text('e.title')]),
        el('small', {}, [text('e.time'), when('e.where', [' · ', text('e.where')])]),
      ])),
    ]),
  ]),
  demo: { imports: ['agendaEvents'], props: { events: 'agendaEvents', day: "'Thursday, 12 March'", from: '8', to: '17', now: "'11:20'" }, events: { select: '`Selected ${e.id}`' } },
})
