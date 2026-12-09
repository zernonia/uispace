// Generated from registry/pro/torii-dusk/torii-dusk.spec.mjs: edit the spec, then run `pnpm generate`.
// A vermilion shrine gate standing in still water at dusk, mist on the surface and lanterns drifting past; the pointer swings the view and a click brightens the lanterns.
// Content: children of <uv-torii-dusk>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createToriiDusk } from '@uiverse/pro/torii-dusk'

@Component({
  selector: 'uv-torii-dusk',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="torii-dusk">
      <canvas data-slot="torii-dusk-canvas" aria-hidden="true"></canvas>
      <div data-slot="torii-dusk-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ToriiDusk {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createToriiDusk({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="torii-dusk"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
