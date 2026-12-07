// Generated from registry/magnetic/magnetic.spec.mjs: edit the spec, then run `pnpm generate`.
// Whatever you put inside leans toward a nearby pointer and springs back when it leaves.
// Content: children of <uv-magnetic>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createMagnetic } from '@uiverse/core/magnetic'

@Component({
  selector: 'uv-magnetic',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="magnetic">
      <span data-slot="magnetic-content">
        <ng-content>

        </ng-content>
      </span>
    </span>
  `,
})
export class Magnetic {
  readonly strength = input<number>()

  protected readonly controller = createMagnetic({
    strength: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setStrength(this.strength()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="magnetic"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
