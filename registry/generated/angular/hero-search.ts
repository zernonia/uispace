// Generated from registry/hero-search/hero-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search-first hero whose placeholder types out example searches until you focus it, with popular searches below that fill it in.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroSearch } from '@uispace/core/blocks/hero-search'

@Component({
  selector: 'us-hero-search',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-search" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <h1>{{ state().heading }}</h1>
      <p data-slot="hero-search-sub">{{ state().subheading }}</p>
      <form data-slot="hero-search-form" role="search">
        <span data-slot="hero-search-icon" aria-hidden="true"></span>
        <input type="search" name="q" aria-label="Search" autocomplete="off" [attr.placeholder]="state().hint" />
        <button type="submit" data-slot="button" data-variant="solid">{{ state().button }}</button>
      </form>
      <div data-slot="hero-search-popular">
        <span>Popular:</span>
        @for (p of state().popular; track p.id) {
          <button type="button" (click)="controller.pick(p.q)" [style.--i]="p.i">{{ p.q }}</button>
        }
      </div>
      <p data-slot="hero-search-result" aria-live="polite">
        @if (state().searched) {
          <span>Searching for “{{ state().searched }}”…</span>
        }
      </p>
    </section>
  `,
})
export class HeroSearch {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly examples = input<string[]>()
  readonly popular = input<string[]>()
  readonly button = input<string>()
  readonly search = output<{ query: string }>()
  /** The class on <us-hero-search>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroSearch({
    heading: undefined as unknown as string,
    subheading: undefined,
    examples: undefined,
    popular: undefined,
    button: undefined,
    onSearch: (event) => this.search.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setExamples(this.examples()))
    effect(() => this.controller.setPopular(this.popular()))
    effect(() => this.controller.setButton(this.button()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-search"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-search', controller: this.controller, agent: {'actions':{'pick':'Search for something: pass the query.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
