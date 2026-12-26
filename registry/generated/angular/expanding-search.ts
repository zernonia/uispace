// Generated from registry/expanding-search/expanding-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.

import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, output, signal } from '@angular/core'
import { createExpandingSearch } from '@uispace/core/expanding-search'

@Component({
  selector: 'us-expanding-search',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="expanding-search" role="search" data-us [attr.data-open]="state().open ? '' : undefined" [attr.class]="hostClass()">
      <button type="button" data-slot="expanding-search-button" [attr.aria-label]="state().open ? 'Close search' : 'Search'" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.toggle()"></button>
      <input type="search" data-slot="expanding-search-input" placeholder="Search…" aria-label="Search" [attr.tabindex]="state().open ? 0 : -1" />
    </div>
  `,
})
export class ExpandingSearch {

  readonly query = output<{ query: string }>()
  /** The class on <us-expanding-search>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createExpandingSearch({

    onSearch: (event) => this.query.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="expanding-search"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'expanding-search', controller: this.controller, agent: {'actions':{'open':'Open the search field.','close':'Close the search field.','toggle':'Open the search field, or close it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
