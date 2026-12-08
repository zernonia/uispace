// Generated from registry/data-list/data-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Label and value pairs for details panels, with a copy button on values marked copyable.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDataList, type DataEntry } from '@uiverse/core/data-list'

@Component({
  selector: 'uv-data-list',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <dl data-slot="data-list" [attr.data-orientation]="state().orientation">
      @for (row of state().rows; track row.id) {
        <div data-slot="data-list-item">
          <dt data-slot="data-list-label">{{ row.label }}</dt>
          <dd data-slot="data-list-value">
            <span>{{ row.value }}</span>
            @if (row.copyable) {
              <button type="button" data-slot="data-list-copy" [attr.aria-label]="row.copied ? 'Copied' : 'Copy ' + row.label" [attr.data-copied]="row.copied ? '' : undefined" (click)="controller.copy(row.id)"><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
            }
          </dd>
        </div>
      }
    </dl>
  `,
})
export class DataList {
  readonly items = input.required<DataEntry[]>()
  readonly orientation = input<'horizontal' | 'vertical'>()

  protected readonly controller = createDataList({
    items: [] as DataEntry[],
    orientation: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setOrientation(this.orientation()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="data-list"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
