// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PdfViewer } from '@registry/angular/pdf-viewer'
import { useLog } from '../../components/angular/log'
import { ferryGuide } from '../items'

@Component({
  selector: 'demo-pdf-viewer--page',
  imports: [PdfViewer],
  template: `
    <us-pdf-viewer [src]="ferryGuide" [name]="'Ferry guide'" [page]="4" [thumbnails]="false" [height]="420" (pageChange)="onPageChange($event)"></us-pdf-viewer>
  `,
})
export class Example {
  protected readonly ferryGuide = ferryGuide
  protected readonly log = useLog()
  protected onPageChange(e: any) {
    this.log(`Page ${e.page} of ${e.pages}`)
  }
}
