// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ToolCall } from '@registry/angular/tool-call'
import { useLog } from '../../components/angular/log'
import { toolInput, toolOutput } from '../items'

@Component({
  selector: 'demo-tool-call--once',
  imports: [ToolCall],
  template: `
    <div data-slot="stack">
      <us-tool-call [name]="'delete_branch'" [status]="status()" [summary]="'Deletes a branch on GitHub. This can’t be undone.'" [input]="({ branch: 'feature/old-login', commits: 3 })" [output]="toolOutput" [duration]="1.8" [allowAlways]="false" (approve)="onApprove($event)" (deny)="onDeny($event)"></us-tool-call>
      <div data-slot="controls"><button type="button" (click)="status.set('done')">Finish the run</button><button type="button" (click)="status.set('approval')">Ask again</button></div>
    </div>
  `,
})
export class Example {
  protected readonly toolInput = toolInput
  protected readonly toolOutput = toolOutput
  protected readonly status = signal('approval')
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
