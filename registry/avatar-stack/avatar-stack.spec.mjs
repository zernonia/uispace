import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'AvatarStack',
  slug: 'avatar-stack',
  description: 'Overlapping avatars that fan out on hover, with a count for the rest.',
  controller: { create: 'createAvatarStack', from: '@uispace/core/avatar-stack', types: ['Avatar'] },
  props: [
    { name: 'items', type: 'Avatar[]', sync: 'setItems' },
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'avatar-stack', ref: 'root' }, [
    each('person', 'state.shown', 'person.id',
      el('span', { 'data-slot': 'avatar-stack-item', ':title': 'person.name', ':aria-label': 'person.name', role: 'img', '--avatar-color': 'person.color' }, [when('person.src', el('img', { 'data-slot': 'avatar-stack-image', ':src': 'person.src', alt: '', draggable: 'false', decoding: 'async' })), text('person.initials')])),
    when('state.more > 0', el('span', { 'data-slot': 'avatar-stack-more' }, [text('state.moreLabel')])),
  ]),
  demo: { scene: { class: 'scene-meeting', before: '<span class="scene-who"><b>Design review</b><small>Today, 14:00 · Room 3</small></span>', after: '<p class="scene-hint">6 going · 2 maybe</p>' }, imports: ['people'], props: { items: 'people' } },
})
