import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'NotificationBell',
  slug: 'notification-bell',
  description: 'A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.',
  controller: { create: 'createNotificationBell', from: '@uispace/core/notification-bell', types: ['Notice'] },
  props: [{ name: 'items', type: 'Notice[]', sync: 'setItems' }],
  events: [{ name: 'open', type: '{ id: string }', option: 'onOpen' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Open the notifications, or close them.',
      close: 'Close the notifications.',
      choose: 'Open a notification: pass its id.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'notification-bell', ref: 'root', ':data-open': "state.open ? '' : undefined" }, [
    el('button', { type: 'button', 'data-slot': 'notification-bell-button', ':aria-label': 'state.label', ':aria-expanded': "state.open ? 'true' : 'false'", ':data-ringing': "state.ringing ? '' : undefined", '@click': 'controller.toggle()' }, [
      el('span', { 'data-slot': 'notification-bell-icon', 'aria-hidden': 'true' }),
      when('state.any', el('span', { 'data-slot': 'notification-bell-badge', 'aria-hidden': 'true', ':data-bump': 'state.bump' }, [text('state.count')])),
    ]),
    when('state.open', el('div', { 'data-slot': 'notification-bell-panel', role: 'dialog', 'aria-label': 'Notifications' }, [
      el('p', { 'data-slot': 'notification-bell-title' }, ['Notifications']),
      el('ul', {}, [
        each('n', 'state.items', 'n.id', el('li', { ':data-unread': "n.unread ? '' : undefined", '--i': 'n.i' }, [
          el('button', { type: 'button', '@click': 'controller.choose(n.id)' }, [el('b', {}, [text('n.title')]), el('small', {}, [text('n.time')])]),
        ])),
      ]),
    ])),
  ]),
  demo: { imports: ['notices', 'pushNotice'], state: { items: 'notices' }, props: { items: 'items' }, controls: [{ label: 'Something new', set: ['items', 'pushNotice(items)'] }], events: { open: '`Opened ${e.id}`' } },
})
