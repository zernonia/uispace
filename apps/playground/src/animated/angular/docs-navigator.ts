// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DocsNavigator } from '@registry/angular/docs-navigator'
import { useLog } from '../../components/angular/log'
import { docGroups, docPages } from '../items'

@Component({
  selector: 'demo-docs-navigator',
  imports: [DocsNavigator],
  template: `
    <us-docs-navigator [heading]="'Documentation'" [subheading]="''" [groups]="docGroups" [pages]="docPages" (navigate)="onNavigate($event)"></us-docs-navigator>
  `,
})
export class Example {
  protected readonly docGroups = docGroups
  protected readonly docPages = docPages
  protected readonly log = useLog()
  protected onNavigate(e: any) {
    this.log(`Page ${e.id}`)
  }
}
