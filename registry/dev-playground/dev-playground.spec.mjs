import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import CodeBlock from '../code-block/code-block.spec.mjs'
import Terminal from '../terminal/terminal.spec.mjs'

export default defineComponent({
  name: 'DevPlayground',
  slug: 'dev-playground',
  block: 'Developer',
  description: 'A code playground: the file beside a terminal; Run plays the output into the terminal.',
  controller: { create: 'createDevPlayground', from: '@uispace/core/blocks/dev-playground', types: ['TerminalLine'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'code', type: 'string', sync: 'setCode' },
    { name: 'filename', type: 'string', sync: 'setFilename', optional: true },
    { name: 'output', type: 'TerminalLine[]', sync: 'setOutput' },
  ],
  events: [
    { name: 'run', type: '{ runs: number }', option: 'onRun' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      run: 'Run the code and play its output into the terminal.',
    },
  },
  mount: 'root',
  template: section('dev-playground', [
    head(),
    el('div', { 'data-slot': 'dev-playground-grid' }, [
      panel('code', 'Editor', [use(CodeBlock, { ':code': 'state.code', ':filename': 'state.filename' })], { aside: el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': 'state.running', '@click': 'controller.run()' }, [text('state.runLabel')]) }),
      panel('output', 'Output', [
        use(Terminal, { ':lines': 'state.lines', heading: 'zsh — playground' }),
        when('state.empty', el('p', { 'data-slot': 'block-note' }, ['Press Run to see the output.'])),
      ]),
    ]),
  ]),
  demo: { imports: ['codeSample', 'terminalLines'], props: { heading: "'Try it'", subheading: "'Edit nothing, press Run, watch it build.'", code: 'codeSample', filename: "'Trips.tsx'", output: 'terminalLines' }, events: { run: '`Run ${e.runs}`' } },
})
