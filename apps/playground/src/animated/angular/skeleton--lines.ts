// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Skeleton } from '@registry/angular/skeleton'

@Component({
  selector: 'demo-skeleton--lines',
  imports: [Skeleton],
  template: `
    <div class="demo-scene scene-steps">
      <div data-slot="stack">
        <us-skeleton [loading]="loading()" [lines]="5" [avatar]="false"><div class="skeleton-demo"><span class="skeleton-demo-avatar" data-who="maya"></span><div><b>Maya Chen</b><p>Back from Kyoto with 900 photos and one very full suitcase.</p></div></div></us-skeleton>
        <div data-slot="controls"><button type="button" (click)="loading.set(!loading())">Toggle loading</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly loading = signal(true)
}
