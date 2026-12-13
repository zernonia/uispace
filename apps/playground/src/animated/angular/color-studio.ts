// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ColorStudio } from '@registry/angular/color-studio'
import { useLog } from '../../components/angular/log'
import { studioColors } from '../items'

@Component({
  selector: 'demo-color-studio',
  imports: [ColorStudio],
  template: `
    <us-color-studio [heading]="'Colour studio'" [subheading]="'Bloom, shade, keep.'" [colors]="studioColors" (add)="onAdd($event)"></us-color-studio>
  `,
})
export class Example {
  protected readonly studioColors = studioColors
  protected readonly log = useLog()
  protected onAdd(e: any) {
    this.log(`Added ${e.value}`)
  }
}
