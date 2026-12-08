// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Badge } from '@registry/angular/badge'
import { cycle, badgeVariants } from '../items'

@Component({
  selector: 'demo-badge',
  imports: [Badge],
  template: `
    <div data-slot="stack">
      <uv-badge [variant]="variant()"><span>New</span></uv-badge>
      <div data-slot="controls"><button type="button" (click)="variant.set(cycle(badgeVariants, variant()))">Next variant</button></div>
    </div>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly badgeVariants = badgeVariants
  protected readonly variant = signal('solid')
}
