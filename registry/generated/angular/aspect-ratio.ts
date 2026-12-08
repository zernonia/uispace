// Generated from registry/aspect-ratio/aspect-ratio.spec.mjs: edit the spec, then run `pnpm generate`.
// Keeps its content at a ratio (16 / 9 by default) at any width.
// Content: children of <uv-aspect-ratio>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createAspectRatio } from '@uiverse/core/aspect-ratio'

@Component({
  selector: 'uv-aspect-ratio',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="aspect-ratio" [style.--aspect-ratio]="state().ratio ?? 16 / 9">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class AspectRatio {
  readonly ratio = input<number>()

  protected readonly controller = createAspectRatio({
    ratio: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setRatio(this.ratio()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="aspect-ratio"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
