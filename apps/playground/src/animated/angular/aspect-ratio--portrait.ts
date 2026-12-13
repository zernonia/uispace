// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { AspectRatio } from '@registry/angular/aspect-ratio'

@Component({
  selector: 'demo-aspect-ratio--portrait',
  imports: [AspectRatio],
  template: `
    <us-aspect-ratio [ratio]="ratio()"><div class="ratio-demo"></div></us-aspect-ratio>
  `,
})
export class Example {
  protected readonly ratio = signal(3 / 4)
}
