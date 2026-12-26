// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { MentionInput } from '@registry/angular/mention-input'
import { useLog } from '../../components/angular/log'
import { mentionTriggers, mentionDraft } from '../items'

@Component({
  selector: 'demo-mention-input',
  imports: [MentionInput],
  template: `
    <us-mention-input [triggers]="mentionTriggers" [value]="mentionDraft" [placeholder]="'Write an update… @ for people, / for actions'" [label]="'Update'" (valueChange)="onValueChange($event)"></us-mention-input>
  `,
})
export class Example {
  protected readonly mentionTriggers = mentionTriggers
  protected readonly mentionDraft = mentionDraft
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`${e.mentions.length} mentioned: ${e.mentions.map((m) => m.label).join(", ")}`)
  }
}
