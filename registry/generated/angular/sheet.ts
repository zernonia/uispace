// Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
// A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open. Its handle is a button for the keyboard, Escape closes it and focus moves in and back.
// Content: children of <us-sheet>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSheet } from '@uispace/core/sheet'

@Component({
  selector: 'us-sheet',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sheet" data-us [attr.data-snap]="state().snap" [attr.class]="hostClass()">
      <div data-slot="sheet-backdrop"></div>
      <div data-slot="sheet-panel" role="dialog" aria-modal="false" aria-label="Sheet">
        <button type="button" data-slot="sheet-handle" aria-label="Resize sheet" aria-keyshortcuts="ArrowUp ArrowDown Home End"></button>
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
  /** The class on <us-sheet>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sheet"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sheet', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
