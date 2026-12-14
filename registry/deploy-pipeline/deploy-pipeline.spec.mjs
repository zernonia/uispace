import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'DeployPipeline',
  slug: 'deploy-pipeline',
  description: 'A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.',
  controller: { create: 'createDeployPipeline', from: '@uispace/core/deploy-pipeline', types: ['Stage'] },
  props: [
    { name: 'stages', type: 'Stage[]', sync: 'setStages' },
    // How much faster than real time the stand-in runs.
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [{ name: 'finish', type: '{ ok: boolean; stage?: string }', option: 'onFinish' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      deploy: 'Run the deploy pipeline.',
    },
    // A person approves these first.
    confirm: { deploy: 'Run the deploy pipeline.' },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'deploy-pipeline', ref: 'root', ':data-running': "state.running ? '' : undefined", ':data-failed': "state.failed ? '' : undefined", ':data-done': "state.done ? '' : undefined" }, [
    el('header', { 'data-slot': 'deploy-pipeline-head' }, [
      el('p', { 'aria-live': 'polite' }, [text('state.summary')]),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', ':disabled': 'state.running', '@click': 'controller.deploy()' }, [text('state.action')]),
    ]),
    el('ol', { 'data-slot': 'deploy-pipeline-stages' }, [
      each('s', 'state.stages', 's.id', el('li', { 'data-slot': 'deploy-pipeline-stage', ':data-status': 's.status', '--i': 's.i', ':aria-label': 's.label' }, [
        el('span', { 'data-slot': 'deploy-pipeline-dot', 'aria-hidden': 'true' }),
        el('b', {}, [text('s.name')]),
        el('small', {}, [text('s.time')]),
      ])),
    ]),
  ]),
  demo: { imports: ['stages'], props: { stages: 'stages' }, events: { finish: "e.ok ? 'Deployed' : `Failed at ${e.stage}`" } },
})
