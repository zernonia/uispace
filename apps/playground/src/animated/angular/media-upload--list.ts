// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { MediaUpload } from '@registry/angular/media-upload'
import { useLog } from '../../components/angular/log'
import { listingPhotos, pretendSend, paperFiles, shakySend } from '../items'

@Component({
  selector: 'demo-media-upload--list',
  imports: [MediaUpload],
  template: `
    <us-media-upload [files]="paperFiles" [send]="shakySend" [maxMb]="20" [shrinkTo]="2400" [prompt]="'Add the papers'" [layout]="'list'" [manual]="true" [hint]="'Photos, scans or PDFs'" (uploaded)="onUploaded($event)"></us-media-upload>
  `,
})
export class Example {
  protected readonly listingPhotos = listingPhotos
  protected readonly pretendSend = pretendSend
  protected readonly paperFiles = paperFiles
  protected readonly shakySend = shakySend
  protected readonly log = useLog()
  protected onUploaded(e: any) {
    this.log(`${e.file.name} is up`)
  }
}
