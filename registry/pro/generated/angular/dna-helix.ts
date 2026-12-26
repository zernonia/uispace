// Generated from registry/pro/dna-helix/dna-helix.spec.mjs: edit the spec, then run `pnpm generate`.
// A double helix of glossy beads and rungs; the pointer tilts it and holding unwinds it.
// Content: children of <us-dna-helix>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDnaHelix } from '@uispace/pro/dna-helix'

@Component({
  selector: 'us-dna-helix',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dna-helix" data-us [attr.class]="hostClass()">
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

  /** The class on <us-dna-helix>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dna-helix"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dna-helix', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
