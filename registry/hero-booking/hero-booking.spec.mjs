import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'HeroBooking',
  slug: 'hero-booking',
  block: 'Hero',
  description: 'A hero that books: a full-width photo with the promise on it and, across its foot, what, when and a button that says exactly what you are booking and for how much.',
  controller: { create: 'createHeroBooking', from: '@uispace/core/blocks/hero-booking', types: ['BookingChoice', 'BookingDay'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'image', type: 'string', sync: 'setImage' },
    { name: 'alt', type: 'string', sync: 'setAlt', optional: true },
    // The words' colour on the photo: light for a dark photo, dark for a pale one.
    { name: 'ink', type: "'light' | 'dark'", sync: 'setInk', optional: true },
    // A line of proof under the words, e.g. a rating.
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    { name: 'choices', type: 'BookingChoice[]', sync: 'setChoices' },
    { name: 'choicesLabel', type: 'string', sync: 'setChoicesLabel', optional: true },
    { name: 'days', type: 'BookingDay[]', sync: 'setDays' },
    { name: 'daysLabel', type: 'string', sync: 'setDaysLabel', optional: true },
    { name: 'cta', type: 'string', sync: 'setCta', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    // Shown once booked; {what} and {when} are filled in.
    { name: 'done', type: 'string', sync: 'setDone', optional: true },
  ],
  events: [{ name: 'book', type: '{ choice: string; day: string; price: number }', option: 'onBook' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      choose: 'Choose what to book: pass the choice’s id.',
      pick: 'Choose the day: pass its id.',
      book: 'Book what is chosen.',
    },
    confirm: { book: 'Book this?' },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-booking', 'data-block': '', ref: 'root', ':data-ink': 'state.ink', ':data-visible': "state.visible ? '' : undefined" }, [
    el('img', { 'data-slot': 'hero-booking-image', ':src': 'state.image', ':alt': 'state.alt', draggable: 'false', decoding: 'async' }),
    el('div', { 'data-slot': 'hero-booking-layout' }, [
      el('div', { 'data-slot': 'hero-booking-copy' }, [
        el('h1', {}, [text('state.heading')]),
        when('state.subheading', el('p', {}, [text('state.subheading')])),
        when('state.note', el('p', { 'data-slot': 'hero-booking-note' }, [text('state.note')])),
      ]),
      el('div', { 'data-slot': 'hero-booking-bar' }, [
        el('div', { 'data-slot': 'hero-booking-field' }, [
          el('b', {}, [text('state.choicesLabel')]),
          prim('RadioGroup', { 'data-variant': 'tiles', 'data-part': 'hero-booking-choices', ':aria-label': 'state.choicesLabel', ':value': 'state.choice', '@valueChange': 'controller.choose($value)' }, [
            each('c', 'state.choices', 'c.id', prim('Radio', { ':value': 'c.id' }, [el('span', {}, [el('strong', {}, [text('c.label')]), when('c.text', el('small', {}, [text('c.text')]))])])),
          ]),
        ]),
        el('div', { 'data-slot': 'hero-booking-field' }, [
          el('b', {}, [text('state.daysLabel')]),
          prim('RadioGroup', { 'data-variant': 'tiles', 'data-part': 'hero-booking-days', ':aria-label': 'state.daysLabel', ':value': 'state.day', '@valueChange': 'controller.pick($value)' }, [
            each('d', 'state.days', 'd.id', prim('Radio', { ':value': 'd.id', ':disabled': 'd.full' }, [el('span', {}, [
              el('strong', {}, [text('d.label')]),
              when('d.detail', el('small', {}, [text('d.detail')])),
              when('d.left', el('small', { ':data-low': "d.low ? '' : undefined" }, [text('d.left')])),
            ])])),
          ]),
        ]),
        el('div', { 'data-slot': 'hero-booking-go' }, [
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', ':disabled': 'state.none', '@click': 'controller.book()' }, [el('span', {}, [text('state.action')]), when('state.price', el('span', { 'data-slot': 'hero-booking-price' }, [text('state.price')]))]),
          el('p', { role: 'status' }, [text('state.thanks')]),
        ]),
      ]),
    ]),
  ]),
  demo: {
    imports: ['surfPhoto', 'surfChoices', 'surfDays'],
    props: { heading: "'Stand up on your first morning'", subheading: "'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.'", image: 'surfPhoto', alt: "'Three surfers riding the same small green wave'", ink: "'dark'", note: "'4.9 from 1,280 first-timers'", choices: 'surfChoices', choicesLabel: "'Who’s surfing?'", days: 'surfDays', daysLabel: "'Which morning?'", currency: "'EUR'", done: "'{what}, {when}. We’re holding your board.'" },
    events: { book: '`Booked ${e.choice} on ${e.day}`' },
  },
})
