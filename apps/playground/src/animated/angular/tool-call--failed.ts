// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ToolCall } from '@registry/angular/tool-call'
import { useLog } from '../../components/angular/log'
import { toolInput, toolOutput, searchInput } from '../items'

@Component({
  selector: 'demo-tool-call--failed',
  imports: [ToolCall],
  template: `
    <us-tool-call [name]="'search_flights'" [status]="status()" [summary]="'Looks up flights and prices.'" [input]="searchInput" [output]="'The airline did not answer in 30 seconds.'" [duration]="30" (approve)="onApprove($event)" (deny)="onDeny($event)"></us-tool-call>
  `,
})
export class Example {
  protected readonly toolInput = toolInput
  protected readonly toolOutput = toolOutput
  protected readonly searchInput = searchInput
  protected readonly status = signal('failed')
  protected readonly log = useLog()
  protected onApprove(e: any) {
    this.status.set('running')
    this.log(`Allowed${e.always ? " from now on" : " once"}`)
  }
  protected onDeny(e: any) {
    this.status.set('denied')
    this.log(`Denied`)
  }
}
