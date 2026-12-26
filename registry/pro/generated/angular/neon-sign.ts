// Generated from registry/pro/neon-sign/neon-sign.spec.mjs: edit the spec, then run `pnpm generate`.
// Your words in glowing glass tubes on a brick wall, humming and flickering with light washing the bricks; a click switches it off and it stutters back on.
// Content: children of <us-neon-sign>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createNeonSign } from '@uispace/pro/neon-sign'

@Component({
  selector: 'us-neon-sign',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="neon-sign" data-us [attr.class]="hostClass()">
      <canvas data-slot="neon-sign-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-sign-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class NeonSign {
  readonly colors = input<string[]>()
  readonly speed = input<number>()
  readonly text = input<string>()

  /** The class on <us-neon-sign>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNeonSign({
    colors: undefined,
    speed: undefined,
    text: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    effect(() => this.controller.setText(this.text()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="neon-sign"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'neon-sign', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
