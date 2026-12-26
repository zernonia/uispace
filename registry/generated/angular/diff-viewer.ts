// Generated from registry/diff-viewer/diff-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code diff in one column or side by side: removed and added lines in red and green, long unchanged runs folded into a bar that opens in place.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDiffViewer } from '@uispace/core/diff-viewer'

@Component({
  selector: 'us-diff-viewer',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="diff-viewer" data-us [attr.data-mode]="state().split ? 'split' : 'unified'" [attr.class]="hostClass()">
      <header data-slot="diff-viewer-head">
        <b>{{ state().file }}</b>
        <span data-slot="diff-viewer-stats">
          <ins>{{ state().added }}</ins>
          <del>{{ state().removed }}</del>
        </span>
        <div data-slot="diff-viewer-modes" role="group" aria-label="Layout">
          <button type="button" [attr.aria-pressed]="state().unified ? 'true' : 'false'" (click)="controller.setModeTo('unified')">Unified</button>
          <button type="button" [attr.aria-pressed]="state().split ? 'true' : 'false'" (click)="controller.setModeTo('split')">Split</button>
        </div>
      </header>
      <div data-slot="diff-viewer-body" role="region" aria-label="Changes" tabindex="0">
        @for (r of state().rows; track r.id) {
          <div data-slot="diff-viewer-line">
            @if (r.fold) {
              <button type="button" data-slot="diff-viewer-fold" (click)="controller.unfold(r.at)">{{ r.text }}</button>
            } @else {
              @if (state().split) {
                <div data-slot="diff-viewer-row" data-split>
                  <span data-slot="diff-viewer-num">{{ r.a }}</span>
                  <code [attr.data-kind]="r.leftKind">{{ r.left }}</code>
                  <span data-slot="diff-viewer-num">{{ r.b }}</span>
                  <code [attr.data-kind]="r.rightKind">{{ r.right }}</code>
                </div>
              } @else {
                <div data-slot="diff-viewer-row" [attr.data-kind]="r.kind">
                  <span data-slot="diff-viewer-num">{{ r.a }}</span>
                  <span data-slot="diff-viewer-num">{{ r.b }}</span>
                  <span data-slot="diff-viewer-sign" aria-hidden="true">{{ r.sign }}</span>
                  <code>{{ r.text }}</code>
                </div>
              }
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class DiffViewer {
  readonly original = input.required<string>()
  readonly changed = input.required<string>()
  readonly file = input<string>()
  readonly mode = input<'unified' | 'split'>()
  readonly context = input<number>()

  /** The class on <us-diff-viewer>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDiffViewer({
    original: undefined as unknown as string,
    changed: undefined as unknown as string,
    file: undefined,
    mode: undefined,
    context: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setOriginal(this.original()))
    effect(() => this.controller.setChanged(this.changed()))
    effect(() => this.controller.setFile(this.file()))
    effect(() => this.controller.setMode(this.mode()))
    effect(() => this.controller.setContext(this.context()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="diff-viewer"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'diff-viewer', controller: this.controller, agent: {'actions':{'unfold':'Open a folded run of unchanged lines: pass its index.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
