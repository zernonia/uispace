// Generated from registry/support-chat/support-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Support chat: who is online, the conversation, and quick replies that send themselves.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function SupportChat(props: SupportChatProps) {
  const controller = createSupportChat({
    heading: props.heading,
    subheading: props.subheading,
    messages: props.messages,
    agents: props.agents,
    quick: props.quick,
    answers: props.answers,
    onSend: (event) => props.onSend?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.messages, (value) => controller.setMessages(value))
  createEffect(() => props.agents, (value) => controller.setAgents(value))
  createEffect(() => props.quick, (value) => controller.setQuick(value))
  createEffect(() => props.answers, (value) => controller.setAnswers(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'support-chat', controller: controller, agent: {'actions':{'send':'Send a message to support: pass the text.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="support-chat" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="support-chat-card">
        <header>
          <AvatarStack items={state().agents} max={3} />
          <div><b>Support</b><small>{state().reply}</small></div>
          <Status status="online" label="Online" />
        </header>
        <Chat messages={state().messages} typing={state().typing} onSend={($event) => controller.send($event.text)} />
        <div data-slot="support-chat-quick">
          <For each={state().quick} keyed={(x: any) => x.id}>
            {(x$: () => any) => (
              <button type="button" onClick={() => controller.send(x$().q)}>{x$().q}</button>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
