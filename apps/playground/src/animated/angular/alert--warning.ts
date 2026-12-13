// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Alert } from '@registry/angular/alert'
import { cycle, alertVariants } from '../items'

@Component({
  selector: 'demo-alert--warning',
  imports: [Alert],
  template: `
    <us-alert [variant]="variant()"><span>Update it before 1 January to keep Pro.</span><span slot="title">Card expires soon</span></us-alert>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly alertVariants = alertVariants
  protected readonly variant = signal('warning')
}
