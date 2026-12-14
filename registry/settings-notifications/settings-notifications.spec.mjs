import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'SettingsNotifications',
  slug: 'settings-notifications',
  block: 'Settings',
  description: 'Notification preferences as a grid of events by channel: a channel’s heading toggles its column, and Pause all dims the grid without losing the choices.',
  controller: { create: 'createSettingsNotifications', from: '@uispace/core/blocks/settings-notifications', types: ['NotifyEvent'] },
  props: [
    { name: 'events', type: 'NotifyEvent[]', sync: 'setEvents' },
    { name: 'channels', type: 'string[]', sync: 'setChannels', optional: true },
    { name: 'value', type: 'Record<string, string[]>', sync: 'setValue', optional: true },
  ],
  events: [{ name: 'change', type: '{ value: Record<string, string[]>; paused: boolean }', option: 'onChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      flip: 'Switch one event on a channel on or off: pass the event id and the channel id.',
      column: 'Switch a whole channel on or off: pass the channel id.',
      pause: 'Pause every notification, or resume them. The choices are kept.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'settings-notifications', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", ':data-paused': "state.paused ? '' : undefined" }, [
    el('div', { 'data-slot': 'settings-notifications-card' }, [
      el('header', {}, [
        el('div', {}, [el('h2', {}, ['Notifications']), el('p', {}, ['Choose what reaches you, and where.'])]),
        el('label', { 'data-slot': 'settings-notifications-pause' }, [
          'Pause all',
          el('button', { type: 'button', role: 'switch', 'aria-label': 'Pause all', ':aria-checked': "state.paused ? 'true' : 'false'", '@click': 'controller.pause()' }, [el('i')]),
        ]),
      ]),
      el('div', { 'data-slot': 'settings-notifications-grid', role: 'table', 'aria-label': 'Notification channels' }, [
        el('div', { 'data-slot': 'settings-notifications-row', 'data-head': '', role: 'row' }, [
          el('span', { role: 'columnheader' }, ['Event']),
          each('c', 'state.channels', 'c.id', el('span', { role: 'columnheader' }, [el('button', { type: 'button', ':aria-label': 'c.label', ':aria-pressed': "c.all ? 'true' : 'false'", '@click': 'controller.column(c.c)' }, [text('c.c')])])),
        ]),
        each('r', 'state.rows', 'r.id', el('div', { 'data-slot': 'settings-notifications-row', role: 'row', '--i': 'r.i' }, [
          el('span', { role: 'rowheader' }, [el('b', {}, [text('r.label')]), el('small', {}, [text('r.text')])]),
          each('x', 'r.cells', 'x.id', el('span', { role: 'cell' }, [
            el('button', { type: 'button', role: 'checkbox', 'data-slot': 'settings-notifications-check', ':aria-checked': "x.on ? 'true' : 'false'", ':aria-label': 'x.label', ':disabled': 'state.paused', '@click': 'controller.flip(x.e, x.c)' }),
          ])),
        ])),
      ]),
    ]),
  ]),
  demo: { imports: ['notifyEvents', 'notifyValue'], props: { events: 'notifyEvents', value: 'notifyValue' }, events: { change: '`${Object.values(e.value).flat().length} on${e.paused ? ", paused" : ""}`' } },
})
