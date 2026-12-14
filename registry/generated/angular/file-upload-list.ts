// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The files, each with its progress, its status and a remove button.

// Goes inside <us-file-upload-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { FileUploadRoot } from './file-upload-root'

@Component({
  selector: 'us-file-upload-list',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().any) {
      <ul data-slot="file-upload-list" aria-live="polite">
        @for (f of state().files; track f.id) {
          <li data-slot="file-upload-file" [attr.data-status]="f.status" [style.--pct]="f.pct" [style.--i]="f.i">
            <span data-slot="file-upload-glyph" aria-hidden="true"></span>
            <span data-slot="file-upload-name">
              <b>{{ f.name }}</b>
              <small>{{ f.size }} · {{ f.note }}</small>
            </span>
            <span data-slot="file-upload-bar" aria-hidden="true"></span>
            <button type="button" data-slot="file-upload-remove" aria-label="Remove" (click)="controller.remove(f.id)">×</button>
          </li>
        }
      </ul>
    }
  `,
})
export class FileUploadList {

  protected readonly controller = inject(FileUploadRoot).controller
  protected readonly state = inject(FileUploadRoot).state
}
