// Generated from registry/chat/chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Message bubbles grouped by sender, a typing indicator, and new messages that spring in from their side.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createChat, type ChatMessage } from '@uispace/core/chat'

@Component({
  selector: 'us-chat',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="chat" data-us [attr.class]="hostClass()">
      <div data-slot="chat-list" role="log" aria-live="polite" aria-label="Messages" tabindex="0">
        @for (row of state().rows; track row.id) {
          <div data-slot="chat-message" [attr.data-from]="row.from" [attr.data-first]="row.first ? '' : undefined" [attr.data-last]="row.last ? '' : undefined">
            <span data-slot="chat-bubble">{{ row.text }}</span>
            @if (row.last && row.time) {
              <span data-slot="chat-time">{{ row.time ?? '' }}</span>
            }
          </div>
        }
        @if (state().typing) {
          <div data-slot="chat-message" data-from="them" data-first data-last>
            <span data-slot="chat-typing" role="img" aria-label="Typing"><i></i><i></i><i></i></span>
          </div>
        }
      </div>
      <form data-slot="chat-form">
        <input data-slot="chat-input" placeholder="Message…" aria-label="Message" autocomplete="off" />
        <button type="submit" data-slot="chat-send" aria-label="Send">↑</button>
      </form>
    </div>
  `,
})
export class Chat {
  readonly messages = input.required<ChatMessage[]>()
  readonly typing = input<boolean>()
  readonly send = output<{ text: string }>()
  /** The class on <us-chat>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createChat({
    messages: [] as ChatMessage[],
    typing: undefined,
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setMessages(this.messages()))
    effect(() => this.controller.setTyping(this.typing()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="chat"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'chat', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
