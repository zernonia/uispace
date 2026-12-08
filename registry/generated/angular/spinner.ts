// Generated from registry/spinner/spinner.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator, announced to screen readers by its label.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSpinner } from '@uiverse/core/spinner'

@Component({
  selector: 'uv-spinner',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span role="status" data-slot="spinner" [attr.data-size]="state().size ?? 'md'">
      <span data-slot="spinner-ring" aria-hidden="true"></span>
      <span data-slot="spinner-label">{{ state().label ?? 'Loading…' }}</span>
    </span>
  `,
})
export class Spinner {
  readonly size = input<'sm' | 'md' | 'lg'>()
  readonly label = input<string>()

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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="spinner"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
