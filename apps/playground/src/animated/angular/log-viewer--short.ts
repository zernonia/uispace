// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { LogViewer } from '@registry/angular/log-viewer'
import { logLines, moreLog } from '../items'

@Component({
  selector: 'demo-log-viewer--short',
  imports: [LogViewer],
  template: `
    <div data-slot="stack">
      <us-log-viewer [lines]="lines()" [heading]="'deploy · api'"></us-log-viewer>
      <div data-slot="controls"><button type="button" (click)="lines.set(moreLog(lines()))">Stream a line</button></div>
    </div>
  `,
})
export class Example {
  protected readonly logLines = logLines
  protected readonly moreLog = moreLog
  protected readonly lines = signal(logLines.slice(0, 2))
}
