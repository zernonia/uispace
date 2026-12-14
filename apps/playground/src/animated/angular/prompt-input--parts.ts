// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PromptInputParts } from '@registry/angular/prompt-input-parts'
import { useLog } from '../../components/angular/log'
import { promptModels } from '../items'

@Component({
  selector: 'demo-prompt-input--parts',
  imports: [PromptInputParts],
  template: `
    <us-prompt-input-root [models]="promptModels" (send)="onSend($event)" (stop)="onStop($event)">
      <us-prompt-input-toolbar>
        <us-prompt-input-model-select></us-prompt-input-model-select>
      </us-prompt-input-toolbar>
      <us-prompt-input-attachments></us-prompt-input-attachments>
      <us-prompt-input-textarea></us-prompt-input-textarea>
      <us-prompt-input-toolbar>
        <us-prompt-input-attach></us-prompt-input-attach>
        <us-prompt-input-submit></us-prompt-input-submit>
      </us-prompt-input-toolbar>
    </us-prompt-input-root>
  `,
})
export class Example {
  protected readonly promptModels = promptModels
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.log(`Sent “${e.text}” to ${e.model}`)
  }
  protected onStop(e: any) {
    this.log('Stopped')
  }
}
