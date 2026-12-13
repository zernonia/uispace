// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ImageZoom } from '@registry/angular/image-zoom'
import { zoomImage } from '../items'

@Component({
  selector: 'demo-image-zoom--gentle',
  imports: [ImageZoom],
  template: `
    <us-image-zoom [src]="zoomImage" [alt]="'Spices, baskets and dried flowers on a market stall'" [zoom]="1.5"></us-image-zoom>
  `,
})
export class Example {
  protected readonly zoomImage = zoomImage
}
