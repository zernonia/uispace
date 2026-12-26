// Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
// A live dot and label for operational, degraded, down and maintenance states.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createStatus, type StatusKind } from '@uispace/core/status'

@Component({
  selector: 'us-status',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="status" data-us [attr.data-status]="state().status" [attr.class]="hostClass()">
      <span data-slot="status-dot" aria-hidden="true"></span>
      <span data-slot="status-label">{{ state().text }}</span>
    </span>
  `,
})
export class Status {
  readonly status = input<StatusKind>()
  readonly label = input<string>()

  /** The class on <us-status>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStatus({
    status: undefined,
    label: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setStatus(this.status()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="status"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'status', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
