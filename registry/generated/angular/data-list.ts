// Generated from registry/data-list/data-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Label and value pairs for details panels, with a copy button on values marked copyable.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDataList, type DataEntry } from '@uispace/core/data-list'

@Component({
  selector: 'us-data-list',
  host: { style: 'display: contents' },
  template: `
    <dl data-slot="data-list" data-us [attr.data-orientation]="state().orientation" [attr.class]="hostClass()">
      @for (row of state().rows; track row.id) {
        <div data-slot="data-list-item">
          <dt data-slot="data-list-label">{{ row.label }}</dt>
          <dd data-slot="data-list-value" [attr.data-tone]="row.tone">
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

  /** The class on <us-data-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="data-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'data-list', controller: this.controller, agent: {'actions':{'copy':'Copy a value: pass the row id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
