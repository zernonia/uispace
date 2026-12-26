// Generated from registry/features-list/features-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading beside a numbered list of features; the row under the pointer or focus opens to its detail while the rest close.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFeaturesList, type ListFeature } from '@uispace/core/blocks/features-list'

@Component({
  selector: 'us-features-list',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-list" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="features-list-copy">
        @if (state().eyebrow) {
          <p data-slot="block-eyebrow">{{ state().eyebrow }}</p>
        }
        <h2>{{ state().heading }}</h2>
        <p>{{ state().subheading }}</p>
        @if (state().button) {
          <button type="button" data-slot="button" data-variant="outline" (click)="controller.action()">{{ state().button }}</button>
        }
      </div>
      <ul data-slot="features-list-items">
        @for (it of state().items; track it.id) {
          <li data-slot="features-list-item" [attr.data-open]="it.on ? '' : undefined" (pointerenter)="controller.open(it.id)" [style.--i]="it.i">
            <button type="button" [attr.aria-expanded]="it.on ? 'true' : 'false'" (focus)="controller.open(it.id)" (click)="controller.open(it.id)">
              <span>{{ it.n }}</span>
              <b>{{ it.title }}</b>
              @if (it.tag) {
                <em>{{ it.tag }}</em>
              }
            </button>
            <div data-slot="features-list-detail"><p>{{ it.text }}</p></div>
          </li>
        }
      </ul>
    </section>
  `,
})
export class FeaturesList {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly eyebrow = input<string>()
  readonly items = input.required<ListFeature[]>()
  readonly button = input<string>()
  readonly action = output<Record<string, never>>()
  /** The class on <us-features-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesList({
    heading: undefined as unknown as string,
    subheading: undefined,
    eyebrow: undefined,
    items: [] as ListFeature[],
    button: undefined,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setEyebrow(this.eyebrow()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setButton(this.button()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-list', controller: this.controller, agent: {'actions':{'open':'Open one feature’s detail: pass its id.','action':'Follow the section’s button.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
