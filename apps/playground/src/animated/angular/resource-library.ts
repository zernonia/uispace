// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ResourceLibrary } from '@registry/angular/resource-library'
import { useLog } from '../../components/angular/log'
import { resources } from '../items'

@Component({
  selector: 'demo-resource-library',
  imports: [ResourceLibrary],
  template: `
    <us-resource-library [heading]="'Learn motion, one piece at a time'" [subheading]="'Guides, recorded workshops and starter templates from the team.'" [resources]="resources" (open)="onOpen($event)"></us-resource-library>
  `,
})
export class Example {
  protected readonly resources = resources
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
