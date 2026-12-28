// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GradientEditor } from '@registry/angular/gradient-editor'
import { useLog } from '../../components/angular/log'
import { duskGradient, wheelGradient } from '../items'

@Component({
  selector: 'demo-gradient-editor--conic',
  imports: [GradientEditor],
  template: `
    <us-gradient-editor [value]="wheelGradient" [label]="'Wheel'" (change)="onChange($event)"></us-gradient-editor>
  `,
})
export class Example {
  protected readonly duskGradient = duskGradient
  protected readonly wheelGradient = wheelGradient
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(e.css)
  }
}
