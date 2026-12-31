import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'AgentRun',
  slug: 'agent-run',
  description: 'An agent’s plan as it happens: steps tick off, sub-agents nest under the step that started them, and your next messages wait in a queue.',
  controller: { create: 'createAgentRun', from: '@uispace/core/agent-run', types: ['AgentStep', 'AgentQueued'] },
  props: [
    { name: 'steps', type: 'AgentStep[]', sync: 'setSteps' },
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'queue', type: 'AgentQueued[]', sync: 'setQueue', optional: true },
  ],
  events: [
    { name: 'stop', type: 'object', option: 'onStop' },
    { name: 'unqueue', type: '{ id: string }', option: 'onUnqueue' },
  ],
  slots: [],
  agent: {
    actions: { toggle: 'Show or fold the steps inside a step: pass its id.', stop: 'Ask the run to stop.', unqueue: 'Take a waiting message out of the queue: pass its id.' },
    confirm: { stop: 'Stop this run?' },
    live: ['rows', 'part', 'summary', 'queue', 'queued'],
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'agent-run', ref: 'root', ':data-running': "state.running ? '' : undefined" }, [
    el('header', { 'data-slot': 'agent-run-head' }, [
      el('svg', { 'data-slot': 'agent-run-ring', viewBox: '0 0 20 20', 'aria-hidden': 'true', '--part': 'state.part' }, [el('circle', { cx: '10', cy: '10', r: '7.5' }), el('circle', { cx: '10', cy: '10', r: '7.5', pathLength: '1' })]),
      el('h3', {}, [text('state.heading')]),
      el('span', { 'data-slot': 'agent-run-count', 'aria-live': 'polite' }, [text('state.summary')]),
      when('state.running', el('button', { type: 'button', 'data-slot': 'agent-run-stop', '@click': 'controller.stop()' }, ['Stop'])),
    ]),
    el('ol', { 'data-slot': 'agent-run-steps' }, [
      each('r', 'state.rows', 'r.id', el('li', { 'data-slot': 'agent-run-step', ':data-status': 'r.status', ':data-shut': "r.shut ? '' : undefined", ':inert': 'r.shut ? true : undefined', '--depth': 'r.depth' }, [
        el('div', {}, [
          el('span', { 'data-slot': 'agent-run-mark', 'aria-hidden': 'true' }),
          el('span', { 'data-slot': 'agent-run-body' }, [
            el('b', {}, [text('r.title')]),
            el('span', { 'data-slot': 'sr-only' }, [text('r.word')]),
            when('r.detail', el('small', {}, [text('r.detail')])),
          ]),
          when('r.parent', el('button', { type: 'button', 'data-slot': 'agent-run-fold', ':aria-expanded': "r.open ? 'true' : 'false'", '@click': 'controller.toggle(r.id)' }, [text('r.count'), el('span', { 'data-slot': 'sr-only' }, [' steps inside']), el('i', { 'aria-hidden': 'true' })])),
          when('r.time', el('time', {}, [text('r.time')])),
        ]),
      ])),
    ]),
    when('state.queue.length', el('footer', { 'data-slot': 'agent-run-queue' }, [
      el('small', {}, [text('state.queued')]),
      el('ul', {}, [
        each('q', 'state.queue', 'q.id', el('li', { '--i': 'q.i' }, [el('span', {}, [text('q.text')]), el('button', { type: 'button', 'aria-label': 'Remove from the queue', '@click': 'controller.unqueue(q.id)' })])),
      ]),
    ])),
  ]),
  demo: {
    imports: ['agentFrames', 'agentQueue'],
    state: { at: '2', queue: 'agentQueue' },
    props: { steps: 'agentFrames[at]', heading: "'Ship the pricing page'", queue: 'queue' },
    sets: { unqueue: ['queue', '[]'] },
    events: { stop: '`Asked to stop`', unqueue: '`Took ${e.id} out of the queue`' },
    controls: [{ label: 'Next step', set: ['at', 'at === 5 ? 0 : at + 1'] }],
  },
})
