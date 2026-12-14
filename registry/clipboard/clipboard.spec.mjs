import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'Clipboard',
  slug: 'clipboard',
  description: 'A value (a command, a key, a link) with a copy button whose icon morphs into a check.',
  controller: { create: 'createClipboard', from: '@uispace/core/clipboard', types: [] },
  props: [{ name: 'value', type: 'string', sync: 'setValue' }],
  events: [{ name: 'copied', type: '{ value: string }', option: 'onCopy' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      copy: 'Copy the value to the clipboard.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'clipboard', ref: 'root', ':data-copied': "state.copied ? '' : undefined" }, [
    el('code', { 'data-slot': 'clipboard-value' }, [text('state.value')]),
    el('button', { type: 'button', 'data-slot': 'clipboard-button', ':aria-label': 'state.label', '@click': 'controller.copy()' }, [
      el('span', { 'data-slot': 'clipboard-icon', 'aria-hidden': 'true' }),
    ]),
    el('span', { 'data-slot': 'clipboard-status', 'aria-live': 'polite' }, [text("state.copied ? 'Copied' : ''")]),
  ]),
  demo: { scene: { class: 'scene-field', before: '<small class="scene-eyebrow">Install</small><b>Add uispace to a React app</b>', after: '<p class="scene-hint">Then import the theme once in your entry file.</p>' }, props: { value: "'pnpm add @uispace/react'" }, events: { copied: '`Copied “${e.value}”`' } },
})
