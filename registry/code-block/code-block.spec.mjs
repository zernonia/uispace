import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'CodeBlock',
  slug: 'code-block',
  description: 'Code with a file name, line numbers, highlighted lines and a copy button; long blocks fold with Show more.',
  controller: { create: 'createCodeBlock', from: '@uispace/core/code-block', types: [] },
  props: [
    { name: 'code', type: 'string', sync: 'setCode' },
    { name: 'filename', type: 'string', sync: 'setFilename', optional: true },
    { name: 'highlight', type: 'string', sync: 'setHighlight', optional: true },
  ],
  events: [{ name: 'copied', type: '{ code: string }', option: 'onCopy' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggleExpand: 'Unfold a long block, or fold it again.',
      copy: 'Copy the code to the clipboard.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'code-block', ref: 'root', ':data-clipped': "state.clipped ? '' : undefined" }, [
    el('figcaption', { 'data-slot': 'code-block-head' }, [
      el('span', { 'data-slot': 'code-block-name' }, [text('state.filename')]),
      el('button', { type: 'button', 'data-slot': 'code-block-copy', ':aria-label': "state.copied ? 'Copied' : 'Copy code'", ':data-copied': "state.copied ? '' : undefined", '@click': 'controller.copy()' }, [
        el('span', { 'data-slot': 'clipboard-icon', 'aria-hidden': 'true' }),
      ]),
    ]),
    el('pre', { 'data-slot': 'code-block-pre', tabindex: '0' }, [
      el('code', {}, [
        each('line', 'state.lines', 'line.n',
          el('span', { 'data-slot': 'code-block-line', ':data-marked': "line.marked ? '' : undefined" }, [
            el('span', { 'data-slot': 'code-block-number', 'aria-hidden': 'true' }, [text('line.n')]),
            el('span', { 'data-slot': 'code-block-text' }, [text('line.text')]),
          ])),
      ]),
    ]),
    when('state.long', el('button', { type: 'button', 'data-slot': 'code-block-more', '@click': 'controller.toggleExpand()' }, [text("state.expanded ? 'Show less' : 'Show more'")])),
  ]),
  demo: { imports: ['codeSample'], props: { code: 'codeSample', filename: "'Trips.tsx'", highlight: "'6-9'" }, events: { copied: "'Copied the code'" } },
})
