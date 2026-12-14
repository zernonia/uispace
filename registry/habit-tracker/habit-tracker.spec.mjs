import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ProgressRing from '../progress-ring/progress-ring.spec.mjs'
import Sparkline from '../sparkline/sparkline.spec.mjs'

export default defineComponent({
  name: 'HabitTracker',
  slug: 'habit-tracker',
  block: 'Productivity',
  description: 'Habits for the week: tick each day, see streaks, the week’s ring and a trend per habit.',
  controller: { create: 'createHabitTracker', from: '@uispace/core/blocks/habit-tracker', types: ['Habit'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'habits', type: 'Habit[]', sync: 'setHabits' },
    { name: 'days', type: 'string[]', sync: 'setDays', optional: true },
  ],
  events: [
    { name: 'toggle', type: '{ id: string; day: number; done: boolean }', option: 'onToggle' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Tick or untick a habit on a day: pass "habitId:dayIndex", like "read:2" (days count from 0).',
    },
  },
  mount: 'root',
  template: section('habit-tracker', [
    head(),
    el('div', { 'data-slot': 'habit-tracker-grid' }, [
      el('div', { 'data-slot': 'habit-tracker-ring' }, [use(ProgressRing, { ':value': 'state.percent' }), el('b', { 'aria-live': 'polite' }, [text('state.summary')])]),
      el('ul', { 'data-slot': 'habit-tracker-list' }, [
        each('h', 'state.habits', 'h.id', el('li', {}, [
          el('div', { 'data-slot': 'habit-tracker-name' }, [el('span', { 'aria-hidden': 'true' }, [text('h.icon')]), el('b', {}, [text('h.label')]), el('small', {}, [text('h.streak')])]),
          el('div', { 'data-slot': 'habit-tracker-days', role: 'group', ':aria-label': 'h.label' }, [
            each('c', 'h.cells', 'c.id', el('button', { type: 'button', role: 'checkbox', ':aria-checked': "c.on ? 'true' : 'false'", ':aria-label': 'c.label', '@click': 'controller.toggle(c.id)' }, [text('c.d')])),
          ]),
          use(Sparkline, { ':data': 'h.history', ':label': 'h.label' }),
        ])),
      ]),
    ]),
  ]),
  demo: { imports: ['habits'], props: { heading: "'This week'", subheading: "'Small things, every day.'", habits: 'habits' }, events: { toggle: '`${e.id} day ${e.day}: ${e.done}`' } },
})
