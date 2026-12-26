// Generated from registry/avatar-stack/avatar-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Overlapping avatars that fan out on hover, with a count for the rest.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createAvatarStack, type Avatar } from '@uispace/core/avatar-stack'

@Component({
  selector: 'us-avatar-stack',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="avatar-stack" data-us [attr.class]="hostClass()">
      @for (person of state().shown; track person.id) {
        <span data-slot="avatar-stack-item" role="img" [attr.title]="person.name" [attr.aria-label]="person.name" [style.--avatar-color]="person.color">
          @if (person.src) {
            <img data-slot="avatar-stack-image" alt draggable="false" decoding="async" [attr.src]="person.src" />
          }
          {{ person.initials }}
        </span>
      }
      @if (state().more > 0) {
        <span data-slot="avatar-stack-more">{{ state().moreLabel }}</span>
      }
    </div>
  `,
})
export class AvatarStack {
  readonly items = input.required<Avatar[]>()
  readonly max = input<number>()

  /** The class on <us-avatar-stack>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAvatarStack({
    items: [] as Avatar[],
    max: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setMax(this.max()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="avatar-stack"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'avatar-stack', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
