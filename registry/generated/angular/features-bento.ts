// Generated from registry/features-bento/features-bento.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento grid of feature tiles in different sizes that rise in one after another as the section comes into view.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFeaturesBento, type BentoTile } from '@uiverse/core/blocks/features-bento'

@Component({
  selector: 'uv-features-bento',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-bento" data-block [attr.data-visible]="state().visible ? '' : undefined">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="features-bento"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
