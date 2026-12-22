import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ProgressRing from '../progress-ring/progress-ring.spec.mjs'
import RelativeTime from '../relative-time/relative-time.spec.mjs'
import TodoCheck from '../todo-check/todo-check.spec.mjs'

export default defineComponent({
  name: 'ReleaseChecklist',
  slug: 'release-checklist',
  block: 'Developer',
  description: 'A release checklist: tick the steps, and Release opens up once every one is done.',
  controller: { create: 'createReleaseChecklist', from: '@uispace/core/blocks/release-checklist', types: ['Todo'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'version', type: 'string', sync: 'setVersion' },
    { name: 'items', type: 'Todo[]', sync: 'setItems' },
    { name: 'last', type: 'string', sync: 'setLast', optional: true },
  ],
  events: [
    { name: 'release', type: '{ version: string }', option: 'onRelease' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Tick or untick a step: pass its id and true or false.',
      release: 'Release. Every step must be ticked first.',
    },
    // A person approves these first.
    confirm: { release: 'Release.' },
  },
  mount: 'root',
  template: section('release-checklist', [
    head(),
    el('div', { 'data-slot': 'release-checklist-card', ':data-released': "state.released ? '' : undefined" }, [
      el('header', {}, [
        use(ProgressRing, { ':value': 'state.percent' }),
        el('div', {}, [el('b', {}, [text('state.version')]), el('small', {}, [text('state.doneText')])]),
        el('small', { 'data-slot': 'release-checklist-last' }, [text('state.lastLabel'), ' ', use(RelativeTime, { ':date': 'state.last' })]),
      ]),
      use(TodoCheck, { ':items': 'state.items', '@toggle': 'controller.toggle($event.item.id, $event.done)' }),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': '!state.ready', '@click': 'controller.release()' }, [text('state.buttonLabel')]),
    ]),
  ]),
  demo: { imports: ['releaseItems'], props: { heading: "'Ready to ship?'", subheading: "'Every box, then the button.'", version: "'v1.0.0'", items: 'releaseItems' }, events: { release: '`Released ${e.version}`' } },
})
