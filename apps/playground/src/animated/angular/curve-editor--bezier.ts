// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CurveEditor } from '@registry/angular/curve-editor'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-curve-editor--bezier',
  imports: [CurveEditor],
  template: `
    <us-curve-editor [mode]="'bezier'" [duration]="480" [label]="'Menu opens'" [bezier]="[0.34, 1.56, 0.64, 1]" (change)="onChange($event)"></us-curve-editor>
  `,
})
export class Example {
  protected readonly Math = Math
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(e.mode === 'spring' ? `${e.duration}ms, ${Math.round(e.bounce * 100)}% bounce` : e.css)
  }
}
