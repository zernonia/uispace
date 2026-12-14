// Generated from registry/pro/ink-smoke/ink-smoke.spec.mjs: edit the spec, then run `pnpm generate`.
// Coloured ink curling through water from folded noise; the pointer stirs it, holding pours more.
// Content: children of <us-ink-smoke>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createInkSmoke } from '@uispace/pro/ink-smoke'

@Component({
  selector: 'us-ink-smoke',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ink-smoke">
      <canvas data-slot="ink-smoke-canvas" aria-hidden="true"></canvas>
      <div data-slot="ink-smoke-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class InkSmoke {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createInkSmoke({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="ink-smoke"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ink-smoke', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
