import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HeroCalendar',
  slug: 'hero-calendar',
  block: 'Hero',
  description: 'A hero with a week that defends itself: send it a meeting, or drag one onto a focus block, and the meeting springs to the nearest free time. One email field sits beside the promise.',
  controller: { create: 'createHeroCalendar', from: '@uispace/core/blocks/hero-calendar', types: ['CalendarEvent', 'CalendarInvite'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    // Shown in place of the form; {email} is filled in.
    { name: 'done', type: 'string', sync: 'setDone', optional: true },
    { name: 'days', type: 'string[]', sync: 'setDays' },
    // The first and last hour shown, on a 24-hour clock.
    { name: 'from', type: 'number', sync: 'setFrom', optional: true },
    { name: 'to', type: 'number', sync: 'setTo', optional: true },
    { name: 'events', type: 'CalendarEvent[]', sync: 'setEvents' },
    // Meetings other people try to book over the focus blocks, one at a time.
    { name: 'invites', type: 'CalendarInvite[]', sync: 'setInvites', optional: true },
    // The button that sends the next one.
    { name: 'invite', type: 'string', sync: 'setInvite', optional: true },
    { name: 'hint', type: 'string', sync: 'setHint', optional: true },
    // What is said when a meeting moves; {title}, {when} and {who} are filled in.
    { name: 'moved', type: 'string', sync: 'setMoved', optional: true },
  ],
  events: [
    { name: 'subscribe', type: '{ email: string }', option: 'onSubscribe' },
    { name: 'move', type: '{ id: string; day: number; start: number }', option: 'onMove' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      receive: 'Send the calendar a meeting and watch where it puts it.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-calendar', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-calendar-copy' }, [
      el('h1', {}, [text('state.heading')]),
      el('div', { 'data-slot': 'hero-calendar-side' }, [
        when('state.subheading', el('p', {}, [text('state.subheading')])),
        when('!state.joined',
          el('form', { 'data-slot': 'hero-calendar-form', novalidate: '' }, [
            el('input', { 'data-slot': 'hero-calendar-input', type: 'email', name: 'email', autocomplete: 'email', 'aria-label': 'Email address', ':placeholder': 'state.placeholder', ':aria-invalid': "state.error ? 'true' : undefined" }),
            el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg' }, [text('state.button')]),
          ]),
          el('p', { 'data-slot': 'hero-calendar-done', role: 'status' }, [text('state.thanks')])),
        el('p', { 'data-slot': 'hero-calendar-note', 'aria-live': 'polite', ':data-error': "state.error ? '' : undefined" }, [text('state.error || state.note')]),
      ]),
    ]),
    el('div', { 'data-slot': 'hero-calendar-week' }, [
      el('div', { 'data-slot': 'hero-calendar-bar' }, [
        el('p', { role: 'status' }, [text('state.news || state.hint')]),
        when('state.invite', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':disabled': 'state.busy', '@click': 'controller.receive()' }, [text('state.invite')])),
      ]),
      el('div', { 'data-slot': 'hero-calendar-days', 'aria-hidden': 'true', '--cols': 'state.cols' }, [each('d', 'state.days', 'd.id', el('span', {}, [text('d.label')]))]),
      el('div', { 'data-slot': 'hero-calendar-body', '--cols': 'state.cols', '--rows': 'state.rows' }, [
        el('div', { 'data-slot': 'hero-calendar-hours', 'aria-hidden': 'true' }, [each('h', 'state.hours', 'h.id', el('span', {}, [text('h.label')]))]),
        el('ul', { 'data-slot': 'hero-calendar-list', 'aria-label': 'This week' }, [
          each('e', 'state.events', 'e.id', el('li', { 'data-slot': 'hero-calendar-event', ':data-id': 'e.id', ':data-kind': 'e.kind', ':data-guard': "e.guard ? '' : undefined", ':data-dragging': "e.dragging ? '' : undefined", ':data-guest': "e.guest ? '' : undefined", ':data-short': "e.short ? '' : undefined", '--d': 'e.d', '--s': 'e.s', '--l': 'e.l' }, [
            el('div', {}, [
              el('b', {}, [text('e.title')]),
              el('small', { 'aria-hidden': 'true' }, [text('e.when')]),
              el('span', { 'data-slot': 'sr-only' }, [text('e.spoken')]),
              when('e.who', el('small', { 'data-slot': 'hero-calendar-who' }, [text('e.who')])),
            ]),
          ])),
        ]),
      ]),
    ]),
  ]),
  demo: {
    imports: ['weekEvents', 'weekInvites'],
    props: { heading: "'A calendar that protects your time'", subheading: "'Mark the hours you need to think. Meetings go around them, and everyone hears why.'", button: "'Get notified'", note: "'One email, the minute it’s live.'", days: "['Mon', 'Tue', 'Wed', 'Thu', 'Fri']", events: 'weekEvents', invites: 'weekInvites', invite: "'Send it a meeting'", hint: "'Drag a meeting onto a focus block.'", moved: "'{title} moved to {when}. {who} knows why.'" },
    events: { subscribe: '`Subscribed ${e.email}`', move: '`Moved ${e.id}`' },
  },
})
