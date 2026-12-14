import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'DashboardActivity',
  slug: 'dashboard-activity',
  block: 'Dashboard',
  description: 'A live activity feed: while Live is on, new events slide in at the top and the counters tick up; pausing holds it still.',
  controller: { create: 'createDashboardActivity', from: '@uispace/core/blocks/dashboard-activity', types: ['Activity'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'items', type: 'Activity[]', sync: 'setItems' },
    { name: 'incoming', type: "Omit<Activity, 'id' | 'time'>[]", sync: 'setIncoming', optional: true },
    { name: 'interval', type: 'number', sync: 'setInterval', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Pause the live feed, or start it again.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'dashboard-activity', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", ':data-live': "state.live ? '' : undefined" }, [
    el('div', { 'data-slot': 'dashboard-activity-card' }, [
      el('header', { 'data-slot': 'dashboard-activity-head' }, [
        el('h2', {}, [text('state.heading')]),
        el('button', { type: 'button', 'data-slot': 'dashboard-activity-live', ':aria-pressed': "state.live ? 'true' : 'false'", '@click': 'controller.toggle()' }, [el('i', { 'aria-hidden': 'true' }), 'Live']),
      ]),
      el('dl', { 'data-slot': 'dashboard-activity-stats' }, [
        each('s', 'state.stats', 's.id', el('div', { ':data-kind': 's.id' }, [el('dt', {}, [text('s.label')]), el('dd', {}, [text('s.n')])])),
      ]),
      el('ul', { 'data-slot': 'dashboard-activity-feed', 'aria-live': 'polite' }, [
        each('a', 'state.items', 'a.id', el('li', { 'data-slot': 'dashboard-activity-item', ':data-kind': 'a.kind', ':data-fresh': "a.fresh ? '' : undefined", '--i': 'a.i' }, [
          el('span', { 'data-slot': 'dashboard-activity-avatar', 'aria-hidden': 'true' }, [when('a.avatar', el('img', { 'data-slot': 'dashboard-activity-image', ':src': 'a.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('a.initials')]),
          el('p', {}, [el('b', {}, [text('a.who')]), ' ', text('a.action'), ' ', el('b', {}, [text('a.target')])]),
          el('small', {}, [text('a.time')]),
        ])),
      ]),
    ]),
  ]),
  demo: { imports: ['activityFeed', 'incomingActivity'], props: { items: 'activityFeed', incoming: 'incomingActivity' } },
})
