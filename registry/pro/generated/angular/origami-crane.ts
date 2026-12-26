// Generated from registry/pro/origami-crane/origami-crane.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper crane gliding in slow circles against a paper sky; the pointer tilts its flight and holding makes it climb.
// Content: children of <us-origami-crane>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createOrigamiCrane } from '@uispace/pro/origami-crane'

@Component({
  selector: 'us-origami-crane',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="origami-crane" data-us [attr.class]="hostClass()">
      <canvas data-slot="origami-crane-canvas" aria-hidden="true"></canvas>
      <div data-slot="origami-crane-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class OrigamiCrane {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-origami-crane>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOrigamiCrane({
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
      const el = host.querySelector<HTMLElement>('[data-slot="origami-crane"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'origami-crane', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
