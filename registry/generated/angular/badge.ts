// Generated from registry/badge/badge.spec.mjs: edit the spec, then run `pnpm generate`.
// A small label for status, counts and tags.
// Content: children of <uv-badge>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBadge, type BadgeVariant } from '@uiverse/core/badge'

@Component({
  selector: 'uv-badge',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="badge" [attr.data-variant]="state().variant ?? 'default'">
      <ng-content>

      </ng-content>
    </span>
  `,
})
export class Badge {
  readonly variant = input<BadgeVariant>()

  protected readonly controller = createBadge({
    variant: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setVariant(this.variant()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="badge"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
