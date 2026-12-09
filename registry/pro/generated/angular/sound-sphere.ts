// Generated from registry/pro/sound-sphere/sound-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere pulsing to an unheard beat, its surface rippling in rings; it leans toward the pointer and kicks on a click.
// Content: children of <uv-sound-sphere>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSoundSphere } from '@uiverse/pro/sound-sphere'

@Component({
  selector: 'uv-sound-sphere',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sound-sphere">
      <canvas data-slot="sound-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="sound-sphere-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class SoundSphere {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createSoundSphere({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="sound-sphere"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
