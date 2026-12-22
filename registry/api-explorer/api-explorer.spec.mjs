import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import NativeSelect from '../native-select/native-select.spec.mjs'
import Spinner from '../spinner/spinner.spec.mjs'
import CodeBlock from '../code-block/code-block.spec.mjs'
import JsonViewer from '../json-viewer/json-viewer.spec.mjs'

export default defineComponent({
  name: 'ApiExplorer',
  slug: 'api-explorer',
  block: 'Developer',
  description: 'An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.',
  controller: { create: 'createApiExplorer', from: '@uispace/core/blocks/api-explorer', types: ['Endpoint'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'endpoints', type: 'Endpoint[]', sync: 'setEndpoints' },
    { name: 'base', type: 'string', sync: 'setBase', optional: true },
  ],
  events: [
    { name: 'send', type: '{ id: string }', option: 'onSend' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Choose an endpoint: pass its id.',
      send: 'Send the request for the chosen endpoint and show the response.',
    },
  },
  mount: 'root',
  template: section('api-explorer', [
    head(),
    el('div', { 'data-slot': 'api-explorer-bar' }, [
      use(NativeSelect, { ':options': 'state.options', ':value': 'state.id', '@valueChange': 'controller.pick($event.value)' }),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': 'state.loading', '@click': 'controller.send()' }, [when('state.loading', use(Spinner, { size: 'sm', label: 'Sending' })), 'Send']),
      el('span', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.status')]),
    ]),
    el('div', { 'data-slot': 'api-explorer-grid' }, [
      use(CodeBlock, { ':code': 'state.code', filename: 'request.sh' }),
      when('state.sent', use(JsonViewer, { ':data': 'state.response', ':expand': '2', label: 'response' }), el('p', { 'data-slot': 'api-explorer-empty' }, [text('state.label'), ' — press Send to see the response.'])),
    ]),
  ]),
  demo: { imports: ['endpoints'], props: { heading: "'Try the API'", subheading: "'Real requests, fake data.'", endpoints: 'endpoints' }, events: { send: '`Sent ${e.id}`' } },
})
