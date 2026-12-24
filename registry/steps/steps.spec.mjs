import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'Steps',
  slug: 'steps',
  description: 'Numbered steps; the line fills toward the current one and finished steps pop a check.',
  controller: { create: 'createSteps', from: '@uispace/core/steps', types: ['Step'] },
  props: [
    { name: 'items', type: 'Step[]', sync: 'setItems' },
    { name: 'current', type: 'number', sync: 'setCurrent', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('ol', { 'data-slot': 'steps', ref: 'root' }, [
    el('span', { 'data-slot': 'steps-line', 'aria-hidden': 'true' }),
    each('step', 'state.steps', 'step.id',
      el('li', { 'data-slot': 'steps-item', ':data-status': 'step.status', ':aria-current': "step.status === 'current' ? 'step' : undefined" }, [
        el('span', { 'data-slot': 'steps-dot' }, [text('step.number')]),
        el('span', { 'data-slot': 'steps-label' }, [text('step.label')]),
      ])),
  ]),
  demo: {
    scene: { class: 'scene-steps', before: '<span class="scene-who"><b>Set up your account</b><small>About two minutes left</small></span>' },
    imports: ['stepsList'],
    state: { current: '1' },
    props: { items: 'stepsList', current: 'current' },
    controls: [{ label: 'Back', set: ['current', 'Math.max(0, current - 1)'] }, { label: 'Next', set: ['current', 'Math.min(3, current + 1)'] }],
  },
})
