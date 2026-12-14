import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import DiffViewer from '../diff-viewer/diff-viewer.spec.mjs'
import CommitList from '../commit-list/commit-list.spec.mjs'

export default defineComponent({
  name: 'DevReview',
  slug: 'dev-review',
  block: 'Developer',
  description: 'A code review: the diff, the commits in the change, and Approve or Request changes.',
  controller: { create: 'createDevReview', from: '@uispace/core/blocks/dev-review', types: ['Commit'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'original', type: 'string', sync: 'setOriginal' },
    { name: 'changed', type: 'string', sync: 'setChanged' },
    { name: 'file', type: 'string', sync: 'setFile', optional: true },
    { name: 'commits', type: 'Commit[]', sync: 'setCommits' },
  ],
  events: [
    { name: 'review', type: "{ verdict: 'approved' | 'changes' }", option: 'onReview' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      review: 'Give a verdict on the change: pass "approved" or "changes".',
    },
    // A person approves these first.
    confirm: { review: 'Give a verdict on the change.' },
  },
  mount: 'root',
  template: section('dev-review', [
    head(),
    el('div', { 'data-slot': 'dev-review-bar', ':data-verdict': 'state.verdict' }, [
      el('p', { 'aria-live': 'polite' }, [text('state.verdictText')]),
      el('div', { 'data-slot': 'block-actions' }, [
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', ':aria-pressed': "state.changes ? 'true' : 'false'", '@click': "controller.review('changes')" }, ['Request changes']),
        el('button', { type: 'button', 'data-slot': 'button', ':aria-pressed': "state.approved ? 'true' : 'false'", '@click': "controller.review('approved')" }, ['Approve']),
      ]),
    ]),
    el('div', { 'data-slot': 'dev-review-grid' }, [
      use(DiffViewer, { ':original': 'state.original', ':changed': 'state.changed', ':file': 'state.file' }),
      use(CommitList, { ':commits': 'state.commits' }),
    ]),
  ]),
  demo: { imports: ['diffBefore', 'diffAfter', 'commits'], props: { heading: "'Review: spring tuning'", subheading: "'Three commits from Maya, waiting on you.'", original: 'diffBefore', changed: 'diffAfter', file: "'core/src/physics.ts'", commits: 'commits' }, events: { review: '`Review: ${e.verdict}`' } },
})
