// Generated from registry/not-found/not-found.spec.mjs: edit the spec, then run `pnpm generate`.
// A 404 page with big digits that lean toward the pointer, a search field and a few places to go instead.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createNotFound, type PageLink } from '@uispace/core/blocks/not-found'

@Component({
  selector: 'us-not-found',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="not-found" data-block data-us [attr.class]="hostClass()">
      <div data-slot="not-found-layout">
        <p data-slot="not-found-code">
          <span data-slot="sr-only">{{ 'Error ' + state().code }}</span>
          @for (d of state().digits; track d.id) {
            <span data-slot="not-found-digit" aria-hidden="true" [style.--i]="d.index">{{ d.d }}</span>
          }
        </p>
        <h1>{{ state().title }}</h1>
        <p data-slot="not-found-subtitle">{{ state().subtitle }}</p>
        <form data-slot="not-found-search" role="search">
          <input type="search" name="q" aria-label="Search the site" [attr.placeholder]="state().placeholder" />
          <button type="submit" data-slot="button" data-variant="solid">Search</button>
        </form>
        @if (state().links.length) {
          <ul data-slot="not-found-links">
            @for (l of state().links; track l.id) {
              <li>
                <button type="button" data-slot="not-found-link" (click)="controller.navigate(l.id)"><strong>{{ l.label }}</strong><span>{{ l.text }}</span></button>
              </li>
            }
          </ul>
        }
      </div>
    </section>
  `,
})
export class NotFound {
  readonly code = input<string>()
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly links = input<PageLink[]>()
  readonly placeholder = input<string>()
  readonly find = output<{ query: string }>()
  readonly navigate = output<{ id: string }>()
  /** The class on <us-not-found>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNotFound({
    code: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    links: undefined,
    placeholder: undefined,
    onFind: (event) => this.find.emit(event),
    onNavigate: (event) => this.navigate.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setCode(this.code()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setLinks(this.links()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="not-found"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'not-found', controller: this.controller, agent: {'actions':{'navigate':'Go to one of the suggested places: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
