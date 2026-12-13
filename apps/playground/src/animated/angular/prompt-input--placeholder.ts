// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PromptInput } from '@registry/angular/prompt-input'
import { useLog } from '../../components/angular/log'
import { promptModels } from '../items'

@Component({
  selector: 'demo-prompt-input--placeholder',
  imports: [PromptInput],
  template: `
    <div data-slot="stack">
      <us-prompt-input [models]="promptModels" [loading]="loading()" [placeholder]="'Describe the change you want…'" [model]="'haiku'" (send)="onSend($event)" (stop)="onStop($event)"></us-prompt-input>
      <div data-slot="controls"><button type="button" (click)="loading.set(!loading())">Toggle streaming</button></div>
    </div>
  `,
})
export class Example {
  protected readonly promptModels = promptModels
  protected readonly loading = signal(false)
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.log(`Sent “${e.text}” to ${e.model}`)
  }
  protected onStop(e: any) {
    this.log('Stopped')
  }
}
