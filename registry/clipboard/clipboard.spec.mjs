import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'Clipboard',
  slug: 'clipboard',
  description: 'A value (a command, a key, a link) with a copy button whose icon morphs into a check.',
  controller: { create: 'createClipboard', from: '@uiverse/core/clipboard', types: [] },
  props: [{ name: 'value', type: 'string', sync: 'setValue' }],
  events: [{ name: 'copied', type: '{ value: string }', option: 'onCopy' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'clipboard', ref: 'root', ':data-copied': "state.copied ? '' : undefined" }, [
    el('code', { 'data-slot': 'clipboard-value' }, [text('state.value')]),
    el('button', { type: 'button', 'data-slot': 'clipboard-button', ':aria-label': 'state.label', '@click': 'controller.copy()' }, [
      el('span', { 'data-slot': 'clipboard-icon', 'aria-hidden': 'true' }),
    ]),
    el('span', { 'data-slot': 'clipboard-status', 'aria-live': 'polite' }, [text("state.copied ? 'Copied' : ''")]),
  ]),
  demo: { props: { value: "'pnpm add @uiverse/react'" }, events: { copied: '`Copied “${e.value}”`' } },
})
