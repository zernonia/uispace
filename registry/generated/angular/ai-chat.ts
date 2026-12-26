// Generated from registry/ai-chat/ai-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// An assistant chat: send a message and it answers after a moment of typing, with its sources listed beside the conversation.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAiChat, type ChatMessage, type Source } from '@uispace/core/blocks/ai-chat'
import { Chat } from './chat'
import { Sources } from './sources'

@Component({
  selector: 'us-ai-chat',
  imports: [Chat, Sources],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="ai-chat" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="ai-chat-grid">
        <us-chat [messages]="state().messages" [typing]="state().typing" (send)="controller.send($event.text)"></us-chat>
        <article data-slot="block-panel" data-panel="sources">
          <header data-slot="block-panel-head">
            <h3>Sources</h3>
            <span data-slot="block-note">{{ state().count }}</span>
          </header>
          <us-sources [items]="state().sources" [open]="true"></us-sources>
        </article>
      </div>
    </section>
  `,
})
export class AiChat {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly messages = input.required<ChatMessage[]>()
  readonly replies = input<string[]>()
  readonly sources = input<Source[]>()
  readonly send = output<{ text: string }>()
  /** The class on <us-ai-chat>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAiChat({
    heading: undefined,
    subheading: undefined,
    messages: [] as ChatMessage[],
    replies: undefined,
    sources: undefined,
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setMessages(this.messages()))
    effect(() => this.controller.setReplies(this.replies()))
    effect(() => this.controller.setSources(this.sources()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="ai-chat"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ai-chat', controller: this.controller, agent: {'actions':{'send':'Send a message to the assistant: pass the text.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
