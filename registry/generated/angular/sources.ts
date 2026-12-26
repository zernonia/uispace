// Generated from registry/sources/sources.spec.mjs: edit the spec, then run `pnpm generate`.
// The links an AI answer drew on, folded into “Used 4 sources” with a stack of site badges; they slide in when opened.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSources, type Source } from '@uispace/core/sources'

@Component({
  selector: 'us-sources',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sources" data-us [attr.data-open]="state().open ? '' : undefined" [attr.class]="hostClass()">
      <button type="button" data-slot="sources-trigger" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.toggle()">
        <span data-slot="sources-stack" aria-hidden="true">
          @for (row of state().rows.slice(0, 4); track row.id) {
            <i [style.--hue]="row.hue">{{ row.initial }}</i>
          }
        </span>
        <span>{{ state().label }}</span>
        <span data-slot="sources-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="sources-panel">
        <ol data-slot="sources-list">
          @for (row of state().rows; track row.id) {
            <li [style.--i]="row.index">
              <a data-slot="sources-link" target="_blank" rel="noopener" [attr.href]="row.url">
                <i aria-hidden="true" [style.--hue]="row.hue">{{ row.initial }}</i>
                <span><b>{{ row.title }}</b><small>{{ row.host }}</small></span>
              </a>
            </li>
          }
        </ol>
      </div>
    </div>
  `,
})
export class Sources {
  readonly items = input.required<Source[]>()
  readonly open = input<boolean>()

  /** The class on <us-sources>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSources({
    items: [] as Source[],
    open: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setOpen(this.open()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sources"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sources', controller: this.controller, agent: {'actions':{'toggle':'Unfold the list of sources, or fold it away.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
