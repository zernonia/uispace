import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head } from '../_block-parts.mjs'
import NumberTicker from '../number-ticker/number-ticker.spec.mjs'

const T = (name) => ({ name, type: 'string', sync: `set${name[0].toUpperCase()}${name.slice(1)}`, optional: true })
export default defineComponent({
  name: 'SeatPicker',
  slug: 'seat-picker',
  block: 'Commerce',
  description: 'Pick seats in a room drawn from a few lines of text. Prices show as you point, one press finds the best seats left side by side, and the total rolls along.',
  controller: { create: 'createSeatPicker', from: '@uispace/core/blocks/seat-picker', types: ['SeatRow', 'SeatKind', 'SeatPick'] },
  props: [
    T('heading'), T('subheading'),
    { name: 'rows', type: 'SeatRow[]', sync: 'setRows' },
    { name: 'kinds', type: 'SeatKind[]', sync: 'setKinds' },
    { name: 'taken', type: 'string[]', sync: 'setTaken', optional: true },
    { name: 'picked', type: 'string[]', sync: 'setPicked', optional: true },
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
    { name: 'curve', type: 'number', sync: 'setCurve', optional: true },
    T('currency'), T('stage'), T('bestLabel'), T('emptyLabel'), T('takenLabel'), T('totalLabel'), T('cta'),
  ],
  events: [{ name: 'change', type: 'SeatPick', option: 'onChange' }, { name: 'book', type: 'SeatPick', option: 'onBook' }],
  slots: [],
  agent: { actions: { pick: 'Take a seat, or give it back: pass its id, such as "C7".', best: 'Pick the best seats left, side by side: pass how many.', book: 'Book the seats picked.' }, confirm: { book: 'Book these seats.' } },
  mount: 'root',
  template: section('seat-picker', [
    head(),
    el('div', { 'data-slot': 'seat-picker-card' }, [
      el('div', { 'data-slot': 'seat-picker-hall' }, [
        el('p', { 'data-slot': 'seat-picker-stage' }, [text('state.stage')]),
        el('div', { 'data-slot': 'seat-picker-room', role: 'group', 'aria-label': 'Seats', '--ratio': 'state.ratio', '--cell': 'state.cell' }, [
          each('s', 'state.seats', 's.id', el('button', { type: 'button', 'data-slot': 'seat-picker-seat', ':data-id': 's.id', ':aria-label': 's.aria', ':aria-pressed': "s.on ? 'true' : 'false'", ':aria-disabled': "s.taken ? 'true' : undefined", ':tabindex': 's.tab', '--x': 's.x', '--y': 's.y', '--turn': 's.turn', '--c': 's.color', '--late': 's.late', '@click': 'controller.pick(s.id)' }, [
            el('svg', { viewBox: '0 0 12 12', 'aria-hidden': 'true' }, [el('path', { d: 'm2.800 6.300 2.200 2.200 4.200-4.700' })]),
          ])),
          when('state.tip', el('div', { 'data-slot': 'seat-picker-tip', 'aria-hidden': 'true', '--x': 'state.tip?.x', '--y': 'state.tip?.y', '--c': 'state.tip?.color' }, [el('small', {}, [text('state.tip?.seat')]), el('b', {}, [text('state.tip?.price')]), el('small', {}, [text('state.tip?.kind')])])),
        ]),
        el('ul', { 'data-slot': 'seat-picker-key' }, [
          each('k', 'state.kinds', 'k.id', el('li', { '--c': 'k.color' }, [el('i', { 'aria-hidden': 'true' }), el('span', {}, [text('k.label')]), el('b', {}, [text('k.price')])])),
          el('li', { 'data-taken': '' }, [el('i', { 'aria-hidden': 'true' }), el('span', {}, [text('state.takenLabel')])]),
        ]),
      ]),
      el('aside', { 'data-slot': 'seat-picker-side' }, [
        el('div', { 'data-slot': 'seat-picker-best', role: 'group', ':aria-label': 'state.bestLabel' }, [
          el('span', {}, [text('state.bestLabel')]),
          each('c', 'state.counts', 'c.n', el('button', { type: 'button', 'data-slot': 'seat-picker-count', ':aria-label': "state.bestLabel + ' ' + c.n", '@click': 'controller.best(c.n)' }, [text('c.n')])),
        ]),
        when('state.none',
          el('p', { 'data-slot': 'seat-picker-empty' }, [text('state.emptyLabel')]),
          el('ul', { 'data-slot': 'seat-picker-list' }, [
            each('t', 'state.chosen', 't.id', el('li', { '--c': 't.color' }, [el('i', { 'aria-hidden': 'true' }), el('span', {}, [text('t.label')]), el('b', {}, [text('t.price')]), el('button', { type: 'button', ':aria-label': 't.drop', '@click': 'controller.pick(t.id)' }, [el('svg', { viewBox: '0 0 12 12', 'aria-hidden': 'true' }, [el('path', { d: 'm3 3 6 6' }), el('path', { d: 'm9 3-6 6' })])])])),
          ])),
        el('p', { 'data-slot': 'seat-picker-total' }, [el('small', {}, [text('state.totalLabel')]), use(NumberTicker, { ':value': 'state.total', ':format': 'state.format' })]),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': 'state.none', '@click': 'controller.book()' }, [text('state.cta')]),
        el('span', { 'data-slot': 'sr-only', role: 'status' }, [text('state.said')]),
      ]),
    ]),
  ]),
  demo: {
    imports: ['cinemaRows', 'cinemaKinds', 'cinemaTaken'],
    props: { heading: "'Saturday, 20:30'", subheading: "'The Lighthouse Keeper, screen two. Subtitled.'", rows: 'cinemaRows', kinds: 'cinemaKinds', taken: 'cinemaTaken', currency: "'EUR'", stage: "'Screen'", cta: "'Book these seats'" },
    events: { change: '`${e.seats.join(", ") || "None"}: €${e.total}`', book: '`Booked ${e.seats.join(", ")}`' },
  },
})
