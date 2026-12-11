import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'TeamGrid',
  slug: 'team-grid',
  block: 'Team',
  description: 'The people behind the product, as cards that turn over on hover or focus to show a line about each person.',
  controller: { create: 'createTeamGrid', from: '@uiverse/core/blocks/team-grid', types: ['Member'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'members', type: 'Member[]', sync: 'setMembers' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'team-grid', 'data-block': '', ref: 'root' }, [
    el('header', { 'data-slot': 'block-head' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
    ]),
    el('ul', { 'data-slot': 'team-grid-list' }, [
      each('m', 'state.members', 'm.id', el('li', { 'data-slot': 'team-grid-card', '--member-color': 'm.color' }, [
        el('button', { type: 'button', 'data-slot': 'team-grid-inner', ':aria-label': "m.name + ', ' + m.role + '. ' + m.bio" }, [
          el('div', { 'data-slot': 'team-grid-front' }, [
            el('span', { 'data-slot': 'team-grid-avatar', 'aria-hidden': 'true' }, [when('m.avatar', el('img', { 'data-slot': 'team-grid-image', ':src': 'm.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('m.initials')]),
            el('b', {}, [text('m.name')]),
            el('small', {}, [text('m.role')]),
          ]),
          el('div', { 'data-slot': 'team-grid-back' }, [el('p', {}, [text('m.bio')])]),
        ]),
      ])),
    ]),
  ]),
  demo: { imports: ['teamMembers'], props: { title: "'Meet the team'", subtitle: "'A small team that sweats the details.'", members: 'teamMembers' } },
})
