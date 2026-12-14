import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import RadarChart from '../radar-chart/radar-chart.spec.mjs'

export default defineComponent({
  name: 'TeamSkills',
  slug: 'team-skills',
  block: 'Team',
  description: 'Team skills: pick a person and the radar compares them with the team average.',
  controller: { create: 'createTeamSkills', from: '@uispace/core/blocks/team-skills', types: ['SkillPerson'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'people', type: 'SkillPerson[]', sync: 'setPeople' },
    { name: 'skills', type: 'string[]', sync: 'setSkills' },
    { name: 'person', type: 'string', sync: 'setPerson', optional: true },
  ],
  events: [
    { name: 'pick', type: '{ id: string }', option: 'onPick' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Compare one person with the team: pass their id.',
    },
  },
  mount: 'root',
  template: section('team-skills', [
    head(),
    el('div', { 'data-slot': 'team-skills-grid' }, [
      el('ul', { 'data-slot': 'team-skills-people' }, [
        each('x', 'state.list', 'x.id', el('li', {}, [el('button', { type: 'button', ':aria-pressed': "x.on ? 'true' : 'false'", '@click': 'controller.pick(x.id)' }, [
          el('span', { 'data-slot': 'social-post-avatar', 'aria-hidden': 'true' }, [when('x.avatar', el('img', { ':src': 'x.avatar', alt: '', decoding: 'async' })), text('x.initials')]),
          el('span', {}, [el('b', {}, [text('x.name')]), el('small', {}, [text('x.role')])]),
        ])])),
      ]),
      panel('radar', text('state.name'), [use(RadarChart, { ':series': 'state.series', ':data': 'state.rows', ':max': '100' }), el('p', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.best')])], { aside: el('span', { 'data-slot': 'block-note' }, [text('state.role')]) }),
    ]),
  ]),
  demo: { imports: ['skillPeople', 'skillNames'], props: { heading: "'What the team is good at'", subheading: "'Pick someone to compare them with the average.'", people: 'skillPeople', skills: 'skillNames' }, events: { pick: '`Picked ${e.id}`' } },
})
