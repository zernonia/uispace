// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createJsonViewer } from '@uiverse/core/json-viewer'

@Component({
  selector: 'uv-json-viewer',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="json-viewer" role="tree" aria-label="JSON">
      @for (r of state().rows; track r.id) {
        <div data-slot="json-viewer-row" [attr.role]="r.close ? 'none' : 'treeitem'" [attr.aria-expanded]="r.branch ? (r.open ? 'true' : 'false') : undefined" [style.--depth]="r.depth" [style.--i]="r.i">
          @if (r.branch) {
            <button type="button" data-slot="json-viewer-toggle" [attr.aria-label]="r.open ? 'Fold' : 'Unfold'" [attr.data-open]="r.open ? '' : undefined" (click)="controller.toggle(r.path)"></button>
          } @else {
            <span data-slot="json-viewer-spacer"></span>
          }
          @if (r.key) {
            <span data-slot="json-viewer-key">{{ r.key }}:</span>
          }
          <span data-slot="json-viewer-value" [attr.data-type]="r.type">{{ r.value }}</span>
          @if (r.comma) {
            <span data-slot="json-viewer-comma">,</span>
          }
        </div>
      }
    </div>
  `,
})
export class JsonViewer {
  readonly data = input.required<unknown>()
  readonly expand = input<number>()
  readonly label = input<string>()

  protected readonly controller = createJsonViewer({
    data: undefined as unknown as unknown,
    expand: undefined,
    label: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setExpand(this.expand()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="json-viewer"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
