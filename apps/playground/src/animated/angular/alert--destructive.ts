// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Alert } from '@registry/angular/alert'
import { cycle, alertVariants } from '../items'

@Component({
  selector: 'demo-alert--destructive',
  imports: [Alert],
  template: `
    <uv-alert [variant]="variant()"><span>Your card was declined. Update it to keep Pro.</span><span slot="title">Payment failed</span></uv-alert>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly alertVariants = alertVariants
  protected readonly variant = signal('destructive')
}
