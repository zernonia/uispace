// Generated from registry/pro/cursor-trail/cursor-trail.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing ribbon of light that follows the pointer and fades behind it.
// Content: children of <us-cursor-trail>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createCursorTrail } from '@uispace/pro/cursor-trail'

@Component({
  selector: 'us-cursor-trail',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="cursor-trail" data-us [attr.class]="hostClass()">
      <canvas data-slot="cursor-trail-canvas" aria-hidden="true"></canvas>
      <div data-slot="cursor-trail-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class CursorTrail {
  readonly color = input<string>()

  /** The class on <us-cursor-trail>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCursorTrail({
    color: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColor(this.color()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="cursor-trail"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'cursor-trail', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
