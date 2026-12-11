// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SupportChat } from '@registry/angular/support-chat'
import { useLog } from '../../components/angular/log'
import { supportMessages, incidentResponders, supportQuick, supportAnswers } from '../items'

@Component({
  selector: 'demo-support-chat',
  imports: [SupportChat],
  template: `
    <uv-support-chat [heading]="'We’re here to help'" [subheading]="'Ask anything.'" [messages]="supportMessages" [agents]="incidentResponders" [quick]="supportQuick" [answers]="supportAnswers" (send)="onSend($event)"></uv-support-chat>
  `,
})
export class Example {
  protected readonly supportMessages = supportMessages
  protected readonly incidentResponders = incidentResponders
  protected readonly supportQuick = supportQuick
  protected readonly supportAnswers = supportAnswers
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.log(`Sent: ${e.text}`)
  }
}
