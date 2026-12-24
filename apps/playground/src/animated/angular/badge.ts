// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Badge } from '@registry/angular/badge'
import { cycle, badgeVariants } from '../items'

@Component({
  selector: 'demo-badge',
  imports: [Badge],
  template: `
    <div class="demo-scene scene-badge">
      <img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><div class="scene-head"><b>Lofoten in winter</b><small>Added today by Ava Lim</small></div>
      <div data-slot="stack">
        <us-badge [variant]="variant()"><span>New</span></us-badge>
        <div data-slot="controls"><button type="button" (click)="variant.set(cycle(badgeVariants, variant()))">Next variant</button></div>
      </div>
      <p class="scene-text">Twelve cabins, two ferries and one very good bakery.</p>
    </div>
  `,
})
export class Example {
  protected readonly cycle = cycle
  protected readonly badgeVariants = badgeVariants
  protected readonly variant = signal('solid')
}
