import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'MiniCalendar',
  slug: 'mini-calendar',
  description: 'A week strip: step a week at a time with the days sliding across, pick a day; today is marked.',
  controller: { create: 'createMiniCalendar', from: '@uispace/core/mini-calendar', types: [] },
  props: [
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'locale', type: 'string', sync: 'setLocale', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string }', option: 'onValueChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      previous: 'Go back a week.',
      next: 'Go forward a week.',
      today: 'Jump to today.',
      select: 'Pick a day: pass the date as YYYY-MM-DD.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'mini-calendar', ref: 'root' }, [
    el('div', { 'data-slot': 'mini-calendar-head' }, [
      el('span', { 'data-slot': 'mini-calendar-month', 'aria-live': 'polite' }, [text('state.month')]),
      el('div', { 'data-slot': 'mini-calendar-nav' }, [
        el('button', { type: 'button', 'data-slot': 'mini-calendar-prev', 'aria-label': 'Previous week', '@click': 'controller.previous()' }, ['‹']),
        el('button', { type: 'button', 'data-slot': 'mini-calendar-today', '@click': 'controller.today()' }, ['Today']),
        el('button', { type: 'button', 'data-slot': 'mini-calendar-next', 'aria-label': 'Next week', '@click': 'controller.next()' }, ['›']),
      ]),
    ]),
    el('div', { 'data-slot': 'mini-calendar-days' }, [
      each('day', 'state.days', 'day.iso',
        el('button', { type: 'button', 'data-slot': 'mini-calendar-day', ':data-iso': 'day.iso', ':aria-pressed': "day.selected ? 'true' : 'false'", ':data-today': "day.today ? '' : undefined", '@click': 'controller.select(day.iso)' }, [
          el('span', { 'data-slot': 'mini-calendar-weekday', 'aria-hidden': 'true' }, [text('day.weekday')]),
          el('span', { 'data-slot': 'mini-calendar-date', 'aria-hidden': 'true' }, [text('day.day')]),
          el('span', { 'data-slot': 'sr-only' }, [text('day.label')]),
        ])),
    ]),
  ]),
  demo: { events: { valueChange: '`Picked ${e.value}`' } },
})
