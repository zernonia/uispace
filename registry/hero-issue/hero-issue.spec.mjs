import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'HeroIssue',
  slug: 'hero-issue',
  block: 'Hero',
  description: 'A hero for something printed: an issue that opens, its pages turned with buttons or pulled over by the edge.',
  controller: { create: 'createHeroIssue', from: '@uispace/core/blocks/hero-issue', types: ['IssuePage'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    { name: 'masthead', type: 'string', sync: 'setMasthead' },
    { name: 'issue', type: 'string', sync: 'setIssue', optional: true },
    { name: 'pages', type: 'IssuePage[]', sync: 'setPages' },
  ],
  events: [
    { name: 'action', type: "{ action: 'primary' | 'secondary' }", option: 'onAction' },
    { name: 'turn', type: '{ page: number }', option: 'onTurn' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      next: 'Turn to the next pages.',
      prev: 'Turn back.',
      act: 'Follow a button: pass "primary" or "secondary".',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-issue', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-issue-layout' }, [
      el('div', { 'data-slot': 'hero-issue-copy' }, [
        el('h1', {}, [text('state.heading')]),
        when('state.subheading', el('p', { 'data-slot': 'hero-issue-subheading' }, [text('state.subheading')])),
        el('div', { 'data-slot': 'hero-issue-actions' }, [
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': "controller.act('primary')" }, [text('state.primary')]),
          when('state.secondary', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'lg', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
        ]),
        when('state.note', el('p', { 'data-slot': 'hero-issue-note' }, [text('state.note')])),
      ]),
      el('div', { 'data-slot': 'hero-issue-stage' }, [
        el('div', { 'data-slot': 'hero-issue-book', role: 'group', ':aria-label': 'state.issue || state.masthead', ':data-side': 'state.side' }, [
          each('l', 'state.leaves', 'l.id', el('div', { 'data-slot': 'hero-issue-leaf', '--z': 'l.z', ':data-near': "l.near ? '' : undefined" }, [
            el('div', { 'data-slot': 'hero-issue-page', 'data-side': 'front', ':data-kind': 'l.front.kind' }, [
              when('l.front.image', el('img', { ':src': 'l.front.image', ':alt': 'l.front.alt', draggable: 'false', decoding: 'async' })),
              when("l.front.kind === 'cover'", el('p', { 'data-slot': 'hero-issue-masthead' }, [text('state.masthead')])),
              el('div', {}, [when('l.front.kicker', el('small', {}, [text('l.front.kicker')])), when('l.front.title', el('b', {}, [text('l.front.title')])), when('l.front.text', el('p', {}, [text('l.front.text')]))]),
            ]),
            el('div', { 'data-slot': 'hero-issue-page', 'data-side': 'back', ':data-kind': 'l.back.kind' }, [
              when('l.back.image', el('img', { ':src': 'l.back.image', ':alt': 'l.back.alt', draggable: 'false', decoding: 'async' })),
              when("l.back.kind === 'cover'", el('p', { 'data-slot': 'hero-issue-masthead' }, [text('state.masthead')])),
              el('div', {}, [when('l.back.kicker', el('small', {}, [text('l.back.kicker')])), when('l.back.title', el('b', {}, [text('l.back.title')])), when('l.back.text', el('p', {}, [text('l.back.text')]))]),
            ]),
          ])),
        ]),
        el('div', { 'data-slot': 'hero-issue-controls' }, [
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':disabled': 'state.first', '@click': 'controller.prev()' }, ['Back']),
          el('span', { role: 'status' }, [text('state.where')]),
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':disabled': 'state.last', '@click': 'controller.next()' }, ['Turn the page']),
        ]),
      ]),
    ]),
  ]),
  demo: { imports: ['issuePages'], props: { heading: "'Cities, told by the people awake in them'", subheading: "'A printed quarterly of long stories and photographs. Pull a page and look inside.'", primary: "'Subscribe'", note: "'Four issues a year. No adverts.'", masthead: "'Inkwell'", issue: "'Issue 24: Night shifts'", pages: 'issuePages' }, events: { action: '`Clicked ${e.action}`', turn: '`Page ${e.page}`' } },
})
