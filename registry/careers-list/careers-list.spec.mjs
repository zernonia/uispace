import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'CareersList',
  slug: 'careers-list',
  block: 'Careers',
  description: 'Open roles with team chips and a search that filter as you type, a count that follows, and rows whose arrow slides on hover.',
  controller: { create: 'createCareersList', from: '@uispace/core/blocks/careers-list', types: ['Job'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'jobs', type: 'Job[]', sync: 'setJobs' },
  ],
  events: [{ name: 'apply', type: '{ id: string }', option: 'onApply' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      team: 'Show one team’s roles: pass the team id from state.',
      apply: 'Start an application for a role: pass the role id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'careers-list', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]),
    el('div', { 'data-slot': 'careers-list-tools' }, [
      el('div', { 'data-slot': 'careers-list-teams', role: 'radiogroup', 'aria-label': 'Team' }, [
        each('t', 'state.teams', 't.id', el('button', { type: 'button', role: 'radio', ':aria-checked': "t.on ? 'true' : 'false'", '@click': 'controller.team(t.id)' }, [text('t.label'), el('small', {}, [text('t.n')])])),
      ]),
      el('label', { 'data-slot': 'careers-list-search' }, [el('span', { 'aria-hidden': 'true' }), el('input', { type: 'search', placeholder: 'Search roles', 'aria-label': 'Search roles' })]),
    ]),
    el('p', { 'data-slot': 'careers-list-count', 'aria-live': 'polite' }, [text('state.count')]),
    el('ul', { 'data-slot': 'careers-list-jobs' }, [
      each('j', 'state.jobs', 'j.id', el('li', { '--i': 'j.i' }, [
        el('button', { type: 'button', 'data-slot': 'careers-list-job', '@click': 'controller.apply(j.id)' }, [
          el('span', { 'data-slot': 'careers-list-title' }, [el('b', {}, [text('j.title')]), when('j.isNew', el('em', {}, ['New']))]),
          el('span', { 'data-slot': 'careers-list-team' }, [text('j.team')]),
          el('span', { 'data-slot': 'careers-list-where' }, [text('j.location'), ' · ', text('j.type')]),
          el('i', { 'aria-hidden': 'true' }),
        ]),
      ])),
    ]),
    when('state.empty', el('p', { 'data-slot': 'careers-list-empty' }, ['No roles match. Try another team or search.'])),
  ]),
  demo: { imports: ['jobs'], props: { heading: "'Build the motion layer of the web'", subheading: "'We are a small, remote-first team. Every role ships to production in the first week.'", jobs: 'jobs' }, events: { apply: '`Apply: ${e.id}`' } },
})
