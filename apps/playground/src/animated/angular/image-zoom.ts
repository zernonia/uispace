// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ImageZoom } from '@registry/angular/image-zoom'
import { zoomImage } from '../items'

@Component({
  selector: 'demo-image-zoom',
  imports: [ImageZoom],
  template: `
    <uv-image-zoom [src]="zoomImage" [alt]="'A gradient poster with fine print'"></uv-image-zoom>
  `,
})
export class Example {
  protected readonly zoomImage = zoomImage
}
