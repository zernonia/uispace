// Generated from registry/treemap-chart/treemap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Rectangles sized by value in a squarified layout: a tile with children opens into them as the tiles fly to their new places, a breadcrumb leads back up, and the tile under the pointer shows its share.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTreemapChart, type TreemapNode } from '@uispace/core/treemap-chart'

@Component({
  selector: 'us-treemap-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="treemap-chart" data-us [attr.data-shown]="state().shown ? '' : undefined" [attr.class]="hostClass()">
      <nav data-slot="treemap-chart-crumbs" aria-label="Level">
        @for (c of state().crumbs; track c.id) {
          <button type="button" data-slot="treemap-chart-crumb" [attr.aria-current]="c.last ? 'true' : undefined" [disabled]="c.last" (click)="controller.up(c.depth)">{{ c.label }}</button>
        }
        <span data-slot="treemap-chart-total">{{ state().total }}</span>
      </nav>
      <div data-slot="treemap-chart-plot" tabindex="0" role="group" [attr.aria-label]="state().summary" [attr.data-depth]="state().depth">
        <div data-slot="treemap-chart-tiles">
          @for (t of state().tiles; track t.id) {
            <button type="button" tabindex="-1" data-slot="treemap-chart-tile" [attr.data-size]="t.size" [attr.data-open]="t.open ? '' : undefined" [attr.data-active]="t.active ? '' : undefined" [attr.data-dim]="t.dim ? '' : undefined" (click)="controller.open(t.index)" [style.--x]="t.x" [style.--y]="t.y" [style.--w]="t.w" [style.--h]="t.h" [style.--c]="t.color" [style.--i]="t.index">
              <b aria-hidden="true">{{ t.label }}</b>
              <span data-slot="treemap-chart-value" aria-hidden="true">{{ t.value }}</span>
              @if (t.count) {
                <span data-slot="treemap-chart-count" aria-hidden="true">{{ t.count }}</span>
              }
              <span data-slot="sr-only">{{ t.aria }}</span>
            </button>
          }
        </div>
        @if (state().tip) {
          <div data-slot="treemap-chart-tip" aria-hidden="true" [style.--x]="state().tip?.x ?? '0%'" [style.--y]="state().tip?.y ?? '0%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            <b>{{ state().tip?.value ?? '' }}</b>
            <span>{{ (state().tip?.share ?? '') + ' of this level' }}</span>
          </div>
        }
      </div>
    </figure>
  `,
})
export class TreemapChart {
  readonly data = input.required<TreemapNode[]>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-treemap-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTreemapChart({
    data: [] as TreemapNode[],
    label: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="treemap-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'treemap-chart', controller: this.controller, agent: {'actions':{'open':'Open a tile that has children by its index.','up':'Go back up to a depth; 0 is the root.','highlight':'Light one tile by its index; -1 clears it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
