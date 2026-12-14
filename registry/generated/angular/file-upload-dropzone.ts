// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The area files are dropped on; it lifts while they are dragged over. Its children replace the prompt.
// Content: children of <us-file-upload-dropzone>
// Goes inside <us-file-upload-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { FileUploadRoot } from './file-upload-root'

@Component({
  selector: 'us-file-upload-dropzone',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="file-upload-zone" [attr.data-over]="state().over ? '' : undefined">
      <ng-content>
        <span data-slot="file-upload-icon" aria-hidden="true"></span>
        <p data-slot="file-upload-prompt">
          <b>Drop files here</b>
          <span>or</span>
          <button type="button" data-slot="file-upload-browse" (click)="controller.browse()">browse</button>
        </p>
        <small>{{ state().hint }}</small>
      </ng-content>
    </div>
  `,
})
export class FileUploadDropzone {

  protected readonly controller = inject(FileUploadRoot).controller
  protected readonly state = inject(FileUploadRoot).state
}
