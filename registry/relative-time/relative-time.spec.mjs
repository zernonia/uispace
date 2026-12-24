import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'RelativeTime',
  slug: 'relative-time',
  description: '"3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.',
  controller: { create: 'createRelativeTime', from: '@uispace/core/relative-time', types: [] },
  props: [
    { name: 'date', type: 'string | number | Date', sync: 'setDate' },
    { name: 'locale', type: 'string', sync: 'setLocale', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('time', { 'data-slot': 'relative-time', ref: 'root', ':datetime': 'state.iso', ':title': 'state.title' }, [text('state.text')]),
  demo: { scene: { class: 'scene-comment', before: '<span class="scene-avatar" data-who="ava"></span><b>Ava Lim</b>', after: '<p class="scene-text">Looks great on mobile too. Shipping it after lunch.</p>' },
    imports: ['hoursAgo'],
    state: { date: 'Date.now() - 4000' },
    props: { date: 'date' },
    controls: [{ label: 'Now', set: ['date', 'Date.now()'] }, { label: '3 h ago', set: ['date', 'hoursAgo(3)'] }, { label: 'Last week', set: ['date', 'hoursAgo(170)'] }],
  },
})
