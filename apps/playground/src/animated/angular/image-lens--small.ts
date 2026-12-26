// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ImageLens } from '@registry/angular/image-lens'
import { useLog } from '../../components/angular/log'
import { lensPhoto, lensLarge, lensMap, lensMapLarge } from '../items'

@Component({
  selector: 'demo-image-lens--small',
  imports: [ImageLens],
  template: `
    <us-image-lens [src]="lensMap" [large]="lensMapLarge" [alt]="'City lights from orbit'" [size]="110" [zoom]="4" (zoomChange)="onZoomChange($event)"></us-image-lens>
  `,
})
export class Example {
  protected readonly lensPhoto = lensPhoto
  protected readonly lensLarge = lensLarge
  protected readonly lensMap = lensMap
  protected readonly lensMapLarge = lensMapLarge
  protected readonly log = useLog()
  protected onZoomChange(e: any) {
    this.log(`${e.zoom}× closer`)
  }
}
