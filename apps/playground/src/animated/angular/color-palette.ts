// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ColorPalette } from '@registry/angular/color-palette'
import { useLog } from '../../components/angular/log'
import { palette } from '../items'

@Component({
  selector: 'demo-color-palette',
  imports: [ColorPalette],
  template: `
    <us-color-palette [colors]="palette" [heading]="'Tidepool'" (copy)="onCopy($event)"></us-color-palette>
  `,
})
export class Example {
  protected readonly palette = palette
  protected readonly log = useLog()
  protected onCopy(e: any) {
    this.log(`Copied ${e.value}`)
  }
}
