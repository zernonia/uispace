import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Announcement',
  slug: 'announcement',
  description: 'A pill that links to news ("New · Page templates are here →"), with a light running across it.',
  controller: { create: 'createAnnouncement', from: '@uispace/core/announcement', types: [] },
  props: [{ name: 'href', type: 'string', sync: 'setHref', optional: true }],
  events: [],
  slots: [{ name: 'tag' }, { name: 'default' }],
  mount: 'root',
  template: el('a', { 'data-slot': 'announcement', ref: 'root', ':href': "state.href ?? '#'" }, [
    el('span', { 'data-slot': 'announcement-tag' }, [slot('tag', null)]),
    el('span', { 'data-slot': 'announcement-title' }, [slot('default', null)]),
    el('span', { 'data-slot': 'announcement-arrow', 'aria-hidden': 'true' }, ['→']),
  ]),
  demo: { scene: { class: 'scene-photo scene-photo-dusk scene-announce', after: '<b class="scene-title">Plan less, see more</b><p class="scene-text">Trips put together by people who live there.</p>' }, slots: { tag: '<span>New</span>' }, content: '<span>Page templates are here</span>' },
})
