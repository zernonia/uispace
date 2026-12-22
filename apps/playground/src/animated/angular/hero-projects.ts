// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroProjects } from '@registry/angular/hero-projects'
import { useLog } from '../../components/angular/log'
import { timberProjects } from '../items'

@Component({
  selector: 'demo-hero-projects',
  imports: [HeroProjects],
  template: `
    <us-hero-projects [heading]="'Buildings that start with the ground'" [primary]="'Start a project'" [note]="'The first site walk is on us.'" [projects]="timberProjects" (action)="onAction($event)" (view)="onView($event)"></us-hero-projects>
  `,
})
export class Example {
  protected readonly timberProjects = timberProjects
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log('Start a project')
  }
  protected onView(e: any) {
    this.log(`Viewing ${e.id}`)
  }
}
