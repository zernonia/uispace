import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Chat',
  slug: 'chat',
  description: 'Message bubbles grouped by sender, a typing indicator, and new messages that spring in from their side.',
  controller: { create: 'createChat', from: '@uispace/core/chat', types: ['ChatMessage'] },
  props: [
    { name: 'messages', type: 'ChatMessage[]', sync: 'setMessages' },
    { name: 'typing', type: 'boolean', sync: 'setTyping', optional: true },
  ],
  events: [{ name: 'send', type: '{ text: string }', option: 'onSend' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'chat', ref: 'root' }, [
    el('div', { 'data-slot': 'chat-list', role: 'log', 'aria-live': 'polite', 'aria-label': 'Messages', tabindex: '0' }, [
      each('row', 'state.rows', 'row.id',
        el('div', { 'data-slot': 'chat-message', ':data-from': 'row.from', ':data-first': "row.first ? '' : undefined", ':data-last': "row.last ? '' : undefined" }, [
          el('span', { 'data-slot': 'chat-bubble' }, [text('row.text')]),
          when('row.last && row.time', el('span', { 'data-slot': 'chat-time' }, [text("row.time ?? ''")])),
        ])),
      when('state.typing', el('div', { 'data-slot': 'chat-message', 'data-from': 'them', 'data-first': '', 'data-last': '' }, [
        el('span', { 'data-slot': 'chat-typing', role: 'img', 'aria-label': 'Typing' }, [el('i', {}), el('i', {}), el('i', {})]),
      ])),
    ]),
    el('form', { 'data-slot': 'chat-form' }, [
      el('input', { 'data-slot': 'chat-input', placeholder: 'Message…', 'aria-label': 'Message', autocomplete: 'off' }),
      el('button', { type: 'submit', 'data-slot': 'chat-send', 'aria-label': 'Send' }, ['↑']),
    ]),
  ]),
  demo: {
    imports: ['chatMessages', 'addReply', 'sayIn'],
    state: { messages: 'chatMessages', typing: 'true' },
    props: { messages: 'messages', typing: 'typing' },
    events: { send: '`You sent “${e.text}”`' },
    sets: { send: ['messages', 'sayIn(messages, e.text)'] },
    controls: [{ label: 'New message', set: ['messages', 'addReply(messages)'] }, { label: 'Typing', set: ['typing', '!typing'] }],
  },
})
