// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { MediaUpload } from '@registry/angular/media-upload'
import { useLog } from '../../components/angular/log'
import { listingPhotos, pretendSend } from '../items'

@Component({
  selector: 'demo-media-upload',
  imports: [MediaUpload],
  template: `
    <us-media-upload [files]="listingPhotos" [send]="pretendSend" [accept]="'image/*,video/*,.pdf'" [maxMb]="20" [shrinkTo]="2400" [editable]="true" [prompt]="'Drop photos of the boat'" (uploaded)="onUploaded($event)"></us-media-upload>
  `,
})
export class Example {
  protected readonly listingPhotos = listingPhotos
  protected readonly pretendSend = pretendSend
  protected readonly log = useLog()
  protected onUploaded(e: any) {
    this.log(`${e.file.name} is up`)
  }
}
