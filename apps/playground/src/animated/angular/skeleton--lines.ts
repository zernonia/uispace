// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Skeleton } from '@registry/angular/skeleton'

@Component({
  selector: 'demo-skeleton--lines',
  imports: [Skeleton],
  template: `
    <div data-slot="stack">
      <us-skeleton [loading]="loading()" [lines]="5" [avatar]="false"><div class="skeleton-demo"><span class="skeleton-demo-avatar">Z</span><div><b>zernonia</b><p>Shipped 20 more Pro scenes today.</p></div></div></us-skeleton>
      <div data-slot="controls"><button type="button" (click)="loading.set(!loading())">Toggle loading</button></div>
    </div>
  `,
})
export class Example {
  protected readonly loading = signal(true)
}
