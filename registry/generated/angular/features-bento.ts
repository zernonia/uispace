// Generated from registry/features-bento/features-bento.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento grid of feature tiles in different sizes that rise in one after another as the section comes into view.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFeaturesBento, type BentoTile } from '@uispace/core/blocks/features-bento'

@Component({
  selector: 'us-features-bento',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-bento" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <div data-slot="features-bento-grid">
        @for (t of state().items; track t.id) {
          <article data-slot="features-bento-tile" [attr.data-size]="t.size" [style.--i]="t.index">
            @if (t.stat) {
              <strong data-slot="features-bento-stat">{{ t.stat }}</strong>
            }
            <h3>{{ t.title }}</h3>
            <p>{{ t.text }}</p>
          </article>
        }
      </div>
    </section>
  `,
})
export class FeaturesBento {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<BentoTile[]>()

  /** The class on <us-features-bento>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesBento({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as BentoTile[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-bento"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-bento', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
