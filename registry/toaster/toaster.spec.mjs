import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Toaster',
  slug: 'toaster',
  description: 'Stacked toasts: older ones tuck behind the newest, hovering fans them out and pauses their timers, and each swipes away sideways. Call toast({ title }) from anywhere.',
  controller: { create: 'createToaster', from: '@uispace/core/toaster', types: ['ToastStore'] },
  // Leave out `store` to use the shared one behind toast() from '@uispace/core/toaster'.
  props: [{ name: 'store', type: 'ToastStore', sync: 'setStore', optional: true }],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      dismiss: 'Dismiss a toast: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'toaster', ref: 'root', 'aria-label': 'Notifications', 'aria-live': 'polite', ':data-expanded': "state.expanded ? '' : undefined" }, [
    each('item', 'state.toasts', 'item.id',
      el('div', { 'data-slot': 'toaster-toast', role: 'status', ':data-toast-id': 'item.id', ':data-leaving': "item.leaving ? '' : undefined" }, [
        el('div', { 'data-slot': 'toaster-toast-title' }, [text('item.title')]),
        when('item.description', el('div', { 'data-slot': 'toaster-toast-description' }, [text('item.description')])),
        el('button', { type: 'button', 'data-slot': 'toaster-toast-close', 'aria-label': 'Dismiss', '@click': 'controller.dismiss(item.id)' }, ['×']),
      ])),
  ]),
})
