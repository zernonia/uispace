'use client'
// Generated from registry/support-chat/support-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Support chat: who is online, the conversation, and quick replies that send themselves.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createSupportChat, type ChatMessage, type Avatar } from '@uispace/core/blocks/support-chat'
import { AvatarStack } from './avatar-stack'
import { Status } from './status'
import { Chat } from './chat'

export interface SupportChatProps {
  heading?: string
  subheading?: string
  messages: ChatMessage[]
  agents: Avatar[]
  quick?: string[]
  answers?: Record<string, string>
  onSend?: (event: { text: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SupportChat(props: SupportChatProps) {
  const [controller] = useState(() => createSupportChat({ heading: props.heading, subheading: props.subheading, messages: props.messages, agents: props.agents, quick: props.quick, answers: props.answers }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSend: props.onSend })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setMessages(props.messages), [controller, props.messages])
  useEffect(() => controller.setAgents(props.agents), [controller, props.agents])
  useEffect(() => controller.setQuick(props.quick), [controller, props.quick])
  useEffect(() => controller.setAnswers(props.answers), [controller, props.answers])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'support-chat', controller: controller, agent: {'actions':{'send':'Send a message to support: pass the text.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="support-chat" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="support-chat-card">
        <header>
          <AvatarStack items={state.agents} max={3} />
          <div><b>Support</b><small>{state.reply}</small></div>
          <Status status="online" label="Online" />
        </header>
        <Chat messages={state.messages} typing={state.typing} onSend={($event) => controller.send($event.text)} />
        <div data-slot="support-chat-quick">
          {state.quick.map((x) => (
            <button key={x.id} type="button" onClick={() => controller.send(x.q)}>{x.q}</button>
          ))}
        </div>
      </div>
    </section>
  )
}
