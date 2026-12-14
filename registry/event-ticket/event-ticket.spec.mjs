import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'EventTicket',
  slug: 'event-ticket',
  description: 'An event ticket with a perforated stub that tears off and swings away, a scannable-looking pattern from its code and a gentle tilt under the pointer.',
  controller: { create: 'createEventTicket', from: '@uispace/core/event-ticket', types: [] },
  props: [
    { name: 'event', type: 'string', sync: 'setEvent' },
    { name: 'date', type: 'string', sync: 'setDate' },
    { name: 'venue', type: 'string', sync: 'setVenue' },
    { name: 'seat', type: 'string', sync: 'setSeat', optional: true },
    { name: 'holder', type: 'string', sync: 'setHolder', optional: true },
    { name: 'code', type: 'string', sync: 'setCode' },
    { name: 'hue', type: 'number', sync: 'setHue', optional: true },
  ],
  events: [{ name: 'tear', type: '{ code: string }', option: 'onTear' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      tear: 'Tear the stub off the ticket.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'event-ticket', ref: 'root', ':data-torn': "state.torn ? '' : undefined", '--hue': 'state.hue' }, [
    el('div', { 'data-slot': 'event-ticket-card' }, [
      el('div', { 'data-slot': 'event-ticket-main' }, [
        el('small', { 'data-slot': 'event-ticket-kicker' }, ['Admit one']),
        el('h3', {}, [text('state.event')]),
        el('dl', {}, [
          el('div', {}, [el('dt', {}, ['Date']), el('dd', {}, [text('state.date')])]),
          el('div', {}, [el('dt', {}, ['Venue']), el('dd', {}, [text('state.venue')])]),
          when('state.seat', el('div', {}, [el('dt', {}, ['Seat']), el('dd', {}, [text('state.seat')])])),
          when('state.holder', el('div', {}, [el('dt', {}, ['Name']), el('dd', {}, [text('state.holder')])])),
        ]),
      ]),
      el('div', { 'data-slot': 'event-ticket-stub' }, [
        el('span', { 'data-slot': 'event-ticket-code', 'aria-hidden': 'true' }, [each('c', 'state.cells', 'c.id', el('i', { ':data-on': "c.on ? '' : undefined" }))]),
        el('small', {}, [text('state.code')]),
      ]),
    ]),
    el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', '@click': 'controller.tear()' }, [text('state.action')]),
  ]),
  demo: { props: { event: "'Motion Summit 2026'", date: "'Sat 14 Nov · 18:30'", venue: "'LX Factory, Lisbon'", seat: "'Row F · 12'", holder: "'Ada Lovelace'", code: "'MS26-F12-8841'", hue: '285' }, events: { tear: '`Tore ${e.code}`' } },
})
