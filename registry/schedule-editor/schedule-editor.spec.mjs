import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'ScheduleEditor',
  slug: 'schedule-editor',
  description: 'Pick when something repeats in plain choices, read it back as a sentence, and get the cron rule. Shows the next runs too.',
  controller: { create: 'createScheduleEditor', from: '@uispace/core/schedule-editor', types: [] },
  props: [
    // A cron rule: "0 9 * * 1-5".
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'runs', type: 'number', sync: 'setRuns', optional: true },
    // Count the next runs from this moment instead of now.
    { name: 'from', type: 'string', sync: 'setFrom', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string; text: string }', option: 'onValueChange' }],
  slots: [],
  agent: {
    actions: {
      repeat: 'How often it runs: pass "hour", "day", "week" or "month".',
      day: 'Add or drop a weekday: pass 0 (Sunday) to 6 (Saturday).',
      at: 'The time of day: pass "HH:MM".',
      minutePast: 'For hourly runs, the minute past the hour: pass 0 to 59.',
      onDate: 'For monthly runs, the day of the month: pass 1 to 31.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'schedule-editor', ref: 'root', role: 'group', ':aria-label': 'state.label' }, [
    el('div', { 'data-slot': 'schedule-editor-row' }, [
      el('span', { 'data-slot': 'schedule-editor-label' }, ['Every']),
      prim('SegmentedControl', { 'data-part': 'schedule-editor-every', ':value': 'state.every', '@valueChange': 'controller.repeat($value)', 'aria-label': 'Repeat every' }, [
        prim('SegmentedControlIndicator'),
        each('x', 'state.choices', 'x.id', prim('SegmentedControlItem', { ':value': 'x.id' }, [text('x.label')])),
      ]),
    ]),
    when('state.showDays', el('div', { 'data-slot': 'schedule-editor-row' }, [
      el('span', { 'data-slot': 'schedule-editor-label' }, ['On']),
      el('div', { 'data-slot': 'schedule-editor-days', role: 'group', 'aria-label': 'Days' }, [
        each('d', 'state.days', 'd.id', el('button', { type: 'button', 'data-slot': 'schedule-editor-day', ':aria-label': 'd.name', ':aria-pressed': "d.on ? 'true' : 'false'", '@click': 'controller.day(d.id)' }, [text('d.short')])),
      ]),
    ])),
    when('state.showDate', el('div', { 'data-slot': 'schedule-editor-row' }, [
      el('span', { 'data-slot': 'schedule-editor-label' }, ['On day']),
      el('input', { 'data-slot': 'schedule-editor-field', 'data-field': 'date', type: 'number', min: '1', max: '31', 'aria-label': 'Day of the month' }),
      when('state.late', el('small', {}, ['Shorter months are skipped.'])),
    ])),
    when('state.showTime', el('div', { 'data-slot': 'schedule-editor-row' }, [
      el('span', { 'data-slot': 'schedule-editor-label' }, ['At']),
      el('input', { 'data-slot': 'schedule-editor-field', 'data-field': 'time', type: 'time', 'aria-label': 'Time' }),
    ])),
    when('state.showMinute', el('div', { 'data-slot': 'schedule-editor-row' }, [
      el('span', { 'data-slot': 'schedule-editor-label' }, ['At']),
      el('input', { 'data-slot': 'schedule-editor-field', 'data-field': 'minute', type: 'number', min: '0', max: '59', 'aria-label': 'Minutes past the hour' }),
      el('small', {}, ['minutes past the hour']),
    ])),
    el('footer', { 'data-slot': 'schedule-editor-foot' }, [
      el('p', { 'data-slot': 'schedule-editor-text', 'aria-live': 'polite' }, [text('state.text')]),
      el('code', { 'data-slot': 'schedule-editor-rule' }, [text('state.rule')]),
      el('ol', { 'data-slot': 'schedule-editor-runs', 'aria-label': 'Next runs' }, [
        each('r', 'state.runs', 'r.id', el('li', { '--i': 'r.i' }, [el('span', {}, [text('r.day')]), el('b', {}, [text('r.time')])])),
      ]),
    ]),
  ]),
  demo: {
    state: { rule: "'0 9 * * 1-5'" },
    props: { value: 'rule', label: "'Send the report'", from: "'2027-03-09T10:00'" },
    sets: { valueChange: ['rule', 'e.value'] },
    events: { valueChange: '`${e.text}`' },
    controls: [{ label: 'Read “30 18 * * 5”', set: ['rule', "'30 18 * * 5'"] }],
  },
})
