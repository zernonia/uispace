// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Editable } from '@registry/angular/editable'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-editable--empty',
  imports: [Editable],
  template: `
    <uv-editable [value]="''" [placeholder]="'Name this board'" (valueChange)="onValueChange($event)"></uv-editable>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Renamed to “${e.value}”`)
  }
}
