// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DevPlayground } from '@registry/angular/dev-playground'
import { useLog } from '../../components/angular/log'
import { codeSample, terminalLines } from '../items'

@Component({
  selector: 'demo-dev-playground',
  imports: [DevPlayground],
  template: `
    <us-dev-playground [heading]="'Try it'" [subheading]="'Edit nothing, press Run, watch it build.'" [code]="codeSample" [filename]="'Trips.tsx'" [output]="terminalLines" (run)="onRun($event)"></us-dev-playground>
  `,
})
export class Example {
  protected readonly codeSample = codeSample
  protected readonly terminalLines = terminalLines
  protected readonly log = useLog()
  protected onRun(e: any) {
    this.log(`Run ${e.runs}`)
  }
}
