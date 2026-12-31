import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

const arrow = (d) => el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, [el('path', { d })])

export default defineComponent({
  name: 'EventCalendar',
  slug: 'event-calendar',
  description: 'A month, a week or a day of events. Drag one to move it, pull its edge to stretch it, draw on the empty hours to add one, or do it all from the keyboard.',
  controller: { create: 'createEventCalendar', from: '@uispace/core/event-calendar', types: ['CalendarItem', 'CalendarView', 'CalendarChange'] },
  props: [
    // Wall-clock times: "2027-03-09T10:00", or "2027-03-09" for a whole day.
    { name: 'items', type: 'CalendarItem[]', sync: 'setItems' },
    { name: 'period', type: 'CalendarView', sync: 'setPeriod', optional: true },
    { name: 'date', type: 'string', sync: 'setDate', optional: true },
    // Where the red line stands; the clock when left out.
    { name: 'now', type: 'string', sync: 'setNow', optional: true },
    { name: 'from', type: 'number', sync: 'setFrom', optional: true },
    { name: 'to', type: 'number', sync: 'setTo', optional: true },
    { name: 'step', type: 'number', sync: 'setStep', optional: true },
    { name: 'weekStart', type: 'number', sync: 'setWeekStart', optional: true },
  ],
  events: [
    { name: 'itemsChange', type: '{ items: CalendarItem[]; item: CalendarItem; change: CalendarChange }', option: 'onItemsChange' },
    { name: 'pick', type: '{ item: CalendarItem }', option: 'onPick' },
    { name: 'periodChange', type: '{ period: CalendarView; date: string }', option: 'onPeriodChange' },
  ],
  slots: [],
  agent: {
    actions: {
      show: 'Change the view: pass "day", "week" or "month".',
      go: 'Forward or back by what is shown: pass 1 or -1; 0 goes to today.',
      openDay: 'Open one day: pass its date, "YYYY-MM-DD".',
      pick: 'Pick an event: pass its id.',
      add: 'Add an event: pass a title, a start and an end ("YYYY-MM-DDTHH:MM").',
      moveTo: 'Move an event: pass its id and the new start. It keeps its length.',
      rename: 'Rename an event: pass its id and the title.',
      remove: 'Remove an event: pass its id.',
    },
    confirm: { remove: 'Remove this event from the calendar?' },
    live: ['line'],
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'event-calendar', ref: 'root', ':data-view': 'state.view', ':data-dragging': "state.dragging ? '' : undefined", ':aria-label': 'state.title', '--cols': 'state.cols', '--weeks': 'state.weeks', '--span': 'state.span' }, [
    el('header', { 'data-slot': 'event-calendar-bar' }, [
      el('h3', { 'data-slot': 'event-calendar-title', 'aria-live': 'polite' }, [text('state.title')]),
      el('div', { 'data-slot': 'event-calendar-nav' }, [
        el('button', { type: 'button', 'data-slot': 'event-calendar-step', ':aria-label': "'Previous ' + state.unit", '@click': 'controller.go(-1)' }, [arrow('M10 3.5 5.5 8l4.5 4.5')]),
        el('button', { type: 'button', 'data-slot': 'event-calendar-today', '@click': 'controller.go(0)' }, ['Today']),
        el('button', { type: 'button', 'data-slot': 'event-calendar-step', ':aria-label': "'Next ' + state.unit", '@click': 'controller.go(1)' }, [arrow('m6 3.5 4.5 4.5L6 12.5')]),
      ]),
      prim('SegmentedControl', { 'data-part': 'event-calendar-views', ':value': 'state.view', '@valueChange': 'controller.show($value)', 'aria-label': 'View' }, [
        prim('SegmentedControlIndicator'),
        each('v', 'state.views', 'v.id', prim('SegmentedControlItem', { ':value': 'v.id' }, [text('v.label')])),
      ]),
    ]),
    el('div', { 'data-slot': 'event-calendar-heads' }, [
      each('h', 'state.heads', 'h.id', el('div', { 'data-slot': 'event-calendar-head', ':data-today': "h.today ? '' : undefined" }, [
        el('span', {}, [text('h.name')]),
        when('h.num', el('button', { type: 'button', 'data-slot': 'event-calendar-num', ':aria-label': "'Open ' + h.aria", '@click': 'controller.openDay(h.id)' }, [text('h.num')])),
      ])),
    ]),
    when('state.strip', el('div', { 'data-slot': 'event-calendar-strip', '--rows': 'state.stripRows' }, [
      el('span', { 'data-slot': 'event-calendar-strip-label' }, ['All day']),
      el('div', { 'data-slot': 'event-calendar-strip-lane' }, [
        each('s', 'state.strips', 's.key', el('button', { type: 'button', 'data-slot': 'event-calendar-whole', ':aria-label': 's.aria', ':data-picked': "s.picked ? '' : undefined", '--c': 's.color', '--x': 's.x', '--w': 's.w', '--row': 's.row', '@click': 'controller.pick(s.id)' }, [text('s.title')])),
      ]),
    ])),
    el('div', { 'data-slot': 'event-calendar-body' }, [
      when('state.timed', el('div', { 'data-slot': 'event-calendar-hours', 'aria-hidden': 'true' }, [
        each('t', 'state.hours', 't.id', el('span', {}, [text('t.label')])),
      ])),
      el('div', { 'data-slot': 'event-calendar-sheet' }, [
        el('div', { 'data-slot': 'event-calendar-cells' }, [
          each('d', 'state.cells', 'd.id', el('div', { 'data-slot': 'event-calendar-cell', ':data-today': "d.today ? '' : undefined", ':data-off': "d.off ? '' : undefined", ':data-rest': "d.rest ? '' : undefined" }, [
            when('d.num', el('button', { type: 'button', 'data-slot': 'event-calendar-num', ':aria-label': "'Open ' + d.aria", '@click': 'controller.openDay(d.id)' }, [text('d.num')])),
          ])),
        ]),
        when('state.line', el('div', { 'data-slot': 'event-calendar-now', 'aria-hidden': 'true', '--x': 'state.line?.x', '--y': 'state.line?.y', '--w': 'state.line?.w' }, [el('span', {}, [text('state.line?.label')])])),
        each('e', 'state.boxes', 'e.key', el('div', { 'data-slot': 'event-calendar-event', ':data-id': 'e.id', ':data-whole': "e.whole ? '' : undefined", ':data-small': "e.small ? '' : undefined", ':data-first': "e.first ? '' : undefined", ':data-last': "e.last ? '' : undefined", ':data-picked': "e.picked ? '' : undefined", ':data-dragging': "e.dragging ? '' : undefined", ':data-fixed': "e.fixed ? '' : undefined", '--c': 'e.color', '--x': 'e.x', '--y': 'e.y', '--w': 'e.w', '--h': 'e.h', '--z': 'e.z' }, [
          el('button', { type: 'button', 'data-slot': 'event-calendar-press', ':aria-label': 'e.aria', ':aria-pressed': "e.picked ? 'true' : 'false'" }, [
            el('b', {}, [text('e.title')]),
            when('e.time', el('small', {}, [text('e.time')])),
            when('e.place', el('small', {}, [text('e.place')])),
          ]),
          when('e.naming', el('input', { 'data-slot': 'event-calendar-name', type: 'text', placeholder: 'New event', 'aria-label': 'Event title', autocomplete: 'off' })),
          when('state.timed && !e.fixed', el('span', { 'data-slot': 'event-calendar-edge', 'data-edge': 'start', 'aria-hidden': 'true' })),
          when('state.timed && !e.fixed', el('span', { 'data-slot': 'event-calendar-edge', 'data-edge': 'end', 'aria-hidden': 'true' })),
        ])),
        each('m', 'state.more', 'm.id', el('button', { type: 'button', 'data-slot': 'event-calendar-more', ':aria-label': 'm.aria', '--x': 'm.x', '--y': 'm.y', '@click': 'controller.openDay(m.day)' }, [text('m.label')])),
      ]),
    ]),
    el('p', { 'data-slot': 'sr-only', 'aria-live': 'polite' }, [text('state.said')]),
  ]),
  demo: {
    imports: ['studioWeek'],
    state: { items: 'studioWeek', span: "'week'" },
    props: { items: 'items', period: 'span', date: "'2027-03-10'", now: "'2027-03-10T11:20'", from: '7', to: '21' },
    sets: { itemsChange: ['items', 'e.items'], periodChange: ['span', 'e.period'] },
    events: { itemsChange: '`${e.change}: ${e.item.title || "a new event"}, ${e.item.start.replace("T", " ")}`', periodChange: '`Showing the ${e.period}`' },
  },
})
