// Generated from registry/spinner/spinner.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator, announced to screen readers by its label.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSpinner } from '@uispace/core/spinner'

@Component({
  selector: 'us-spinner',
  host: { style: 'display: contents' },
  template: `
    <span role="status" data-slot="spinner" data-us [attr.data-size]="state().size ?? 'md'" [attr.class]="hostClass()">
      <span data-slot="spinner-ring" aria-hidden="true"></span>
      <span data-slot="spinner-label">{{ state().label ?? 'Loading…' }}</span>
    </span>
  `,
})
export class Spinner {
  readonly size = input<'sm' | 'md' | 'lg'>()
  readonly label = input<string>()

  /** The class on <us-spinner>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSpinner({
    size: undefined,
    label: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSize(this.size()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="spinner"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'spinner', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
