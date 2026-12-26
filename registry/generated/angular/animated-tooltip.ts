// Generated from registry/animated-tooltip/animated-tooltip.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of avatars; hovering one springs up a name card that swings with the pointer like it hangs from a thread.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createAnimatedTooltip, type TooltipPerson } from '@uispace/core/animated-tooltip'

@Component({
  selector: 'us-animated-tooltip',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="animated-tooltip" data-us [attr.class]="hostClass()">
      @for (person of state().items; track person.id) {
        <button type="button" data-slot="animated-tooltip-item" [attr.data-id]="person.id" (focus)="controller.focusItem(person.id)" (blur)="controller.focusItem(null)" [style.--person-color]="person.color">
          @if (person.image) {
            <img data-slot="animated-tooltip-image" alt draggable="false" decoding="async" [attr.src]="person.image" />
          }
          <span aria-hidden="true">{{ person.initials }}</span>
          <span data-slot="sr-only">{{ person.name + ', ' + person.role }}</span>
          @if (state().hovered === person.id) {
            <span data-slot="animated-tooltip-card" role="tooltip"><b>{{ person.name }}</b><small>{{ person.role }}</small></span>
          }
        </button>
      }
    </div>
  `,
})
export class AnimatedTooltip {
  readonly items = input.required<TooltipPerson[]>()

  /** The class on <us-animated-tooltip>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAnimatedTooltip({
    items: [] as TooltipPerson[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="animated-tooltip"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'animated-tooltip', controller: this.controller, agent: {'actions':{'focusItem':'Show the name card of one avatar: pass its id, or null to hide it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
