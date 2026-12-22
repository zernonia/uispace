import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'EventsList',
  slug: 'events-list',
  block: 'Events',
  description: 'Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.',
  controller: { create: 'createEventsList', from: '@uispace/core/blocks/events-list', types: ['EventItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'events', type: 'EventItem[]', sync: 'setEvents' },
    // The button on each event, before and after it is pressed.
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
    { name: 'joined', type: 'string', sync: 'setJoined', optional: true },
  ],
  events: [{ name: 'rsvp', type: '{ id: string; going: boolean }', option: 'onRsvp' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      filter: 'Show "all", "online" or "person" (in person) events.',
      rsvp: 'RSVP to an event, or take it back: pass the event id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'events-list', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]),
    when('state.filters', prim('RadioGroup', { 'data-part': 'events-list-chips', 'data-variant': 'chips', ':value': "state.filterPick", '@valueChange': "controller.filter($value)", 'aria-label': 'Where' }, [
      each('c', 'state.chips', 'c.id', prim('Radio', { ':value': "c.id" }, [text('c.label')])),
    ])),
    el('div', { 'data-slot': 'events-list-body' }, [
      each('g', 'state.groups', 'g.id', el('section', { 'data-slot': 'events-list-month' }, [
        el('h3', {}, [text('g.label')]),
        el('ul', {}, [
          each('e', 'g.items', 'e.id', el('li', { 'data-slot': 'events-list-event', '--hue': 'e.hue', '--i': 'e.i' }, [
            el('div', { 'data-slot': 'events-list-date', 'aria-hidden': 'true' }, [el('small', {}, [text('e.month')]), el('b', {}, [text('e.day')])]),
            el('div', { 'data-slot': 'events-list-what' }, [
              el('b', {}, [text('e.title')]),
              el('small', {}, [text('e.month'), ' ', text('e.day'), ' · ', text('e.time'), ' · ', el('span', { ':data-online': "e.online ? '' : undefined" }, [text('e.where')])]),
            ]),
            when('e.seats', el('span', { 'data-slot': 'events-list-seats', ':data-low': "e.low ? '' : undefined" }, [text('e.seats')])),
            el('button', { type: 'button', 'data-slot': 'events-list-rsvp', ':aria-pressed': "e.going ? 'true' : 'false'", ':disabled': 'e.full', '@click': 'controller.rsvp(e.id)' }, [text('e.label')]),
          ])),
        ]),
      ])),
      when('state.empty', el('p', { 'data-slot': 'events-list-empty' }, ['Nothing here yet. Check back soon.'])),
    ]),
  ]),
  demo: { imports: ['upcomingEvents'], props: { heading: "'Come and say hello'", subheading: "'Workshops, office hours and meetups, online and in a city near you.'", events: 'upcomingEvents' }, events: { rsvp: '`${e.going ? "Going to" : "Not going to"} ${e.id}`' } },
})
