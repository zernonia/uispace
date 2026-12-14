import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import AvatarStack from '../avatar-stack/avatar-stack.spec.mjs'
import Status from '../status/status.spec.mjs'
import Chat from '../chat/chat.spec.mjs'

export default defineComponent({
  name: 'SupportChat',
  slug: 'support-chat',
  block: 'Support',
  description: 'Support chat: who is online, the conversation, and quick replies that send themselves.',
  controller: { create: 'createSupportChat', from: '@uispace/core/blocks/support-chat', types: ['ChatMessage', 'Avatar'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'messages', type: 'ChatMessage[]', sync: 'setMessages' },
    { name: 'agents', type: 'Avatar[]', sync: 'setAgents' },
    { name: 'quick', type: 'string[]', sync: 'setQuick', optional: true },
    { name: 'answers', type: 'Record<string, string>', sync: 'setAnswers', optional: true },
  ],
  events: [
    { name: 'send', type: '{ text: string }', option: 'onSend' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      send: 'Send a message to support: pass the text.',
    },
  },
  mount: 'root',
  template: section('support-chat', [
    head(),
    el('div', { 'data-slot': 'support-chat-card' }, [
      el('header', {}, [use(AvatarStack, { ':items': 'state.agents', ':max': '3' }), el('div', {}, [el('b', {}, ['Support']), el('small', {}, [text('state.reply')])]), use(Status, { status: 'online', label: 'Online' })]),
      use(Chat, { ':messages': 'state.messages', ':typing': 'state.typing', '@send': 'controller.send($event.text)' }),
      el('div', { 'data-slot': 'support-chat-quick' }, [each('x', 'state.quick', 'x.id', el('button', { type: 'button', '@click': 'controller.send(x.q)' }, [text('x.q')]))]),
    ]),
  ]),
  demo: { imports: ['supportMessages', 'incidentResponders', 'supportQuick', 'supportAnswers'], props: { heading: "'We’re here to help'", subheading: "'Ask anything.'", messages: 'supportMessages', agents: 'incidentResponders', quick: 'supportQuick', answers: 'supportAnswers' }, events: { send: '`Sent: ${e.text}`' } },
})
