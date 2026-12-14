import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import PillTabs from '../pill-tabs/pill-tabs.spec.mjs'
import NotificationList from '../notification-list/notification-list.spec.mjs'
import SettingsList from '../settings-list/settings-list.spec.mjs'

export default defineComponent({
  name: 'NotificationCenter',
  slug: 'notification-center',
  block: 'Application',
  description: 'A notification centre: All and Unread tabs with counts, the list (open marks read, dismiss removes), Mark all read, and preferences.',
  controller: { create: 'createNotificationCenter', from: '@uispace/core/blocks/notification-center', types: ['Notice', 'SettingsGroup'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'items', type: 'Notice[]', sync: 'setItems' },
    { name: 'groups', type: 'SettingsGroup[]', sync: 'setGroups' },
  ],
  events: [
    { name: 'open', type: '{ id: string }', option: 'onOpen' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      tab: 'Switch between all and unread: pass the tab id.',
      open: 'Open a notification, which marks it read: pass its id.',
      dismiss: 'Remove a notification: pass its id.',
    },
  },
  mount: 'root',
  template: section('notification-center', [
    head(),
    el('div', { 'data-slot': 'notification-center-grid' }, [
      el('div', { 'data-slot': 'notification-center-inbox' }, [
        use(PillTabs, { ':items': 'state.tabs', ':value': 'state.tab', '@change': 'controller.tab($event.item.id)' }),
        use(NotificationList, { ':items': 'state.shown', '@open': 'controller.open($event.id)', '@dismiss': 'controller.dismiss($event.id)' }),
        when('state.empty', el('p', { 'data-slot': 'block-note' }, ['You are all caught up.'])),
      ]),
      use(SettingsList, { ':groups': 'state.groups' }),
    ]),
  ]),
  demo: { imports: ['notices', 'settings'], props: { heading: "'Inbox'", subheading: "'What happened while you were away.'", items: 'notices', groups: 'settings' }, events: { open: '`Opened ${e.id}`' } },
})
