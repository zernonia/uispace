// Generated from registry/pro/dna-helix/dna-helix.spec.mjs: edit the spec, then run `pnpm generate`.
// A double helix of glossy beads and rungs; the pointer tilts it and holding unwinds it.
// Content: children of <uv-dna-helix>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDnaHelix } from '@uiverse/pro/dna-helix'

@Component({
  selector: 'uv-dna-helix',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dna-helix">
      <canvas data-slot="dna-helix-canvas" aria-hidden="true"></canvas>
      <div data-slot="dna-helix-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class DnaHelix {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createDnaHelix({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="dna-helix"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
