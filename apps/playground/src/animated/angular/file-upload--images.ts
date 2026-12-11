// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FileUpload } from '@registry/angular/file-upload'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-file-upload--images',
  imports: [FileUpload],
  template: `
    <uv-file-upload [accept]="'image/*'" [maxMb]="2" [hint]="'PNG or JPG, up to 2 MB'" (upload)="onUpload($event)"></uv-file-upload>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onUpload(e: any) {
    this.log(`Uploaded ${e.name}`)
  }
}
