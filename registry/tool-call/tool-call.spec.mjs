import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ToolCall',
  slug: 'tool-call',
  description: 'What an agent wants to run, with its inputs, and a clear Allow or Deny. Once it runs it folds to one line you can open for the result.',
  controller: { create: 'createToolCall', from: '@uispace/core/tool-call', types: ['ToolCallStatus'] },
  props: [
    { name: 'name', type: 'string', sync: 'setName' },
    { name: 'status', type: 'ToolCallStatus', sync: 'setStatus' },
    // One line on what it does, in words.
    { name: 'summary', type: 'string', sync: 'setSummary', optional: true },
    { name: 'input', type: 'Record<string, unknown>', sync: 'setInput', optional: true },
    { name: 'output', type: 'string', sync: 'setOutput', optional: true },
    // Seconds it took.
    { name: 'duration', type: 'number', sync: 'setDuration', optional: true },
    { name: 'allowAlways', type: 'boolean', sync: 'setAllowAlways', optional: true },
  ],
  events: [
    { name: 'approve', type: '{ always: boolean }', option: 'onApprove' },
    { name: 'deny', type: 'object', option: 'onDeny' },
  ],
  slots: [],
  agent: {
    actions: { toggle: 'Open or fold the details.', approve: 'Let the tool run.', deny: 'Refuse to let it run.' },
    confirm: { approve: 'Let this tool run?' },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'tool-call', ref: 'root', ':data-status': 'state.status', ':data-open': "state.open ? '' : undefined" }, [
    el('button', { type: 'button', 'data-slot': 'tool-call-head', ':aria-expanded': "state.open ? 'true' : 'false'", '@click': 'controller.toggle()' }, [
      el('span', { 'data-slot': 'tool-call-mark', 'aria-hidden': 'true' }),
      el('code', {}, [text('state.name')]),
      el('span', { 'data-slot': 'tool-call-word' }, [text('state.word')]),
      when('state.time', el('small', {}, [text('state.time')])),
      el('i', { 'data-slot': 'tool-call-caret', 'aria-hidden': 'true' }),
    ]),
    el('div', { 'data-slot': 'tool-call-panel', ':inert': 'state.open ? undefined : true' }, [
      el('div', { 'data-slot': 'tool-call-body' }, [
        when('state.summary', el('p', {}, [text('state.summary')])),
        el('dl', { 'data-slot': 'tool-call-input' }, [
          each('r', 'state.rows', 'r.key', el('div', {}, [el('dt', {}, [text('r.key')]), el('dd', {}, [text('r.value')])])),
        ]),
        when('state.output', el('pre', { 'data-slot': 'tool-call-output', tabindex: '0', 'aria-label': 'Result' }, [text('state.output')])),
      ]),
    ]),
    el('div', { 'data-slot': 'tool-call-ask', ':data-show': "state.ask ? '' : undefined", ':inert': 'state.ask ? undefined : true' }, [
      el('div', {}, [
        el('button', { type: 'button', 'data-slot': 'tool-call-allow', '@click': 'controller.approve(false)' }, ['Allow once']),
        when('state.always', el('button', { type: 'button', 'data-slot': 'tool-call-always', '@click': 'controller.approve(true)' }, ['Always allow'])),
        el('button', { type: 'button', 'data-slot': 'tool-call-deny', '@click': 'controller.deny()' }, ['Deny']),
      ]),
    ]),
  ]),
  demo: {
    imports: ['toolInput', 'toolOutput'],
    state: { status: "'approval'" },
    props: { name: "'send_invoice'", status: 'status', summary: "'Emails an invoice to a customer and records it as sent.'", input: 'toolInput', output: 'toolOutput', duration: '1.8' },
    sets: { approve: ['status', "'running'"], deny: ['status', "'denied'"] },
    events: { approve: '`Allowed${e.always ? " from now on" : " once"}`', deny: '`Denied`' },
    controls: [
      { label: 'Finish the run', set: ['status', "'done'"] },
      { label: 'Ask again', set: ['status', "'approval'"] },
    ],
  },
})
