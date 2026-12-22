import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'HeroNotes',
  slug: 'hero-notes',
  block: 'Hero',
  description: 'A hero for people who find things out: a table of scattered notes that sorts itself into findings, and scatters again when asked.',
  controller: { create: 'createHeroNotes', from: '@uispace/core/blocks/hero-notes', types: ['FieldNote', 'Finding'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
    { name: 'notes', type: 'FieldNote[]', sync: 'setNotes' },
    { name: 'findings', type: 'Finding[]', sync: 'setFindings' },
    { name: 'sort', type: 'string', sync: 'setSort', optional: true },
    { name: 'scatter', type: 'string', sync: 'setScatter', optional: true },
  ],
  events: [
    { name: 'action', type: "{ action: 'primary' | 'secondary' }", option: 'onAction' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Sort the notes into findings, or scatter them again.',
      act: 'Follow a button: pass "primary" or "secondary".',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-notes', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-notes-layout' }, [
      el('div', { 'data-slot': 'hero-notes-copy' }, [
        el('h1', {}, [text('state.heading')]),
        when('state.subheading', el('p', { 'data-slot': 'hero-notes-subheading' }, [text('state.subheading')])),
        el('div', { 'data-slot': 'hero-notes-actions' }, [
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': "controller.act('primary')" }, [text('state.primary')]),
          when('state.secondary', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'lg', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
        ]),
      ]),
      el('div', { 'data-slot': 'hero-notes-stage' }, [
        el('div', { 'data-slot': 'hero-notes-table', ':data-sorted': "state.sorted ? '' : undefined", '--cols': 'state.cols', '--rows': 'state.rows' }, [
          each('f', 'state.findings', 'f.id', el('h2', { 'data-slot': 'hero-notes-finding', '--i': 'f.i' }, [text('f.title')])),
          el('ul', {}, [each('n', 'state.notes', 'n.id', el('li', { 'data-slot': 'hero-notes-note', '--g': 'n.g', '--i': 'n.i', '--x': 'n.x', '--y': 'n.y', '--turn': 'n.turn' }, [el('p', {}, [text('n.text')]), when('n.who', el('small', {}, [text('n.who')]))]))]),
        ]),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', ':aria-pressed': "state.sorted ? 'true' : 'false'", '@click': 'controller.toggle()' }, [text('state.button')]),
      ]),
    ]),
  ]),
  demo: { imports: ['fieldNotes', 'fieldFindings'], props: { heading: "'We go and ask'", subheading: "'Then we turn four hundred notes into the three things you should build.'", primary: "'Start a project'", secondary: "'How we work'", notes: 'fieldNotes', findings: 'fieldFindings' }, events: { action: '`Clicked ${e.action}`' } },
})
