// Generated from registry/expanding-search/expanding-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createExpandingSearch } from '@uiverse/core/expanding-search'

@Component({
  selector: 'uv-expanding-search',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="expanding-search" role="search" [attr.data-open]="state().open ? '' : undefined">
      <button type="button" data-slot="expanding-search-button" [attr.aria-label]="state().open ? 'Close search' : 'Search'" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.toggle()"></button>
      <input type="search" data-slot="expanding-search-input" placeholder="Search…" aria-label="Search" [attr.tabindex]="state().open ? 0 : -1" />
    </div>
  `,
})
export class ExpandingSearch {

  readonly query = output<{ query: string }>()

  protected readonly controller = createExpandingSearch({

    onSearch: (event) => this.query.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="expanding-search"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
