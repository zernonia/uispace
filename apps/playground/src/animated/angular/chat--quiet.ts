// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Chat } from '@registry/angular/chat'
import { useLog } from '../../components/angular/log'
import { chatMessages, addReply, sayIn } from '../items'

@Component({
  selector: 'demo-chat--quiet',
  imports: [Chat],
  template: `
    <div data-slot="stack">
      <us-chat [messages]="messages()" [typing]="typing()" (send)="onSend($event)"></us-chat>
      <div data-slot="controls"><button type="button" (click)="messages.set(addReply(messages()))">New message</button><button type="button" (click)="typing.set(!typing())">Typing</button></div>
    </div>
  `,
})
export class Example {
  protected readonly chatMessages = chatMessages
  protected readonly addReply = addReply
  protected readonly sayIn = sayIn
  protected readonly messages = signal(chatMessages)
  protected readonly typing = signal(false)
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.messages.set(sayIn(this.messages(), e.text))
    this.log(`You sent “${e.text}”`)
  }
}
