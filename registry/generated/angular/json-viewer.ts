// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createJsonViewer } from '@uispace/core/json-viewer'

import { Tree, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/angular/tree'

@Component({
  selector: 'us-json-viewer',
  imports: [Tree, TreeItem, TreeItemIndicator, TreeItemLabel],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="json-viewer" data-us [attr.class]="hostClass()">
      <div uiTree mode="none" [items]="state().items" [expanded]="state().expanded" data-part="json-viewer-tree" aria-label="JSON" (expandedChange)="controller.setExpanded($any($event))">
        @for (r of state().rows; track r.id) {
          <div uiTreeItem [value]="r.path" data-part="json-viewer-row" [style.--depth]="r.depth" [style.--i]="r.i">
            <span uiTreeItemLabel data-part="json-viewer-label">
              @if (r.branch) {
                <span uiTreeItemIndicator data-part="json-viewer-toggle"></span>
              } @else {
                <span data-part="json-viewer-spacer"></span>
              }
              @if (r.key) {
                <span data-part="json-viewer-key">{{ r.key }}:</span>
              }
              <span data-part="json-viewer-value" [attr.data-type]="r.type">{{ r.value }}</span>
              @if (r.comma) {
                <span data-part="json-viewer-comma">,</span>
              }
            </span>
            @for (c of r.after; track c.id) {
              <div data-part="json-viewer-close" aria-hidden="true" [style.--depth]="c.depth">
                <span data-part="json-viewer-value" data-type="close">{{ c.value }}</span>
                @if (c.comma) {
                  <span data-part="json-viewer-comma">,</span>
                }
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class JsonViewer {
  readonly data = input.required<unknown>()
  readonly expand = input<number>()
  readonly label = input<string>()

  /** The class on <us-json-viewer>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="json-viewer"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'json-viewer', controller: this.controller, agent: {'actions':{'toggle':'Fold or unfold a node: pass its path.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
