import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Status from '../status/status.spec.mjs'
import AvatarStack from '../avatar-stack/avatar-stack.spec.mjs'
import Steps from '../steps/steps.spec.mjs'
import LogViewer from '../log-viewer/log-viewer.spec.mjs'

export default defineComponent({
  name: 'DevIncident',
  slug: 'dev-incident',
  block: 'Developer',
  description: 'An incident in progress: status and stage, responders, and a timeline; Post update moves it on until it is resolved.',
  controller: { create: 'createDevIncident', from: '@uispace/core/blocks/dev-incident', types: ['Step', 'LogLine', 'Avatar'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'steps', type: 'Step[]', sync: 'setSteps' },
    { name: 'current', type: 'number', sync: 'setCurrent', optional: true },
    { name: 'lines', type: 'LogLine[]', sync: 'setLines' },
    { name: 'responders', type: 'Avatar[]', sync: 'setResponders' },
    { name: 'updates', type: 'string[]', sync: 'setUpdates', optional: true },
  ],
  events: [
    { name: 'resolve', type: '{ title: string }', option: 'onResolve' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      next: 'Post the next update, moving the incident on a stage.',
    },
  },
  mount: 'root',
  template: section('dev-incident', [
    head(),
    el('div', { 'data-slot': 'dev-incident-head' }, [
      el('div', {}, [el('h3', {}, [text('state.title')]), use(Status, { ':status': 'state.status', ':label': 'state.statusLabel' })]),
      use(AvatarStack, { ':items': 'state.responders', ':max': '4' }),
    ]),
    use(Steps, { ':items': 'state.steps', ':current': 'state.current' }),
    el('div', { 'data-slot': 'block-actions' }, [el('small', {}, ['Timeline']), el('button', { type: 'button', 'data-slot': 'button', ':disabled': 'state.resolved', '@click': 'controller.next()' }, [text('state.nextLabel')])]),
    use(LogViewer, { ':lines': 'state.lines', heading: 'incident' }),
  ]),
  demo: { imports: ['incidentSteps', 'incidentLines', 'incidentResponders', 'incidentUpdates'], props: { heading: "'Incident'", subheading: "'Investigating since 09:12.'", title: "'Elevated API errors in eu-west'", steps: 'incidentSteps', current: '1', lines: 'incidentLines', responders: 'incidentResponders', updates: 'incidentUpdates' }, events: { resolve: '`Resolved: ${e.title}`' } },
})
