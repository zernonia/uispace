// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { AspectRatio } from '@registry/angular/aspect-ratio'

@Component({
  selector: 'demo-aspect-ratio',
  imports: [AspectRatio],
  template: `
    <div data-slot="stack">
      <uv-aspect-ratio [ratio]="ratio()"><div class="ratio-demo">16 : 9</div></uv-aspect-ratio>
      <div data-slot="controls"><button type="button" (click)="ratio.set(1)">Square</button><button type="button" (click)="ratio.set(16 / 9)">Wide</button></div>
    </div>
  `,
})
export class Example {
  protected readonly ratio = signal(16 / 9)
}
