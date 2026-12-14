import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'LogViewer',
  slug: 'log-viewer',
  description: 'A log viewer that follows new lines as they stream in until you scroll up, filtered by level and search with the matches marked.',
  controller: { create: 'createLogViewer', from: '@uispace/core/log-viewer', types: ['LogLine'] },
  props: [
    { name: 'lines', type: 'LogLine[]', sync: 'setLines' },
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      filter: 'Show one level: pass "all", "info", "warn" or "error".',
      search: 'Filter the lines: pass the search text.',
      resume: 'Follow new lines again after scrolling up.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'log-viewer', ref: 'root' }, [
    el('header', { 'data-slot': 'log-viewer-head' }, [
      el('b', {}, [text('state.heading')]),
      el('div', { 'data-slot': 'log-viewer-levels', role: 'group', 'aria-label': 'Level' }, [
        each('v', 'state.levels', 'v.id', el('button', { type: 'button', ':data-level': 'v.id', ':aria-pressed': "v.on ? 'true' : 'false'", '@click': 'controller.filter(v.id)' }, [text('v.label')])),
      ]),
      el('input', { type: 'search', 'data-slot': 'log-viewer-search', placeholder: 'Search logs', 'aria-label': 'Search logs' }),
    ]),
    el('ol', { 'data-slot': 'log-viewer-lines', tabindex: '0', 'aria-live': 'polite' }, [
      each('ln', 'state.lines', 'ln.id', el('li', { 'data-slot': 'log-viewer-line', ':data-level': 'ln.level' }, [
        el('time', {}, [text('ln.time')]),
        el('span', { 'data-slot': 'log-viewer-level' }, [text('ln.level')]),
        el('span', {}, [text('ln.before'), el('mark', {}, [text('ln.hit')]), text('ln.after')]),
      ])),
    ]),
    when('state.none', el('p', { 'data-slot': 'log-viewer-empty' }, ['No lines match.'])),
    when('state.paused', el('button', { type: 'button', 'data-slot': 'log-viewer-resume', '@click': 'controller.resume()' }, ['↓ Follow new lines'])),
  ]),
  demo: { imports: ['logLines', 'moreLog'], state: { lines: 'logLines' }, props: { lines: 'lines', heading: "'build · uispace-site'" }, controls: [{ label: 'Stream a line', set: ['lines', 'moreLog(lines)'] }] },
})
