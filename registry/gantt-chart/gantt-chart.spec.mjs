import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'GanttChart',
  slug: 'gantt-chart',
  description: 'A plan as bars over time, tied together by arrows. Drag a bar to move it, an edge to stretch it, and whatever waits for it moves along.',
  controller: { create: 'createGanttChart', from: '@uispace/core/gantt-chart', types: ['GanttTask', 'GanttScale', 'GanttEdit'] },
  props: [
    // Days as "2027-03-09"; `end` is the last day of work, `after` lists what a task waits for.
    { name: 'tasks', type: 'GanttTask[]', sync: 'setTasks' },
    { name: 'scale', type: 'GanttScale', sync: 'setScale', optional: true },
    { name: 'today', type: 'string', sync: 'setToday', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [
    { name: 'tasksChange', type: '{ tasks: GanttTask[]; task: GanttTask; change: GanttEdit; moved: string[] }', option: 'onTasksChange' },
    { name: 'pick', type: '{ task: GanttTask }', option: 'onPick' },
    { name: 'scaleChange', type: '{ scale: GanttScale }', option: 'onScaleChange' },
  ],
  slots: [],
  agent: {
    actions: {
      zoom: 'Show days, weeks or months: pass "day", "week" or "month".',
      pick: 'Pick a task: pass its id.',
      fold: 'Fold or unfold a group: pass its name.',
      moveBy: 'Move a task: pass its id and a number of days. What waits for it moves along.',
      stretchBy: 'Make a task longer or shorter: pass its id and a number of days.',
      tie: 'Make a task wait for another, or stop waiting: pass its id and the other’s.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'gantt-chart', ref: 'root', ':aria-label': 'state.label', ':data-dragging': 'state.dragging', ':data-scale': 'state.scale' }, [
    el('header', { 'data-slot': 'gantt-chart-bar-top' }, [
      el('h3', {}, [text('state.label')]),
      el('span', {}, [text('state.range')]),
      prim('SegmentedControl', { 'data-part': 'gantt-chart-scales', ':value': 'state.scale', '@valueChange': 'controller.zoom($value)', 'aria-label': 'Scale' }, [
        prim('SegmentedControlIndicator'),
        each('s', 'state.scales', 's.id', prim('SegmentedControlItem', { ':value': 's.id' }, [text('s.label')])),
      ]),
    ]),
    el('div', { 'data-slot': 'gantt-chart-view', '--wide': 'state.wide', '--tall': 'state.tall', '--unit': 'state.unit', '--rest': 'state.weekend' }, [
      el('div', { 'data-slot': 'gantt-chart-corner', 'aria-hidden': 'true' }, ['Task']),
      el('div', { 'data-slot': 'gantt-chart-dates', 'aria-hidden': 'true' }, [
        each('m', 'state.months', 'm.id', el('b', { '--x': 'm.x', '--w': 'm.w' }, [el('span', {}, [text('m.label')])])),
        each('t', 'state.ticks', 't.id', el('span', { 'data-slot': 'gantt-chart-date', ':data-rest': "t.rest ? '' : undefined", ':data-today': "t.today ? '' : undefined", '--x': 't.x', '--w': 't.w' }, [when('t.sub', el('small', {}, [text('t.sub')])), el('i', {}, [text('t.label')])])),
      ]),
      el('div', { 'data-slot': 'gantt-chart-names' }, [
        each('r', 'state.rows', 'r.id', el('div', { 'data-slot': 'gantt-chart-name', ':data-group': "r.group ? '' : undefined", ':data-picked': "r.picked ? '' : undefined", '--y': 'r.y', '--h': 'r.h', '--c': 'r.color' }, [
          when('r.group', el('button', { type: 'button', 'data-slot': 'gantt-chart-fold', ':aria-expanded': "r.open ? 'true' : 'false'", '@click': 'controller.fold(r.label)' }, [el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, [el('path', { d: 'm6 4 4 4-4 4' })]), el('span', {}, [text('r.label')]), el('small', {}, [text('r.sub')])]), el('button', { type: 'button', 'data-slot': 'gantt-chart-open', '@click': 'controller.pick(r.id)' }, [when('r.image', el('img', { ':src': 'r.image', alt: '', decoding: 'async' })), el('span', {}, [text('r.label')])])),
        ])),
      ]),
      el('div', { 'data-slot': 'gantt-chart-plot' }, [
        when('state.today', el('span', { 'data-slot': 'gantt-chart-today', 'aria-hidden': 'true', '--x': 'state.today' })),
        el('svg', { 'data-slot': 'gantt-chart-links', 'aria-hidden': 'true' }, [
          each('l', 'state.links', 'l.id', el('g', { ':data-lit': "l.lit ? '' : undefined", ':data-dim': "l.dim ? '' : undefined" }, [el('path', { ':d': 'l.d' }), el('path', { 'data-tip': '', ':d': 'l.tip' })])),
          when('state.wire', el('path', { 'data-wire': '', ':d': 'state.wire' })),
        ]),
        each('b', 'state.bars', 'b.id', el('div', { 'data-slot': 'gantt-chart-bar', ':data-id': 'b.id', ':data-picked': "b.picked ? '' : undefined", ':data-dragging': "b.dragging ? '' : undefined", ':data-aim': "b.aim ? '' : undefined", ':data-milestone': "b.milestone ? '' : undefined", ':data-inside': "b.inside ? '' : undefined", '--c': 'b.color', '--x': 'b.x', '--y': 'b.y', '--w': 'b.w', '--done': 'b.done' }, [
          el('button', { type: 'button', 'data-slot': 'gantt-chart-press', ':aria-label': 'b.aria', ':aria-pressed': "b.picked ? 'true' : 'false'" }, [el('span', { 'data-slot': 'gantt-chart-done', 'aria-hidden': 'true' }), el('span', { 'data-slot': 'gantt-chart-label' }, [text('b.label')])]),
          el('span', { 'data-grab': 'start', 'aria-hidden': 'true' }),
          el('span', { 'data-grab': 'end', 'aria-hidden': 'true' }),
          el('span', { 'data-grab': 'link', 'aria-hidden': 'true' }),
        ])),
      ]),
    ]),
    el('p', { 'data-slot': 'sr-only', 'aria-live': 'polite' }, [text('state.said')]),
  ]),
  demo: {
    imports: ['kioskPlan'],
    state: { tasks: 'kioskPlan' },
    props: { tasks: 'tasks', label: "'Ferry kiosk'", today: "'2027-03-10'" },
    sets: { tasksChange: ['tasks', 'e.tasks'] },
    events: { tasksChange: "`${e.task.label}: ${e.change}${e.moved.length ? `, ${e.moved.length} moved along` : ''}`", pick: '`${e.task.label}`' },
    controls: [{ label: 'Start over', set: ['tasks', 'kioskPlan'] }],
  },
})
