// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Alert } from '@registry/angular/alert'
import { cycle, alertVariants } from '../items'

@Component({
  selector: 'demo-alert--info',
  imports: [Alert],
  template: `
    <uv-alert [variant]="variant()"><span>Maintenance is planned for Sunday at 02:00 UTC.</span><span slot="title">Heads up</span></uv-alert>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly alertVariants = alertVariants
  protected readonly variant = signal('info')
}
