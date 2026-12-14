// Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
// Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
// Content: children of <us-prose>
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createProse } from '@uispace/core/prose'

@Component({
  selector: 'us-prose',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="prose">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class Prose {

  protected readonly controller = createProse({
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="prose"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'prose', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
