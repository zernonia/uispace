// Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
// A live dot and label for operational, degraded, down and maintenance states.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createStatus, type StatusKind } from '@uiverse/core/status'

@Component({
  selector: 'uv-status',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="status" [attr.data-status]="state().status">
      <span data-slot="status-dot" aria-hidden="true"></span>
      <span data-slot="status-label">{{ state().text }}</span>
    </span>
  `,
})
export class Status {
  readonly status = input<StatusKind>()
  readonly label = input<string>()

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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="status"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
