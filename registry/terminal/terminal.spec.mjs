import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Terminal',
  slug: 'terminal',
  description: 'A terminal window that types out commands and prints their output line by line, with a blinking cursor.',
  controller: { create: 'createTerminal', from: '@uispace/core/terminal', types: ['TerminalLine'] },
  props: [
    { name: 'lines', type: 'TerminalLine[]', sync: 'setLines' },
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      replay: 'Play the terminal session again from the start.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'terminal', ref: 'root', ':data-done': "state.done ? '' : undefined" }, [
    el('div', { 'data-slot': 'terminal-bar' }, [
      el('span', { 'data-slot': 'terminal-dots', 'aria-hidden': 'true' }),
      el('span', { 'data-slot': 'terminal-title' }, [text('state.title')]),
      el('button', { type: 'button', 'data-slot': 'terminal-replay', 'aria-label': 'Replay', '@click': 'controller.replay()' }, ['↻']),
    ]),
    el('div', { 'data-slot': 'terminal-body', role: 'log', 'aria-live': 'polite' }, [
      each('row', 'state.rows', 'row.id',
        el('div', { 'data-slot': 'terminal-line', ':data-kind': 'row.kind', ':data-typing': "row.typing ? '' : undefined" }, [text('row.text')])),
      when('state.done', el('div', { 'data-slot': 'terminal-line', 'data-kind': 'command', 'data-typing': '' })),
    ]),
  ]),
  demo: { imports: ['terminalLines'], props: { lines: 'terminalLines', heading: "'zsh — uispace'" } },
})
