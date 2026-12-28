// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MediaUpload } from '@registry/angular/media-upload'
import { useLog } from '../../components/angular/log'
import { boatFiles, pretendSend, boatSources, boatImages, paperFiles, shakySend } from '../items'

@Component({
  selector: 'demo-media-upload--list',
  imports: [MediaUpload],
  template: `
    <us-media-upload [files]="paperFiles" [send]="shakySend" [layout]="'list'" [maxMb]="50" [renameable]="true" [prompt]="'Add the papers'" [manual]="true" [hint]="'Photos, scans or PDFs'" (uploaded)="onUploaded($event)"></us-media-upload>
  `,
})
export class Example {
  protected readonly boatFiles = boatFiles
  protected readonly pretendSend = pretendSend
  protected readonly boatSources = boatSources
  protected readonly boatImages = boatImages
  protected readonly paperFiles = paperFiles
  protected readonly shakySend = shakySend
  protected readonly look = signal('cards')
  protected readonly log = useLog()
  protected onUploaded(e: any) {
    this.log(`${e.file.name} is up`)
  }
}
