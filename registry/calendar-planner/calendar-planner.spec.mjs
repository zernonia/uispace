import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import MiniCalendar from '../mini-calendar/mini-calendar.spec.mjs'
import Agenda from '../agenda/agenda.spec.mjs'

export default defineComponent({
  name: 'CalendarPlanner',
  slug: 'calendar-planner',
  block: 'Productivity',
  description: 'A planner: a week calendar beside the day’s agenda; picking a day shows its events.',
  controller: { create: 'createCalendarPlanner', from: '@uiverse/core/blocks/calendar-planner', types: ['AgendaEvent'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'days', type: 'Record<string, AgendaEvent[]>', sync: 'setDays' },
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'from', type: 'number', sync: 'setFrom', optional: true },
    { name: 'to', type: 'number', sync: 'setTo', optional: true },
  ],
  events: [
    { name: 'select', type: '{ date: string }', option: 'onSelect' },
  ],
  slots: [],
  mount: 'root',
  template: section('calendar-planner', [
    head(),
    el('div', { 'data-slot': 'calendar-planner-grid' }, [
      panel('calendar', 'This week', [
        use(MiniCalendar, { ':value': 'state.value', '@valueChange': 'controller.pick($event.value)' }),
        el('ul', { 'data-slot': 'calendar-planner-busy' }, [
          each('d', 'state.busy', 'd.id', el('li', {}, [el('button', { type: 'button', ':aria-current': "d.on ? 'date' : undefined", '@click': 'controller.pick(d.id)' }, [text('d.label'), el('b', {}, [text('d.count')])])])),
        ]),
      ]),
      use(Agenda, { ':events': 'state.events', ':day': 'state.day', ':from': 'state.from', ':to': 'state.to' }),
    ]),
  ]),
  demo: { imports: ['plannerDays'], props: { heading: "'Your week'", subheading: "'Pick a day to see what is on.'", days: 'plannerDays', value: "'2026-12-15'" }, events: { select: '`Day: ${e.date}`' } },
})
