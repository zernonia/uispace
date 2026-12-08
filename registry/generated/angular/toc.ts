// Generated from registry/toc/toc.spec.mjs: edit the spec, then run `pnpm generate`.
// A table of contents that follows your scroll: the current section lights up and a marker slides to it.
// Content: children of <uv-toc>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createToc, type TocEntry } from '@uiverse/core/toc'

@Component({
  selector: 'uv-toc',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="toc">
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

  protected readonly controller = createToc({
    items: [] as TocEntry[],
    onNavigate: (event) => this.navigate.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="toc"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
