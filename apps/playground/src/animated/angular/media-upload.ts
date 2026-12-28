// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MediaUpload } from '@registry/angular/media-upload'
import { useLog } from '../../components/angular/log'
import { boatFiles, pretendSend, boatSources, boatImages } from '../items'

@Component({
  selector: 'demo-media-upload',
  imports: [MediaUpload],
  template: `
    <div data-slot="stack">
      <us-media-upload [files]="boatFiles" [send]="pretendSend" [layout]="look()" [sources]="boatSources" [accept]="'image/*,video/*,audio/*,.pdf,.txt'" [maxMb]="50" [images]="boatImages" [parallax]="14" [editable]="true" [renameable]="true" [prompt]="'Drop photos, films or sound'" (uploaded)="onUploaded($event)"></us-media-upload>
      <div data-slot="controls"><button type="button" (click)="look.set('cards')">Cards</button><button type="button" (click)="look.set('grid')">Grid</button><button type="button" (click)="look.set('list')">List</button></div>
    </div>
  `,
})
export class Example {
  protected readonly boatFiles = boatFiles
  protected readonly pretendSend = pretendSend
  protected readonly boatSources = boatSources
  protected readonly boatImages = boatImages
  protected readonly look = signal('cards')
  protected readonly log = useLog()
  protected onUploaded(e: any) {
    this.log(`${e.file.name} is up`)
  }
}
