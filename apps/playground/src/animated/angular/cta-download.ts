// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CtaDownload } from '@registry/angular/cta-download'
import { useLog } from '../../components/angular/log'
import { platforms } from '../items'

@Component({
  selector: 'demo-cta-download',
  imports: [CtaDownload],
  template: `
    <uv-cta-download [heading]="'Take uiverse offline'" [subheading]="'The desktop app keeps every component, block and template on your machine, with copy-paste code for all six frameworks.'" [app]="'uiverse for desktop'" [version]="'2.4'" [platforms]="platforms" (download)="onDownload($event)"></uv-cta-download>
  `,
})
export class Example {
  protected readonly platforms = platforms
  protected readonly log = useLog()
  protected onDownload(e: any) {
    this.log(`Downloading for ${e.platform}`)
  }
}
