// Generated from registry/badge/badge.spec.mjs: edit the spec, then run `pnpm generate`.
// A small label for status, counts and tags.
// Content: children of <us-badge>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createBadge, type BadgeVariant } from '@uispace/core/badge'

@Component({
  selector: 'us-badge',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="badge" data-us [attr.data-variant]="state().variant ?? 'default'" [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
    </span>
  `,
})
export class Badge {
  readonly variant = input<BadgeVariant>()

  /** The class on <us-badge>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBadge({
    variant: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setVariant(this.variant()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="badge"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'badge', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
