import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import AnimatedBeam from '../animated-beam/animated-beam.spec.mjs'

export default defineComponent({
  name: 'IntegrationHub',
  slug: 'integration-hub',
  block: 'Integrations',
  description: 'An integration hub: switch integrations on and beams draw from them into your app.',
  controller: { create: 'createIntegrationHub', from: '@uiverse/core/blocks/integration-hub', types: ['Integration', 'BeamNode'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'integrations', type: 'Integration[]', sync: 'setIntegrations' },
    { name: 'hub', type: 'string', sync: 'setHub', optional: true },
    { name: 'outputs', type: 'BeamNode[]', sync: 'setOutputs', optional: true },
  ],
  events: [
    { name: 'toggle', type: '{ id: string; on: boolean }', option: 'onToggle' },
  ],
  slots: [],
  mount: 'root',
  template: section('integration-hub', [
    head(),
    el('div', { 'data-slot': 'integration-hub-grid' }, [
      el('ul', { 'data-slot': 'integration-hub-list' }, [
        each('x', 'state.list', 'x.id', el('li', {}, [
          el('span', { 'data-slot': 'integration-hub-icon', 'aria-hidden': 'true' }, [text('x.icon')]),
          el('div', {}, [el('b', {}, [text('x.label')]), el('small', {}, [text('x.text')])]),
          el('button', { type: 'button', role: 'switch', 'data-slot': 'integration-hub-switch', ':aria-checked': "x.on ? 'true' : 'false'", ':aria-label': 'x.label2', '@click': 'controller.toggle(x.id)' }, [el('i')]),
        ])),
      ]),
      panel('flow', 'Data flow', [use(AnimatedBeam, { ':from': 'state.from', ':to': 'state.to', ':hub': 'state.hub' })], { aside: el('span', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.count')]) }),
    ]),
  ]),
  demo: { imports: ['hubIntegrations', 'beamTo'], props: { heading: "'Connect your stack'", subheading: "'Switch one on to see it flow.'", integrations: 'hubIntegrations', hub: "'uiverse'", outputs: 'beamTo' }, events: { toggle: '`${e.id}: ${e.on}`' } },
})
