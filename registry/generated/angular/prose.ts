// Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
// Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
// Content: children of <us-prose>
import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core'
import { createProse } from '@uispace/core/prose'

@Component({
  selector: 'us-prose',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="prose" data-us [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class Prose {

  /** The class on <us-prose>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
