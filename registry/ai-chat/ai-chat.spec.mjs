import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Chat from '../chat/chat.spec.mjs'
import Sources from '../sources/sources.spec.mjs'

export default defineComponent({
  name: 'AiChat',
  slug: 'ai-chat',
  block: 'AI',
  description: 'An assistant chat: send a message and it answers after a moment of typing, with its sources listed beside the conversation.',
  controller: { create: 'createAiChat', from: '@uispace/core/blocks/ai-chat', types: ['ChatMessage', 'Source'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'messages', type: 'ChatMessage[]', sync: 'setMessages' },
    { name: 'replies', type: 'string[]', sync: 'setReplies', optional: true },
    { name: 'sources', type: 'Source[]', sync: 'setSources', optional: true },
  ],
  events: [
    { name: 'send', type: '{ text: string }', option: 'onSend' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      send: 'Send a message to the assistant: pass the text.',
    },
  },
  mount: 'root',
  template: section('ai-chat', [
    head(),
    el('div', { 'data-slot': 'ai-chat-grid' }, [
      use(Chat, { ':messages': 'state.messages', ':typing': 'state.typing', '@send': 'controller.send($event.text)' }),
      panel('sources', 'Sources', [use(Sources, { ':items': 'state.sources', ':open': 'true' })], { aside: el('span', { 'data-slot': 'block-note' }, [text('state.count')]) }),
    ]),
  ]),
  demo: { imports: ['chatMessages', 'assistantReplies', 'sourceLinks'], props: { heading: "'Ask the assistant'", subheading: "'It answers from your docs and cites them.'", messages: 'chatMessages', replies: 'assistantReplies', sources: 'sourceLinks' }, events: { send: '`Sent: ${e.text}`' } },
})
