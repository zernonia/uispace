// Generated from registry/toc/toc.spec.mjs: edit the spec, then run `pnpm generate`.
// A table of contents that follows your scroll: the current section lights up and a pill slides behind it.
// Content: children of <us-toc>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createToc, type TocEntry } from '@uispace/core/toc'

@Component({
  selector: 'us-toc',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="toc" data-us [attr.class]="hostClass()">
      <div data-slot="toc-content" tabindex="0">
        <ng-content>

        </ng-content>
      </div>
      <nav aria-label="On this page" data-slot="toc-nav">
        <p data-slot="toc-heading">On this page</p>
        <div data-slot="toc-rail">
          <span data-slot="toc-marker" aria-hidden="true"></span>
          @for (row of state().rows; track row.id) {
            <button type="button" data-slot="toc-link" [attr.data-id]="row.id" [attr.aria-current]="row.active ? 'location' : undefined" (click)="controller.go(row.id)" [style.--depth]="row.depth">{{ row.label }}</button>
          }
        </div>
      </nav>
    </div>
  `,
})
export class Toc {
  readonly items = input.required<TocEntry[]>()
  readonly navigate = output<{ id: string }>()
  /** The class on <us-toc>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createToc({
    items: [] as TocEntry[],
    onNavigate: (event) => this.navigate.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="toc"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'toc', controller: this.controller, agent: {'actions':{'go':'Scroll to a section: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
