// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GradientEditor } from '@registry/angular/gradient-editor'
import { useLog } from '../../components/angular/log'
import { duskGradient } from '../items'

@Component({
  selector: 'demo-gradient-editor',
  imports: [GradientEditor],
  template: `
    <us-gradient-editor [value]="duskGradient" [label]="'Dusk'" (change)="onChange($event)"></us-gradient-editor>
  `,
})
export class Example {
  protected readonly duskGradient = duskGradient
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(e.css)
  }
}
