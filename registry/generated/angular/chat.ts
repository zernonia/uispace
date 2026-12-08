// Generated from registry/chat/chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Message bubbles grouped by sender, a typing indicator, and new messages that spring in from their side.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createChat, type ChatMessage } from '@uiverse/core/chat'

@Component({
  selector: 'uv-chat',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="chat">
      <div data-slot="chat-list" role="log" aria-live="polite">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="chat"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
