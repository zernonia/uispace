import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ProgressRing from '../progress-ring/progress-ring.spec.mjs'
import OnboardingChecklist from '../onboarding-checklist/onboarding-checklist.spec.mjs'

export default defineComponent({
  name: 'OnboardingSetup',
  slug: 'onboarding-setup',
  block: 'Onboarding',
  description: 'Onboarding: a ring of how far setup has got and what comes next, beside the checklist.',
  controller: { create: 'createOnboardingSetup', from: '@uispace/core/blocks/onboarding-setup', types: ['OnboardingTask'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'tasks', type: 'OnboardingTask[]', sync: 'setTasks' },
    { name: 'listHeading', type: 'string', sync: 'setListHeading', optional: true },
  ],
  events: [
    { name: 'complete', type: '{ id: string; done: number; total: number }', option: 'onComplete' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      complete: 'Mark a setup step done: pass its id.',
    },
  },
  mount: 'root',
  template: section('onboarding-setup', [
    head(),
    el('div', { 'data-slot': 'onboarding-setup-grid', ':data-complete': "state.complete ? '' : undefined" }, [
      el('div', { 'data-slot': 'onboarding-setup-progress' }, [
        use(ProgressRing, { ':value': 'state.percent' }),
        el('b', { 'aria-live': 'polite' }, [text('state.progressText')]),
        el('small', {}, [text('state.nextText')]),
      ]),
      use(OnboardingChecklist, { ':tasks': 'state.tasks', ':heading': 'state.listHeading', '@complete': 'controller.complete($event.id)' }),
    ]),
  ]),
  demo: { imports: ['onboarding'], props: { heading: "'Welcome aboard'", subheading: "'A few steps and you are set.'", tasks: 'onboarding' }, events: { complete: '`${e.done} of ${e.total}`' } },
})
