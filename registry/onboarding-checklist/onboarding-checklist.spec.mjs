import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'OnboardingChecklist',
  slug: 'onboarding-checklist',
  description: 'An onboarding checklist: a ring fills as steps are done, the open step shows its detail and action, and finishing everything swaps in a well-done note.',
  controller: { create: 'createOnboardingChecklist', from: '@uispace/core/onboarding-checklist', types: ['OnboardingTask'] },
  props: [
    { name: 'tasks', type: 'OnboardingTask[]', sync: 'setTasks' },
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
  ],
  events: [{ name: 'complete', type: '{ id: string }', option: 'onComplete' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {"actions": {"choose": "Open a step by its id, to show its detail.", "complete": "Mark a step done by its id.", "reset": "Mark every step not done."}},
  mount: 'root',
  template: el('section', { 'data-slot': 'onboarding-checklist', ref: 'root', ':data-finished': "state.finished ? '' : undefined" }, [
    el('header', { 'data-slot': 'onboarding-checklist-head' }, [
      el('span', { 'data-slot': 'onboarding-checklist-ring', '--pct': 'state.pct', 'aria-hidden': 'true' }),
      el('div', {}, [el('h3', {}, [text('state.heading')]), el('small', {}, [text('state.count'), ' done'])]),
    ]),
    when('state.finished',
      el('div', { 'data-slot': 'onboarding-checklist-done' }, [el('b', {}, ['You’re all set']), el('p', {}, ['Everything is in place. Time to build something.']), el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', '@click': 'controller.reset()' }, ['Start over'])]),
      el('ol', { 'data-slot': 'onboarding-checklist-tasks' }, [
        each('t', 'state.tasks', 't.id', el('li', { 'data-slot': 'onboarding-checklist-task', ':data-done': "t.done ? '' : undefined", ':data-open': "t.open ? '' : undefined", '--i': 't.i' }, [
          el('button', { type: 'button', 'data-slot': 'onboarding-checklist-title', ':aria-expanded': "t.open ? 'true' : 'false'", ':disabled': 't.done', '@click': 'controller.choose(t.id)' }, [el('span', { 'data-slot': 'onboarding-checklist-check', 'aria-hidden': 'true' }), text('t.title')]),
          when('t.open', el('div', { 'data-slot': 'onboarding-checklist-detail' }, [el('p', {}, [text('t.text')]), el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', '@click': 'controller.complete(t.id)' }, [text('t.action')])])),
        ])),
      ])),
  ]),
  demo: { imports: ['onboarding'], props: { tasks: 'onboarding', heading: "'Set up your workspace'" }, events: { complete: '`Completed ${e.id}`' } },
})
