// Generated from registry/features-grid/features-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of feature cards with icons; a soft light follows the pointer across them, lighting each border as it passes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFeaturesGrid, type Feature } from '@uispace/core/blocks/features-grid'

@Component({
  selector: 'us-features-grid',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-grid" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <ul data-slot="features-grid-list">
        @for (f of state().items; track f.id) {
          <li data-slot="features-grid-card" [style.--i]="f.index">
            <span data-slot="features-grid-icon" aria-hidden="true">{{ f.icon }}</span>
            <h3>{{ f.title }}</h3>
            <p>{{ f.text }}</p>
          </li>
        }
      </ul>
    </section>
  `,
})
export class FeaturesGrid {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<Feature[]>()

  /** The class on <us-features-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Feature[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-grid', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
