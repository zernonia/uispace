// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FileManager } from '@registry/angular/file-manager'
import { useLog } from '../../components/angular/log'
import { fileNodes, pretendSend } from '../items'

@Component({
  selector: 'demo-file-manager',
  imports: [FileManager],
  template: `
    <us-file-manager [heading]="'Files'" [subheading]="'Your project, and anything you drop in.'" [files]="fileNodes" [send]="pretendSend" (upload)="onUpload($event)" (open)="onOpen($event)"></us-file-manager>
  `,
})
export class Example {
  protected readonly fileNodes = fileNodes
  protected readonly pretendSend = pretendSend
  protected readonly log = useLog()
  protected onUpload(e: any) {
    this.log(`Uploaded ${e.name}`)
  }
  protected onOpen(e: any) {
    this.log(`Opened ${e.path}`)
  }
}
