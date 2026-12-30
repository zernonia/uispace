import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ApiKey from '../api-key/api-key.spec.mjs'
import UsageMeter from '../usage-meter/usage-meter.spec.mjs'
import CodeBlock from '../code-block/code-block.spec.mjs'

export default defineComponent({
  name: 'SettingsDeveloper',
  slug: 'settings-developer',
  block: 'Settings',
  description: 'Developer settings: the API key (rotating it updates the example request), usage on the plan and a first request to copy.',
  controller: { create: 'createSettingsDeveloper', from: '@uispace/core/blocks/settings-developer', types: ['Usage'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'apiKey', type: 'string', sync: 'setApiKey' },
    { name: 'usage', type: 'Usage[]', sync: 'setUsage' },
    { name: 'endpoint', type: 'string', sync: 'setEndpoint', optional: true },
    { name: 'plan', type: 'string', sync: 'setPlan', optional: true },
  ],
  events: [
    { name: 'rotate', type: '{ previous: string }', option: 'onRotate' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: { actions: [], secret: ['key', 'code'] },
  mount: 'root',
  template: section('settings-developer', [
    head(),
    el('div', { 'data-slot': 'settings-developer-grid' }, [
      el('div', { 'data-slot': 'settings-developer-key', 'data-agent-secret': '' }, [
        use(ApiKey, { ':value': 'state.key', name: 'Production', '@rotate': 'controller.rotate($event.previous)' }),
        use(CodeBlock, { ':code': 'state.code', filename: 'request.sh' }),
      ]),
      use(UsageMeter, { ':items': 'state.usage', ':plan': 'state.plan' }),
    ]),
  ]),
  demo: { imports: ['usage', 'keyFromServer'], state: { key: "'uv_live_8f2c1a9e4b7d3f60'" }, sets: { rotate: ['key', 'keyFromServer(e.previous)'] }, props: { heading: "'Developers'", subheading: "'Keys, limits and a request to start from.'", apiKey: 'key', usage: 'usage' }, events: { rotate: "'Rotated the key'" } },
})
