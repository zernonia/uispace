import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Timer from '../timer/timer.spec.mjs'
import ProgressRing from '../progress-ring/progress-ring.spec.mjs'
import TodoCheck from '../todo-check/todo-check.spec.mjs'

export default defineComponent({
  name: 'FocusSession',
  slug: 'focus-session',
  block: 'Productivity',
  description: 'A focus session: a timer beside today’s tasks; finished sessions are counted and ticked tasks fill the ring.',
  controller: { create: 'createFocusSession', from: '@uispace/core/blocks/focus-session', types: ['Todo'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'tasks', type: 'Todo[]', sync: 'setTasks' },
    { name: 'minutes', type: 'number', sync: 'setMinutes', optional: true },
  ],
  events: [
    { name: 'session', type: '{ sessions: number }', option: 'onSession' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      complete: 'Count one finished focus session.',
      toggle: 'Tick or untick a task: pass its id and true or false.',
    },
  },
  mount: 'root',
  template: section('focus-session', [
    head(),
    el('div', { 'data-slot': 'focus-session-grid' }, [
      panel('timer', 'Focus', [
        use(Timer, { ':duration': 'state.duration', '@complete': 'controller.complete()' }),
        el('div', { 'data-slot': 'focus-session-dots', 'aria-hidden': 'true' }, [each('d', 'state.dots', 'd.id', el('i', { ':data-on': "d.on ? '' : undefined" }))]),
        el('p', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.sessionText')]),
      ]),
      panel('tasks', 'Today', [
        el('div', { 'data-slot': 'focus-session-progress' }, [use(ProgressRing, { ':value': 'state.percent' }), el('b', {}, [text('state.doneText')])]),
        use(TodoCheck, { ':items': 'state.tasks', '@toggle': 'controller.toggle($event.item.id, $event.done)' }),
      ]),
    ]),
  ]),
  demo: { imports: ['todos'], props: { heading: "'Deep work'", subheading: "'One timer, one list.'", tasks: 'todos', minutes: '25' }, events: { session: '`${e.sessions} sessions`' } },
})
