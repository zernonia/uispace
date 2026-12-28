// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MediaUpload } from '@registry/angular/media-upload'
import { useLog } from '../../components/angular/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, uploadInMalay, cameraOnly } from '../items'

@Component({
  selector: 'demo-media-upload--words',
  imports: [MediaUpload],
  template: `
    <us-media-upload [files]="wallPhotos.slice(0, 3)" [send]="pretendSend" [layout]="'grid'" [sources]="cameraOnly" [accept]="'image/*'" [maxMb]="50" [editable]="true" [words]="uploadInMalay" [locale]="'ms-MY'" (uploaded)="onUploaded($event)"></us-media-upload>
  `,
})
export class Example {
  protected readonly boatFiles = boatFiles
  protected readonly pretendSend = pretendSend
  protected readonly boatSources = boatSources
  protected readonly boatImages = boatImages
  protected readonly wallPhotos = wallPhotos
  protected readonly uploadInMalay = uploadInMalay
  protected readonly cameraOnly = cameraOnly
  protected readonly look = signal('cards')
  protected readonly log = useLog()
  protected onUploaded(e: any) {
    this.log(`${e.file.name} is up`)
  }
}
