// Generated from registry/persona-group/persona-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A room of personas that pays attention: everyone looks at whoever is speaking, or at the one you point at.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPersonaGroup, type PersonaPerson } from '@uispace/core/persona-group'

@Component({
  selector: 'us-persona-group',
  host: { style: 'display: contents' },
  template: `
    <ul data-slot="persona-group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      @for (one of state().items; track one.id) {
        <li>
          <button type="button" data-slot="persona-group-item" [attr.data-id]="one.id" [attr.data-speaking]="one.speaking ? '' : undefined" [attr.aria-label]="one.says">
            <span data-slot="persona-group-face">
              <img data-slot="persona-picture" alt draggable="false" [attr.src]="one.src" />
            </span>
            <span data-slot="persona-group-name">{{ one.text }}</span>
          </button>
        </li>
      }
    </ul>
  `,
})
export class PersonaGroup {
  readonly people = input.required<PersonaPerson[]>()
  readonly speaking = input<string | null>()
  readonly label = input<string>()
  readonly select = output<{ person: PersonaPerson }>()
  /** The class on <us-persona-group>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPersonaGroup({
    people: [] as PersonaPerson[],
    speaking: undefined,
    label: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPeople(this.people()))
    effect(() => this.controller.setSpeaking(this.speaking()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="persona-group"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'persona-group', controller: this.controller, agent: {'actions':[]} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
