// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CareersList } from '@registry/angular/careers-list'
import { useLog } from '../../components/angular/log'
import { jobs } from '../items'

@Component({
  selector: 'demo-careers-list',
  imports: [CareersList],
  template: `
    <us-careers-list [heading]="'Build the motion layer of the web'" [subheading]="'We are a small, remote-first team. Every role ships to production in the first week.'" [jobs]="jobs" (apply)="onApply($event)"></us-careers-list>
  `,
})
export class Example {
  protected readonly jobs = jobs
  protected readonly log = useLog()
  protected onApply(e: any) {
    this.log(`Apply: ${e.id}`)
  }
}
