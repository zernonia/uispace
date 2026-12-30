// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FileUploadParts } from '@registry/angular/file-upload-parts'
import { useLog } from '../../components/angular/log'
import { pretendSend } from '../items'

@Component({
  selector: 'demo-file-upload--parts',
  imports: [FileUploadParts],
  template: `
    <us-file-upload-root [accept]="'image/*,.pdf'" [maxMb]="5" [send]="pretendSend" (upload)="onUpload($event)">
      <us-file-upload-dropzone>
        <us-file-upload-trigger>Choose files</us-file-upload-trigger>
      </us-file-upload-dropzone>
      <us-file-upload-list></us-file-upload-list>
    </us-file-upload-root>
  `,
})
export class Example {
  protected readonly pretendSend = pretendSend
  protected readonly log = useLog()
  protected onUpload(e: any) {
    this.log(`Uploaded ${e.name}`)
  }
}
