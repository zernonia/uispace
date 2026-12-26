// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ImageLens } from '@registry/angular/image-lens'
import { useLog } from '../../components/angular/log'
import { lensPhoto, lensLarge } from '../items'

@Component({
  selector: 'demo-image-lens',
  imports: [ImageLens],
  template: `
    <us-image-lens [src]="lensPhoto" [large]="lensLarge" [alt]="'A pair of red running shoes'" (zoomChange)="onZoomChange($event)"></us-image-lens>
  `,
})
export class Example {
  protected readonly lensPhoto = lensPhoto
  protected readonly lensLarge = lensLarge
  protected readonly log = useLog()
  protected onZoomChange(e: any) {
    this.log(`${e.zoom}× closer`)
  }
}
