// Generated from registry/features-steps/features-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// How it works, in numbered steps joined by a line that draws from one to the next as the section comes into view.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFeaturesSteps, type Step } from '@uispace/core/blocks/features-steps'

@Component({
  selector: 'us-features-steps',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-steps" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()" [style.--count]="state().count">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <ol data-slot="features-steps-list">
        @for (s of state().items; track s.id) {
          <li data-slot="features-steps-item" [style.--i]="s.index">
            <span data-slot="features-steps-number" aria-hidden="true">{{ s.number }}</span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </li>
        }
      </ol>
    </section>
  `,
})
export class FeaturesSteps {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<Step[]>()

  /** The class on <us-features-steps>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesSteps({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Step[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-steps"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-steps', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
