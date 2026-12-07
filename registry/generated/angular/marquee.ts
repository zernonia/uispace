// Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless row that drifts sideways and eases to a crawl while hovered.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createMarquee } from '@uiverse/core/marquee'

@Component({
  selector: 'uv-marquee',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="marquee">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="marquee"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
