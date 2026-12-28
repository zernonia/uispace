// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MediaUpload } from '@registry/angular/media-upload'
import { useLog } from '../../components/angular/log'
import { boatFiles, pretendSend, boatSources, boatImages, squareImages } from '../items'

@Component({
  selector: 'demo-media-upload--one',
  imports: [MediaUpload],
  template: `
    <us-media-upload [send]="pretendSend" [layout]="'cards'" [accept]="'image/*'" [images]="squareImages" [editable]="true" [prompt]="'Drop a cover photo'" [columns]="1" [maxFiles]="1" [hint]="'It is cut to a square and made small'" (uploaded)="onUploaded($event)"></us-media-upload>
  `,
})
export class Example {
  protected readonly boatFiles = boatFiles
  protected readonly pretendSend = pretendSend
  protected readonly boatSources = boatSources
  protected readonly boatImages = boatImages
  protected readonly squareImages = squareImages
  protected readonly look = signal('cards')
  protected readonly log = useLog()
  protected onUploaded(e: any) {
    this.log(`${e.file.name} is up`)
  }
}
