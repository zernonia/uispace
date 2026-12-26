// Generated from registry/scroll-stack/scroll-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that pin and pile up as you scroll, each sinking back as the next lands on it. For features, chapters or case studies.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createScrollStack, type ScrollStackItem } from '@uispace/core/scroll-stack'

@Component({
  selector: 'us-scroll-stack',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="scroll-stack" role="list" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      @for (x of state().items; track x.id) {
        <div data-slot="scroll-stack-item" role="listitem" [style.--i]="x.i">
          <article data-slot="scroll-stack-card" [style.--tint]="x.color">
            <div data-slot="scroll-stack-words">
              @if (x.eyebrow) {
                <small>{{ x.eyebrow }}</small>
              }
              <h3>{{ x.title }}</h3>
              @if (x.text) {
                <p>{{ x.text }}</p>
              }
            </div>
            @if (x.image) {
              <img alt draggable="false" decoding="async" [attr.src]="x.image" />
            }
          </article>
        </div>
      }
    </div>
  `,
})
export class ScrollStack {
  readonly items = input.required<ScrollStackItem[]>()
  readonly depth = input<number>()
  readonly label = input<string>()

  /** The class on <us-scroll-stack>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createScrollStack({
    items: [] as ScrollStackItem[],
    depth: undefined,
    label: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setDepth(this.depth()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="scroll-stack"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'scroll-stack', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
