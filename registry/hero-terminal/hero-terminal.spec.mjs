import { defineComponent, el, text, when } from '../spec.mjs'

const svg = (children) => el('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'aria-hidden': 'true' }, children)

export default defineComponent({
  name: 'HeroTerminal',
  slug: 'hero-terminal',
  block: 'Hero',
  description: 'A hero with a terminal: the install command types itself out as the section comes into view, and a button copies it.',
  controller: { create: 'createHeroTerminal', from: '@uispace/core/blocks/hero-terminal', types: [] },
  props: [
    { name: 'badge', type: 'string', sync: 'setBadge', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    // The command shown in the terminal and copied by the button.
    { name: 'command', type: 'string', sync: 'setCommand' },
    // What the command prints when it is done.
    { name: 'output', type: 'string', sync: 'setOutput', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
  ],
  events: [
    { name: 'copy', type: '{ command: string }', option: 'onCopy' },
    { name: 'start', type: '{ command: string }', option: 'onStart' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      copy: 'Copy the install command.',
      start: 'Follow the Get started button.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-terminal', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-terminal-layout' }, [
      el('div', { 'data-slot': 'hero-terminal-copy' }, [
        when('state.badge', el('p', { 'data-slot': 'hero-terminal-badge' }, [text('state.badge')])),
        el('h1', {}, [text('state.title')]),
        el('p', { 'data-slot': 'hero-terminal-subtitle' }, [text('state.subtitle')]),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.start()' }, [text('state.primary')]),
      ]),
      el('div', { 'data-slot': 'hero-terminal-window' }, [
        el('div', { 'data-slot': 'hero-terminal-bar', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i'), el('span', {}, ['zsh'])]),
        el('div', { 'data-slot': 'hero-terminal-line' }, [
          el('span', { 'data-slot': 'hero-terminal-prompt', 'aria-hidden': 'true' }, ['$']),
          el('code', {}, [
            el('span', { 'aria-hidden': 'true' }, [text('state.typed')]),
            el('span', { 'data-slot': 'sr-only' }, [text('state.command')]),
            el('span', { 'data-slot': 'hero-terminal-caret', 'aria-hidden': 'true', ':data-done': "state.done ? '' : undefined" }),
          ]),
          el('button', { type: 'button', 'data-slot': 'hero-terminal-copy-button', ':data-copied': "state.copied ? '' : undefined", ':aria-label': "state.copied ? 'Copied' : 'Copy command'", '@click': 'controller.copy()' }, [
            svg([el('rect', { x: '9', y: '9', width: '13', height: '13', rx: '2' }), el('path', { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' })]),
            svg([el('path', { d: 'M20 6 9 17l-5-5' })]),
          ]),
        ]),
        when('state.done && state.output', el('p', { 'data-slot': 'hero-terminal-output', 'aria-hidden': 'true' }, ['✓ ', text('state.output')])),
        el('span', { 'data-slot': 'sr-only', role: 'status' }, [text("state.copied ? 'Copied to clipboard' : ''")]),
      ]),
    ]),
  ]),
  demo: { props: { badge: "'v1.0 is out'", title: "'Motion-first components for every framework'", subtitle: "'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.'", command: "'npx uispace add pricing-toggle'", output: "'Ready. Import the component and press save.'" }, events: { copy: '`Copied ${e.command}`', start: "'Get started'" } },
})
