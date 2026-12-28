// Generated from registry/falling-tags/falling-tags.spec.mjs: edit the spec, then run `pnpm generate`.
// Tags that drop in, knock about and settle in a heap. Pick one up and throw it, or press it to choose. For interests, skills and anything too dull as a list.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFallingTags, type FallingTag } from '@uispace/core/falling-tags'

@Component({
  selector: 'us-falling-tags',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="falling-tags" role="group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      @for (x of state().items; track x.id) {
        <button type="button" data-slot="falling-tags-tag" [attr.data-id]="x.id" [attr.data-tinted]="x.color ? '' : undefined" (click)="controller.pick(x.id)" [style.--tint]="x.color ?? ''">
          @if (x.image) {
            <img alt draggable="false" decoding="async" [attr.src]="x.image ?? ''" />
          }
          @if (x.icon) {
            <i aria-hidden="true">{{ x.icon ?? '' }}</i>
          }
          <span>{{ x.label }}</span>
        </button>
      }
    </div>
  `,
})
export class FallingTags {
  readonly items = input.required<FallingTag[]>()
  readonly gravity = input<number>()
  readonly bounce = input<number>()
  readonly label = input<string>()
  readonly select = output<{ item: FallingTag }>()
  /** The class on <us-falling-tags>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFallingTags({
    items: [] as FallingTag[],
    gravity: undefined,
    bounce: undefined,
    label: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setGravity(this.gravity()))
    effect(() => this.controller.setBounce(this.bounce()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="falling-tags"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'falling-tags', controller: this.controller, agent: {'actions':{'pick':'Choose a tag: pass its id.','shake':'Throw them all in the air.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
