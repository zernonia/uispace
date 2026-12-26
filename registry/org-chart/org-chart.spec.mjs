import { defineComponent, el, text, each, when } from '../spec.mjs'

const icon = (...d) => el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, d.map((x) => el('path', { d: x })))

export default defineComponent({
  name: 'OrgChart',
  slug: 'org-chart',
  description: 'Who reports to whom. Teams fold and unfold from the person who leads them; drag to look around, zoom, and walk it with the arrow keys.',
  controller: { create: 'createOrgChart', from: '@uispace/core/org-chart', types: ['OrgPerson'] },
  props: [
    // One flat list; `reportsTo` holds the id of the person above.
    { name: 'people', type: 'OrgPerson[]', sync: 'setPeople' },
    { name: 'picked', type: 'string', sync: 'setPicked', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'pick', type: '{ person: OrgPerson }', option: 'onPick' }],
  slots: [],
  agent: {
    actions: {
      find: 'Unfold down to a person and bring them to the middle: pass their id.',
      fold: 'Fold or unfold a person’s team: pass their id.',
      pick: 'Pick a person: pass their id.',
      zoom: 'Closer or further: pass 1 or -1.',
      fit: 'Show the whole chart.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'org-chart', ref: 'root', role: 'group', ':aria-label': 'state.label' }, [
    el('div', { 'data-slot': 'org-chart-view', ':data-grabbing': "state.grabbing ? '' : undefined" }, [
      el('div', { 'data-slot': 'org-chart-sheet', '--w': 'state.w', '--h': 'state.h' }, [
        el('svg', { 'data-slot': 'org-chart-lines', 'aria-hidden': 'true' }, [each('l', 'state.lines', 'l.id', el('path', { ':d': 'l.d', ':data-lit': "l.lit ? '' : undefined" }))]),
        each('c', 'state.cards', 'c.id', el('div', { 'data-slot': 'org-chart-card', ':data-id': 'c.id', ':data-picked': "c.picked ? '' : undefined", ':data-chain': "c.chain ? '' : undefined", '--c': 'c.color', '--x': 'c.x', '--y': 'c.y' }, [
          el('button', { type: 'button', 'data-slot': 'org-chart-press', ':aria-label': 'c.aria', ':aria-pressed': "c.picked ? 'true' : 'false'", '@click': 'controller.pick(c.id)' }, [
            when('c.image', el('img', { ':src': 'c.image', alt: '', draggable: 'false', decoding: 'async' }), el('i', {}, [text('c.initials')])),
            el('span', {}, [el('b', {}, [text('c.name')]), el('small', {}, [text('c.role')])]),
          ]),
          when('c.team', el('button', { type: 'button', 'data-slot': 'org-chart-fold', ':aria-label': 'c.foldLabel', ':aria-expanded': "c.open ? 'true' : 'false'", '@click': 'controller.fold(c.id)' }, [el('span', {}, [text('c.count')]), icon('m4.5 6.5 3.500 3.500 3.500-3.500')])),
        ])),
      ]),
    ]),
    el('div', { 'data-slot': 'org-chart-tools', role: 'toolbar', 'aria-label': 'Zoom' }, [
      el('button', { type: 'button', 'data-slot': 'org-chart-tool', 'aria-label': 'Further away', '@click': 'controller.zoom(-1)' }, [icon('M3.500 8h9')]),
      el('span', { 'data-slot': 'org-chart-percent', 'aria-live': 'polite' }, [text('state.percent')]),
      el('button', { type: 'button', 'data-slot': 'org-chart-tool', 'aria-label': 'Closer', '@click': 'controller.zoom(1)' }, [icon('M3.500 8h9', 'M8 3.500v9')]),
      el('button', { type: 'button', 'data-slot': 'org-chart-tool', 'aria-label': 'Show everyone', '@click': 'controller.fit()' }, [icon('M2.500 6V3.500a1 1 0 0 1 1-1H6', 'M10 2.500h2.500a1 1 0 0 1 1 1V6', 'M13.500 10v2.500a1 1 0 0 1-1 1H10', 'M6 13.500H3.500a1 1 0 0 1-1-1V10')]),
    ]),
  ]),
  demo: {
    imports: ['ferryCrew'],
    state: { who: "'noor'" },
    props: { people: 'ferryCrew', picked: 'who', label: "'Halden Ferries'" },
    sets: { pick: ['who', 'e.person.id'] },
    events: { pick: '`${e.person.name}, ${e.person.role}`' },
    controls: [{ label: 'Find the cook', set: ['who', "'cook'"] }, { label: 'Find the captain', set: ['who', "'capt'"] }],
  },
})
