import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'ApiKey',
  slug: 'api-key',
  description: 'An API key field: masked until revealed, copied with a tick, and rolled into a new key whose characters scramble into place.',
  controller: { create: 'createApiKey', from: '@uispace/core/api-key', types: [] },
  props: [
    { name: 'value', type: 'string', sync: 'setValue' },
    { name: 'name', type: 'string', sync: 'setName', optional: true },
    { name: 'created', type: 'string', sync: 'setCreated', optional: true },
    // Shown even when masked, e.g. "sk_live_".
    { name: 'keyPrefix', type: 'string', sync: 'setKeyPrefix', optional: true },
  ],
  events: [
    { name: 'rotate', type: '{ previous: string }', option: 'onRotate' },
    { name: 'copy', type: '{ value: string }', option: 'onCopy' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      reveal: 'Show or mask the key.',
      copy: 'Copy the key to the clipboard.',
      rotate: 'Replace the API key with a new one. The old key stops being shown.',
    },
    // A person approves these first.
    confirm: { rotate: 'Replace the API key with a new one.' },
    // Never read out to an agent, even once it is shown.
    secret: ['display'],
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'api-key', ref: 'root', ':data-rolling': "state.rolling ? '' : undefined" }, [
    el('div', { 'data-slot': 'api-key-head' }, [el('b', {}, [text('state.name')]), when('state.created', el('small', {}, [text('state.created')]))]),
    el('div', { 'data-slot': 'api-key-field' }, [
      el('code', { 'data-slot': 'api-key-value', ':data-shown': "state.shown ? '' : undefined" }, [text('state.display')]),
      el('button', { type: 'button', 'data-slot': 'api-key-reveal', ':aria-label': 'state.toggle', ':aria-pressed': "state.shown ? 'true' : 'false'", '@click': 'controller.reveal()' }),
      el('button', { type: 'button', 'data-slot': 'api-key-copy', ':data-copied': "state.copied ? '' : undefined", '@click': 'controller.copy()' }, [el('span', { 'aria-live': 'polite' }, [text('state.copyLabel')])]),
    ]),
    el('button', { type: 'button', 'data-slot': 'api-key-rotate', '@click': 'controller.rotate()' }, ['Roll a new key']),
  ]),
  demo: { imports: ['keyFromServer'], state: { key: "'sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ'" }, sets: { rotate: ['key', 'keyFromServer(e.previous)'] }, props: { value: 'key', name: "'Production key'", created: "'Created 12 Mar 2026 · used 2 minutes ago'" }, events: { rotate: "'Rolled a new key'", copy: "'Copied the key'" } },
})
