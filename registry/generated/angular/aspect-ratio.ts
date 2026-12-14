// Generated from registry/aspect-ratio/aspect-ratio.spec.mjs: edit the spec, then run `pnpm generate`.
// Keeps its content at a ratio (16 / 9 by default) at any width.
// Content: children of <us-aspect-ratio>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createAspectRatio } from '@uispace/core/aspect-ratio'

@Component({
  selector: 'us-aspect-ratio',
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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="aspect-ratio"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'aspect-ratio', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
