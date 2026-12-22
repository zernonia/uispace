import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'HeroProjects',
  slug: 'hero-projects',
  block: 'Hero',
  description: 'A hero for a portfolio: a list of projects beside one large photo, which wipes to the project under the pointer or the arrow keys.',
  controller: { create: 'createHeroProjects', from: '@uispace/core/blocks/hero-projects', types: ['ProjectItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    { name: 'projects', type: 'ProjectItem[]', sync: 'setProjects' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [
    { name: 'action', type: "{ action: 'primary' }", option: 'onAction' },
    { name: 'view', type: '{ id: string }', option: 'onView' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      show: 'Show a project’s photo: pass its id.',
      act: 'Follow the button.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-projects', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-projects-side' }, [
      el('h1', {}, [text('state.heading')]),
      when('state.subheading', el('p', { 'data-slot': 'hero-projects-subheading' }, [text('state.subheading')])),
      prim('RadioGroup', { 'data-part': 'hero-projects-list', ':aria-label': 'state.label', ':value': 'state.active', '@valueChange': 'controller.show($value)' }, [
        each('p', 'state.projects', 'p.id', prim('Radio', { ':value': 'p.id', ':data-project': 'p.id' }, [el('span', {}, [el('b', {}, [text('p.name')]), el('small', {}, [text('p.text')])]), when('p.year', el('time', {}, [text('p.year')]))])),
      ]),
      el('div', { 'data-slot': 'hero-projects-foot' }, [
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': 'controller.act()' }, [text('state.primary')]),
        when('state.note', el('p', {}, [text('state.note')])),
      ]),
    ]),
    el('div', { 'data-slot': 'hero-projects-photos' }, [
      each('p', 'state.projects', 'p.id', el('img', { ':src': 'p.image', ':alt': 'p.alt', ':data-on': "p.on ? '' : undefined", ':aria-hidden': "p.hidden ? 'true' : undefined", '--z': 'p.z', draggable: 'false', decoding: 'async' })),
    ]),
  ]),
  demo: { imports: ['timberProjects'], props: { heading: "'Buildings that start with the ground'", primary: "'Start a project'", note: "'The first site walk is on us.'", projects: 'timberProjects' }, events: { action: "'Start a project'", view: '`Viewing ${e.id}`' } },
})
