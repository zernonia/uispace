// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Badge } from '@registry/angular/badge'
import { cycle, badgeVariants } from '../items'

@Component({
  selector: 'demo-badge--destructive',
  imports: [Badge],
  template: `
    <div class="demo-scene scene-badge">
      <div class="scene-head"><b>v2.4 · Twenty new blocks</b><small>Released today by Ava Lim</small></div>
      <uv-badge [variant]="variant()"><span>Overdue</span></uv-badge>
      <p class="scene-text">Pricing sliders, cookie notices and sign-up steps, all in six frameworks.</p>
    </div>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly badgeVariants = badgeVariants
  protected readonly variant = signal('destructive')
}
