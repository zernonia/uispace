// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MediaUpload } from '@registry/angular/media-upload'
import { useLog } from '../../components/angular/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, cameraOnly, listingLimits } from '../items'

@Component({
  selector: 'demo-media-upload--wall',
  imports: [MediaUpload],
  template: `
    <us-media-upload [files]="wallPhotos" [send]="pretendSend" [layout]="'grid'" [sources]="cameraOnly" [accept]="'image/*'" [editable]="true" [prompt]="'Drop your photos'" [mediaHeight]="'auto'" [columns]="3" [limits]="listingLimits" [hint]="'At least 400 pixels a side'" (uploaded)="onUploaded($event)"></us-media-upload>
  `,
})
export class Example {
  protected readonly boatFiles = boatFiles
  protected readonly pretendSend = pretendSend
  protected readonly boatSources = boatSources
  protected readonly boatImages = boatImages
  protected readonly wallPhotos = wallPhotos
  protected readonly cameraOnly = cameraOnly
  protected readonly listingLimits = listingLimits
  protected readonly look = signal('cards')
  protected readonly log = useLog()
  protected onUploaded(e: any) {
    this.log(`${e.file.name} is up`)
  }
}
