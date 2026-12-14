import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'CommitList',
  slug: 'commit-list',
  description: 'Commits grouped by day on a branch line, each with its check status, a copyable short hash and a body that unfolds.',
  controller: { create: 'createCommitList', from: '@uispace/core/commit-list', types: ['Commit'] },
  props: [
    { name: 'commits', type: 'Commit[]', sync: 'setCommits' },
    { name: 'branch', type: 'string', sync: 'setBranch', optional: true },
  ],
  events: [{ name: 'copy', type: '{ sha: string }', option: 'onCopy' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Unfold or fold a commit’s body: pass its id.',
      copy: 'Copy a commit’s hash: pass the hash.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'commit-list', ref: 'root' }, [
    el('header', { 'data-slot': 'commit-list-head' }, [el('span', { 'data-slot': 'commit-list-branch' }, [text('state.branch')]), el('small', {}, [text('state.count')])]),
    each('d', 'state.days', 'd.id', el('div', { 'data-slot': 'commit-list-day' }, [
      el('h3', {}, ['Commits on ', text('d.label')]),
      el('ol', {}, [
        each('c', 'd.commits', 'c.id', el('li', { 'data-slot': 'commit-list-commit', ':data-checks': 'c.checks', '--i': 'c.i' }, [
          el('div', { 'data-slot': 'commit-list-main' }, [
            el('p', { 'data-slot': 'commit-list-message' }, [
              text('c.message'),
              when('c.hasBody', el('button', { type: 'button', 'data-slot': 'commit-list-more', ':aria-expanded': "c.open ? 'true' : 'false'", 'aria-label': 'Show the message', '@click': 'controller.toggle(c.id)' }, ['…'])),
            ]),
            when('c.open', el('pre', { 'data-slot': 'commit-list-body' }, [text('c.body')])),
            el('p', { 'data-slot': 'commit-list-meta' }, [el('span', { 'data-slot': 'commit-list-avatar', 'aria-hidden': 'true' }, [when('c.avatar', el('img', { 'data-slot': 'commit-list-photo', ':src': 'c.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('c.initials')]), el('b', {}, [text('c.author')]), ' committed ', text('c.time')]),
          ]),
          el('span', { 'data-slot': 'commit-list-checks', ':aria-label': 'c.checksText', role: 'img' }),
          el('button', { type: 'button', 'data-slot': 'commit-list-sha', ':data-copied': "c.copied ? '' : undefined", ':aria-label': "c.copyLabel + ', copy SHA ' + c.sha", '@click': 'controller.copy(c.sha)' }, [text('c.copyLabel')]),
        ])),
      ]),
    ])),
  ]),
  demo: { imports: ['commits'], props: { commits: 'commits' }, events: { copy: '`Copied ${e.sha.slice(0, 7)}`' } },
})
