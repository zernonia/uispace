// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FileUpload } from '@registry/angular/file-upload'
import { useLog } from '../../components/angular/log'
import { pretendSend } from '../items'

@Component({
  selector: 'demo-file-upload',
  imports: [FileUpload],
  template: `
    <us-file-upload [accept]="'image/*,.pdf'" [maxMb]="5" [send]="pretendSend" (upload)="onUpload($event)"></us-file-upload>
  `,
})
export class Example {
  protected readonly pretendSend = pretendSend
  protected readonly log = useLog()
  protected onUpload(e: any) {
    this.log(`Uploaded ${e.name}`)
  }
}
