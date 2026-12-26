// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ScheduleEditor } from '@registry/angular/schedule-editor'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-schedule-editor',
  imports: [ScheduleEditor],
  template: `
    <div data-slot="stack">
      <us-schedule-editor [value]="rule()" [label]="'Send the report'" [from]="'2027-03-09T10:00'" (valueChange)="onValueChange($event)"></us-schedule-editor>
      <div data-slot="controls"><button type="button" (click)="rule.set('30 18 * * 5')">Read “30 18 * * 5”</button></div>
    </div>
  `,
})
export class Example {
  protected readonly rule = signal('0 9 * * 1-5')
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.rule.set(e.value)
    this.log(`${e.text}`)
  }
}
