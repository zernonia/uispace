// Generated from registry/support-chat/support-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Support chat: who is online, the conversation, and quick replies that send themselves.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSupportChat, type ChatMessage, type Avatar } from '@uispace/core/blocks/support-chat'
import { AvatarStack } from './avatar-stack'
import { Status } from './status'
import { Chat } from './chat'

@Component({
  selector: 'us-support-chat',
  imports: [AvatarStack, Status, Chat],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="support-chat" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="support-chat-card">
        <header>
          <us-avatar-stack [items]="state().agents" [max]="3"></us-avatar-stack>
          <div><b>Support</b><small>{{ state().reply }}</small></div>
          <us-status status="online" label="Online"></us-status>
        </header>
        <us-chat [messages]="state().messages" [typing]="state().typing" (send)="controller.send($event.text)"></us-chat>
        <div data-slot="support-chat-quick">
          @for (x of state().quick; track x.id) {
            <button type="button" (click)="controller.send(x.q)">{{ x.q }}</button>
          }
        </div>
      </div>
    </section>
  `,
})
export class SupportChat {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly messages = input.required<ChatMessage[]>()
  readonly agents = input.required<Avatar[]>()
  readonly quick = input<string[]>()
  readonly answers = input<Record<string, string>>()
  readonly send = output<{ text: string }>()
  /** The class on <us-support-chat>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSupportChat({
    heading: undefined,
    subheading: undefined,
    messages: [] as ChatMessage[],
    agents: [] as Avatar[],
    quick: undefined,
    answers: undefined,
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setMessages(this.messages()))
    effect(() => this.controller.setAgents(this.agents()))
    effect(() => this.controller.setQuick(this.quick()))
    effect(() => this.controller.setAnswers(this.answers()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="support-chat"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'support-chat', controller: this.controller, agent: {'actions':{'send':'Send a message to support: pass the text.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
