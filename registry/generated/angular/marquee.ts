// Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless row that drifts sideways and eases to a crawl while hovered.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createMarquee } from '@uispace/core/marquee'

@Component({
  selector: 'us-marquee',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="marquee" data-us [attr.class]="hostClass()">
      <div data-slot="marquee-track">
        @for (entry of state().loop; track entry.key) {
          <span data-slot="marquee-item" [attr.aria-hidden]="entry.copy ? 'true' : undefined">{{ entry.item }}</span>
        }
      </div>
    </div>
  `,
})
export class Marquee {
  readonly items = input.required<string[]>()
  readonly speed = input<number>()

  /** The class on <us-marquee>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMarquee({
    items: [] as string[],
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="marquee"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'marquee', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
