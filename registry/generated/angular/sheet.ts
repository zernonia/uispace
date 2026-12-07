// Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
// A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open.
// Content: children of <uv-sheet>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSheet } from '@uiverse/core/sheet'

@Component({
  selector: 'uv-sheet',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sheet" [attr.data-snap]="state().snap">
      <div data-slot="sheet-backdrop"></div>
      <div data-slot="sheet-panel" role="dialog" aria-modal="false">
        <div data-slot="sheet-handle" aria-hidden="true"></div>
        <div data-slot="sheet-content" data-sheet-scroll>
          <ng-content>

          </ng-content>
        </div>
      </div>
    </div>
  `,
})
export class Sheet {
  readonly snaps = input<number[]>()
  readonly snap = input<number>()
  readonly snapChange = output<{ snap: number }>()

  protected readonly controller = createSheet({
    snaps: undefined,
    snap: undefined,
    onSnapChange: (event) => this.snapChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSnaps(this.snaps()))
    effect(() => this.controller.setSnap(this.snap()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="sheet"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
