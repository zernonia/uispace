// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Alert } from '@registry/angular/alert'
import { cycle, alertVariants } from '../items'

@Component({
  selector: 'demo-alert',
  imports: [Alert],
  template: `
    <div data-slot="stack">
      <us-alert [variant]="variant()"><span>Kyoto, platform 14 at 09:33. Boarding opens ten minutes before.</span><svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"></circle><path d="M12 8h.01M11 12h1v5h1"></path></svg><span slot="title">Your train is on time</span></us-alert>
      <div data-slot="controls"><button type="button" (click)="variant.set(cycle(alertVariants, variant()))">Next tone</button></div>
    </div>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly alertVariants = alertVariants
  protected readonly variant = signal('info')
}
