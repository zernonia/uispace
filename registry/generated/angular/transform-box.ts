// Generated from registry/transform-box/transform-box.spec.mjs: edit the spec, then run `pnpm generate`.
// Select, move, resize and rotate items on a board, after react-moveable: eight resize handles and a rotate handle, snapping guides to the other items and the board, and a live size and angle badge.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createTransformBox, type BoardItem } from '@uispace/core/transform-box'

@Component({
  selector: 'us-transform-box',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="transform-box" data-us [attr.data-mode]="state().mode || undefined" [attr.class]="hostClass()">
      <div data-slot="transform-box-board" tabindex="-1" role="group" aria-roledescription="design board" [attr.aria-label]="state().summary">
        @for (i of state().items; track i.id) {
          <div data-slot="transform-box-item" tabindex="0" role="button" [attr.data-id]="i.id" [attr.data-kind]="i.kind" [attr.aria-pressed]="i.selected ? 'true' : 'false'" [attr.aria-label]="i.aria" [style.--x]="i.x" [style.--y]="i.y" [style.--w]="i.w" [style.--h]="i.h" [style.--rotate]="i.rotate" [style.--c]="i.color" [style.--z]="i.z">
            @if (i.kind === 'image') {
              <img alt decoding="async" draggable="false" [attr.src]="i.src" />
            }
            @if (i.kind !== 'image' && i.label) {
              <span data-slot="transform-box-label">{{ i.label }}</span>
            }
          </div>
        }
        @for (g of state().guides; track g.id) {
          <i data-slot="transform-box-guide" aria-hidden="true" [attr.data-axis]="g.axis" [style.--at]="g.pos" [style.--from]="g.start" [style.--size]="g.size"></i>
        }
        @if (state().selection) {
          <div data-slot="transform-box-frame" aria-hidden="true" [style.--x]="state().selection?.x ?? '0px'" [style.--y]="state().selection?.y ?? '0px'" [style.--w]="state().selection?.w ?? '0px'" [style.--h]="state().selection?.h ?? '0px'" [style.--rotate]="state().selection?.rotate ?? '0deg'" [style.--counter]="state().selection?.counter ?? '0deg'">
            <span data-slot="transform-box-rotate"></span>
            @for (h of state().handles; track h.id) {
              <span data-slot="transform-box-handle" [attr.data-handle]="h.id" [style.--cursor]="h.cursor"></span>
            }
            @if (state().badge) {
              <span data-slot="transform-box-badge">{{ state().badge }}</span>
            }
          </div>
        }
      </div>
      @if (state().hasSelection) {
        <div data-slot="transform-box-toolbar" role="toolbar" aria-label="Selected item">
          <button type="button" data-slot="transform-box-button" aria-label="Duplicate (D)" title="Duplicate (D)" (click)="controller.duplicate()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="M8 8h12v12H8z"></path>
              <path d="M16 8V4H4v12h4"></path>
            </svg>
          </button>
          <button type="button" data-slot="transform-box-button" aria-label="Bring to front" title="Bring to front" (click)="controller.bringToFront()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="M4 14h10v6H4z"></path>
              <path d="M10 4h10v10H10z"></path>
            </svg>
          </button>
          <button type="button" data-slot="transform-box-button" aria-label="Delete" title="Delete" data-agent-confirm="Delete the selected item." (click)="controller.remove()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="M3 6h18"></path>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      }
    </div>
  `,
})
export class TransformBox {
  readonly items = input.required<BoardItem[]>()
  readonly disableSnap = input<boolean>()
  readonly change = output<{ items: BoardItem[] }>()
  readonly select = output<{ id: string | null }>()
  /** The class on <us-transform-box>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTransformBox({
    items: [] as BoardItem[],
    disableSnap: undefined,
    onChange: (event) => this.change.emit(event),
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setDisableSnap(this.disableSnap()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="transform-box"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'transform-box', controller: this.controller, agent: {'actions':{'select':'Select an item: pass its id, or null for none.','remove':'Delete the selected item.','duplicate':'Copy the selected item and select the copy.','bringToFront':'Bring the selected item in front of the others.'},'confirm':{'remove':'Delete the selected item.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
