// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ReleaseChecklist } from '@registry/angular/release-checklist'
import { useLog } from '../../components/angular/log'
import { releaseItems } from '../items'

@Component({
  selector: 'demo-release-checklist',
  imports: [ReleaseChecklist],
  template: `
    <uv-release-checklist [heading]="'Ready to ship?'" [subheading]="'Every box, then the button.'" [version]="'v1.0.0'" [items]="releaseItems" (release)="onRelease($event)"></uv-release-checklist>
  `,
})
export class Example {
  protected readonly releaseItems = releaseItems
  protected readonly log = useLog()
  protected onRelease(e: any) {
    this.log(`Released ${e.version}`)
  }
}
