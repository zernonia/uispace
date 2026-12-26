// Generated from registry/grid-layout/grid-layout.spec.mjs: edit the spec, then run `pnpm generate`.
// Draggable, resizable tiles on a column grid after react-grid-layout: a placeholder shows where a tile lands, others move aside and float up, and the tile springs into place.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createGridLayout, type GridItem } from '@uispace/core/grid-layout'

@Component({
  selector: 'us-grid-layout',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="grid-layout" data-us [attr.data-dragging]="state().dragging || undefined" [attr.class]="hostClass()">
      <div data-slot="grid-layout-board" [style.--cols]="state().cols" [style.--col]="state().col" [style.--row]="state().row" [style.--gap]="state().gap" [style.--height]="state().height">
        @if (state().placeholder) {
          <div data-slot="grid-layout-placeholder" aria-hidden="true" [style.--x]="state().placeholder?.x ?? '0'" [style.--y]="state().placeholder?.y ?? '0'" [style.--w]="state().placeholder?.w ?? '1'" [style.--h]="state().placeholder?.h ?? '1'"></div>
        }
        @for (t of state().tiles; track t.id) {
          <article data-slot="grid-layout-item" tabindex="0" aria-roledescription="movable tile" [attr.data-id]="t.id" [attr.aria-label]="t.aria" [attr.data-moving]="t.moving ? '' : undefined" [attr.data-mode]="t.mode || undefined" [attr.data-settling]="t.settling ? '' : undefined" [attr.data-static]="t.locked ? '' : undefined" [style.--x]="t.x" [style.--y]="t.y" [style.--w]="t.w" [style.--h]="t.h" [style.--dx]="t.dx" [style.--dy]="t.dy" [style.--pw]="t.pw" [style.--ph]="t.ph" [style.--c]="t.color" [style.--i]="t.index">
            <header data-slot="grid-layout-handle">
              <span data-slot="grid-layout-grip" aria-hidden="true"></span>
              <b>{{ t.title }}</b>
            </header>
            @if (t.value) {
              <strong data-slot="grid-layout-value">{{ t.value }}</strong>
            }
            @if (t.description) {
              <p data-slot="grid-layout-description">{{ t.description }}</p>
            }
            @if (!t.locked) {
              <span data-slot="grid-layout-resize" aria-hidden="true"></span>
            }
          </article>
        }
      </div>
    </div>
  `,
})
export class GridLayout {
  readonly items = input.required<GridItem[]>()
  readonly cols = input<number>()
  readonly rowHeight = input<number>()
  readonly gap = input<number>()
  readonly layoutChange = output<{ items: GridItem[] }>()
  /** The class on <us-grid-layout>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGridLayout({
    items: [] as GridItem[],
    cols: undefined,
    rowHeight: undefined,
    gap: undefined,
    onLayoutChange: (event) => this.layoutChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setCols(this.cols()))
    effect(() => this.controller.setRowHeight(this.rowHeight()))
    effect(() => this.controller.setGap(this.gap()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="grid-layout"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'grid-layout', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
