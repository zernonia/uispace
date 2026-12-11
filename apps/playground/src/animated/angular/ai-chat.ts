// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AiChat } from '@registry/angular/ai-chat'
import { useLog } from '../../components/angular/log'
import { chatMessages, assistantReplies, sourceLinks } from '../items'

@Component({
  selector: 'demo-ai-chat',
  imports: [AiChat],
  template: `
    <uv-ai-chat [heading]="'Ask the assistant'" [subheading]="'It answers from your docs and cites them.'" [messages]="chatMessages" [replies]="assistantReplies" [sources]="sourceLinks" (send)="onSend($event)"></uv-ai-chat>
  `,
})
export class Example {
  protected readonly chatMessages = chatMessages
  protected readonly assistantReplies = assistantReplies
  protected readonly sourceLinks = sourceLinks
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.log(`Sent: ${e.text}`)
  }
}
