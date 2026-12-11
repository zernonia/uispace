// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PhotoCropper } from '@registry/angular/photo-cropper'
import { useLog } from '../../components/angular/log'
import { cropAspects } from '../items'

@Component({
  selector: 'demo-photo-cropper',
  imports: [PhotoCropper],
  template: `
    <div class="demo-scene scene-canvas">
      <uv-photo-cropper [image]="'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1600&q=75'" [alt]="'Mount Fuji behind the Chureito pagoda'" [aspect]="4 / 3" [aspects]="cropAspects" (cropChange)="onCropChange($event)"></uv-photo-cropper>
    </div>
  `,
})
export class Example {
  protected readonly cropAspects = cropAspects
  protected readonly log = useLog()
  protected onCropChange(e: any) {
    this.log(`Crop ${e.pixels.width} × ${e.pixels.height} at ${e.pixels.x}, ${e.pixels.y}`)
  }
}
