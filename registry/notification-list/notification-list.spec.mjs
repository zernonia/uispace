import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'NotificationList',
  slug: 'notification-list',
  description: 'Notifications with unread dots that shrink away as they are read, one at a time or all at once, and items that fold out when dismissed.',
  controller: { create: 'createNotificationList', from: '@uispace/core/notification-list', types: ['Notice'] },
  props: [
    { name: 'items', type: 'Notice[]', sync: 'setItems' },
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
  ],
  events: [
    { name: 'open', type: '{ id: string }', option: 'onOpen' },
    { name: 'dismiss', type: '{ id: string }', option: 'onDismiss' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {"actions": {"open": "Open a notification by its id, which marks it read.", "readAll": "Mark every notification read.", "dismiss": "Dismiss a notification by its id."}},
  mount: 'root',
  template: el('section', { 'data-slot': 'notification-list', ref: 'root', 'aria-label': 'Notifications' }, [
    el('header', { 'data-slot': 'notification-list-head' }, [
      el('h3', {}, [text('state.heading')]),
      el('span', { 'data-slot': 'notification-list-count', ':data-unread': "state.unread ? '' : undefined" }, [text('state.count')]),
      el('button', { type: 'button', 'data-slot': 'notification-list-read-all', ':disabled': '!state.unread', '@click': 'controller.readAll()' }, ['Mark all read']),
    ]),
    el('ul', { 'data-slot': 'notification-list-items' }, [
      each('n', 'state.items', 'n.id', el('li', { 'data-slot': 'notification-list-item', ':data-unread': "n.unread ? '' : undefined", ':data-kind': 'n.kind', '--i': 'n.i' }, [
        el('span', { 'data-slot': 'notification-list-mark', 'aria-hidden': 'true' }, [text('n.mark')]),
        el('button', { type: 'button', 'data-slot': 'notification-list-open', '@click': 'controller.open(n.id)' }, [
          el('b', {}, [text('n.title')]),
          el('span', {}, [text('n.text')]),
          el('time', {}, [text('n.time')]),
        ]),
        el('span', { 'data-slot': 'notification-list-dot', 'aria-hidden': 'true' }),
        el('button', { type: 'button', 'data-slot': 'notification-list-dismiss', 'aria-label': 'Dismiss', '@click': 'controller.dismiss(n.id)' }, ['×']),
      ])),
    ]),
    when('state.empty', el('p', { 'data-slot': 'notification-list-empty' }, ['Nothing new. Enjoy the quiet.'])),
  ]),
  demo: { imports: ['notices'], props: { items: 'notices' }, events: { open: '`Opened ${e.id}`', dismiss: '`Dismissed ${e.id}`' } },
})
