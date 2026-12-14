// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that opens the file chooser. Its children are its label.
// Content: children of <us-file-upload-trigger>
// Goes inside <us-file-upload-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { FileUploadRoot } from './file-upload-root'

@Component({
  selector: 'us-file-upload-trigger',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <button type="button" data-slot="file-upload-browse" (click)="controller.browse()">
      <ng-content>
        Browse files
      </ng-content>
    </button>
  `,
})
export class FileUploadTrigger {

  protected readonly controller = inject(FileUploadRoot).controller
}
