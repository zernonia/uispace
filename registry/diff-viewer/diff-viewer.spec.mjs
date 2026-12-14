import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'DiffViewer',
  slug: 'diff-viewer',
  description: 'A code diff in one column or side by side: removed and added lines in red and green, long unchanged runs folded into a bar that opens in place.',
  controller: { create: 'createDiffViewer', from: '@uispace/core/diff-viewer', types: [] },
  props: [
    { name: 'original', type: 'string', sync: 'setOriginal' },
    { name: 'changed', type: 'string', sync: 'setChanged' },
    { name: 'file', type: 'string', sync: 'setFile', optional: true },
    { name: 'mode', type: "'unified' | 'split'", sync: 'setMode', optional: true },
    // Unchanged lines kept around each change before folding.
    { name: 'context', type: 'number', sync: 'setContext', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      unfold: 'Open a folded run of unchanged lines: pass its index.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'diff-viewer', ref: 'root', ':data-mode': "state.split ? 'split' : 'unified'" }, [
    el('header', { 'data-slot': 'diff-viewer-head' }, [
      el('b', {}, [text('state.file')]),
      el('span', { 'data-slot': 'diff-viewer-stats' }, [el('ins', {}, [text('state.added')]), el('del', {}, [text('state.removed')])]),
      el('div', { 'data-slot': 'diff-viewer-modes', role: 'group', 'aria-label': 'Layout' }, [
        el('button', { type: 'button', ':aria-pressed': "state.unified ? 'true' : 'false'", '@click': "controller.setModeTo('unified')" }, ['Unified']),
        el('button', { type: 'button', ':aria-pressed': "state.split ? 'true' : 'false'", '@click': "controller.setModeTo('split')" }, ['Split']),
      ]),
    ]),
    el('div', { 'data-slot': 'diff-viewer-body', role: 'region', 'aria-label': 'Changes', tabindex: '0' }, [
      each('r', 'state.rows', 'r.id', el('div', { 'data-slot': 'diff-viewer-line' }, [when('r.fold',
        el('button', { type: 'button', 'data-slot': 'diff-viewer-fold', '@click': 'controller.unfold(r.at)' }, [text('r.text')]),
        when('state.split',
          el('div', { 'data-slot': 'diff-viewer-row', 'data-split': '' }, [
            el('span', { 'data-slot': 'diff-viewer-num' }, [text('r.a')]),
            el('code', { ':data-kind': 'r.leftKind' }, [text('r.left')]),
            el('span', { 'data-slot': 'diff-viewer-num' }, [text('r.b')]),
            el('code', { ':data-kind': 'r.rightKind' }, [text('r.right')]),
          ]),
          el('div', { 'data-slot': 'diff-viewer-row', ':data-kind': 'r.kind' }, [
            el('span', { 'data-slot': 'diff-viewer-num' }, [text('r.a')]),
            el('span', { 'data-slot': 'diff-viewer-num' }, [text('r.b')]),
            el('span', { 'data-slot': 'diff-viewer-sign', 'aria-hidden': 'true' }, [text('r.sign')]),
            el('code', {}, [text('r.text')]),
          ])))])),
    ]),
  ]),
  demo: { imports: ['diffBefore', 'diffAfter'], props: { original: 'diffBefore', changed: 'diffAfter', file: "'src/spring.ts'" } },
})
