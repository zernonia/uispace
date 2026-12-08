// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { MiniCalendar } from '@registry/angular/mini-calendar'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-mini-calendar--locale',
  imports: [MiniCalendar],
  template: `
    <uv-mini-calendar [locale]="'ja'" (valueChange)="onValueChange($event)"></uv-mini-calendar>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Picked ${e.value}`)
  }
}
