// Generated from registry/faq-search/faq-search.spec.mjs: edit the spec, then run `pnpm generate`.
// Questions with a search field: typing filters them and marks the words that matched; answers ease open and shut.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFaqSearch, type FaqEntry } from '@uispace/core/blocks/faq-search'

@Component({
  selector: 'us-faq-search',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="faq-search" data-block data-us [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <div data-slot="faq-search-body">
        <div data-slot="faq-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input type="search" data-slot="faq-search-input" aria-label="Search questions" autocomplete="off" [attr.placeholder]="state().placeholder" />
          @if (state().query) {
            <button type="button" data-slot="faq-search-clear" aria-label="Clear search" (click)="controller.clear()">×</button>
          }
        </div>
        <p data-slot="faq-search-count" role="status">{{ state().count }}</p>
        <div data-slot="faq-search-list">
          @for (f of state().rows; track f.id) {
            <div data-slot="faq-search-item" [attr.data-open]="f.open ? '' : undefined" [style.--i]="f.index">
              <h3>
                <button type="button" data-slot="faq-search-question" [attr.aria-expanded]="f.open ? 'true' : 'false'" (click)="controller.toggle(f.id)">
                  <span>
                    @for (p of f.question; track p.id) {
                      <span [attr.data-hit]="p.hit ? '' : undefined">{{ p.text }}</span>
                    }
                  </span>
                  <i aria-hidden="true"></i>
                </button>
              </h3>
              <div data-slot="faq-search-answer">
                <div>
                  <p>
                    @for (p of f.answer; track p.id) {
                      <span [attr.data-hit]="p.hit ? '' : undefined">{{ p.text }}</span>
                    }
                  </p>
                </div>
              </div>
            </div>
          }
        </div>
        @if (state().empty) {
          <div data-slot="faq-search-empty">
            <p>No questions match “{{ state().query }}”.</p>
            <button type="button" data-slot="button" data-variant="outline" (click)="controller.clear()">Clear search</button>
          </div>
        }
      </div>
    </section>
  `,
})
export class FaqSearch {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<FaqEntry[]>()
  readonly placeholder = input<string>()

  /** The class on <us-faq-search>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFaqSearch({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as FaqEntry[],
    placeholder: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="faq-search"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'faq-search', controller: this.controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.','clear':'Clear the search.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
