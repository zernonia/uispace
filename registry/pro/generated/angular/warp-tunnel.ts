// Generated from registry/pro/warp-tunnel/warp-tunnel.spec.mjs: edit the spec, then run `pnpm generate`.
// A ribbed tunnel of light rushing toward the viewer; the pointer bends it, holding goes to warp.
// Content: children of <us-warp-tunnel>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createWarpTunnel } from '@uispace/pro/warp-tunnel'

@Component({
  selector: 'us-warp-tunnel',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="warp-tunnel">
      <canvas data-slot="warp-tunnel-canvas" aria-hidden="true"></canvas>
      <div data-slot="warp-tunnel-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class WarpTunnel {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createWarpTunnel({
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
      const el = host.querySelector<HTMLElement>('[data-slot="warp-tunnel"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'warp-tunnel', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
