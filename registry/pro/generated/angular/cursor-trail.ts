// Generated from registry/pro/cursor-trail/cursor-trail.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing ribbon of light that follows the pointer and fades behind it.
// Content: children of <us-cursor-trail>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createCursorTrail } from '@uispace/pro/cursor-trail'

@Component({
  selector: 'us-cursor-trail',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="cursor-trail">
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
