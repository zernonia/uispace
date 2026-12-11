// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ColorPalette } from '@registry/angular/color-palette'
import { useLog } from '../../components/angular/log'
import { palette, paletteGraphite } from '../items'

@Component({
  selector: 'demo-color-palette--graphite',
  imports: [ColorPalette],
  template: `
    <uv-color-palette [colors]="paletteGraphite" [heading]="'Graphite'" (copy)="onCopy($event)"></uv-color-palette>
  `,
})
export class Example {
  protected readonly palette = palette
  protected readonly paletteGraphite = paletteGraphite
  protected readonly log = useLog()
  protected onCopy(e: any) {
    this.log(`Copied ${e.value}`)
  }
}
