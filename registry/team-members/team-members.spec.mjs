import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'TeamMembers',
  slug: 'team-members',
  block: 'Team',
  description: 'The team as cards dealt in one after another; each flips over to say what the person does and where they are.',
  controller: { create: 'createTeamMembers', from: '@uispace/core/blocks/team-members', types: ['Person'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'people', type: 'Person[]', sync: 'setPeople' },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      flip: 'Turn a person’s card over: pass their id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'team-members', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]),
    el('ul', { 'data-slot': 'team-members-grid' }, [
      each('x', 'state.people', 'x.id', el('li', { 'data-slot': 'team-members-card', '--i': 'x.i', '--hue': 'x.hue', ':data-flipped': "x.flipped ? '' : undefined" }, [
        el('button', { type: 'button', ':aria-pressed': "x.flipped ? 'true' : 'false'", '@click': 'controller.flip(x.id)' }, [
          el('span', { 'data-slot': 'team-members-front' }, [
            el('span', { 'data-slot': 'team-members-photo', 'aria-hidden': 'true' }, [el('i'), el('b', {}, [text('x.initials')]), when('x.avatar', el('img', { 'data-slot': 'team-members-image', ':src': 'x.avatar', alt: '', draggable: 'false', decoding: 'async' }))]),
            el('b', {}, [text('x.name')]),
            el('small', {}, [text('x.role')]),
          ]),
          el('span', { 'data-slot': 'team-members-back' }, [
            el('b', {}, [text('x.name')]),
            el('span', {}, [text('x.bio')]),
            when('x.location', el('small', {}, ['📍 ', text('x.location')])),
          ]),
        ]),
      ])),
    ]),
  ]),
  demo: { imports: ['teamPeople'], props: { heading: "'The people behind the motion'", subheading: "'Tap a card to meet them.'", people: 'teamPeople' } },
})
