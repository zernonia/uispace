// Generated from registry/code-block/code-block.spec.mjs: edit the spec, then run `pnpm generate`.
// Code with a file name, line numbers, highlighted lines and a copy button; long blocks fold with Show more.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCodeBlock } from '@uispace/core/code-block'

@Component({
  selector: 'us-code-block',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="code-block" data-us [attr.data-clipped]="state().clipped ? '' : undefined" [attr.class]="hostClass()">
      <figcaption data-slot="code-block-head">
        <span data-slot="code-block-name">{{ state().filename }}</span>
        <button type="button" data-slot="code-block-copy" [attr.aria-label]="state().copied ? 'Copied' : 'Copy code'" [attr.data-copied]="state().copied ? '' : undefined" (click)="controller.copy()"><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
      </figcaption>
      <pre data-slot="code-block-pre" tabindex="0">
        <code>
          @for (line of state().lines; track line.n) {
            <span data-slot="code-block-line" [attr.data-marked]="line.marked ? '' : undefined">
              <span data-slot="code-block-number" aria-hidden="true">{{ line.n }}</span>
              <span data-slot="code-block-text">{{ line.text }}</span>
            </span>
          }
        </code>
      </pre>
      @if (state().long) {
        <button type="button" data-slot="code-block-more" (click)="controller.toggleExpand()">{{ state().expanded ? 'Show less' : 'Show more' }}</button>
      }
    </figure>
  `,
})
export class CodeBlock {
  readonly code = input.required<string>()
  readonly filename = input<string>()
  readonly highlight = input<string>()
  readonly copied = output<{ code: string }>()
  /** The class on <us-code-block>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCodeBlock({
    code: undefined as unknown as string,
    filename: undefined,
    highlight: undefined,
    onCopy: (event) => this.copied.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setCode(this.code()))
    effect(() => this.controller.setFilename(this.filename()))
    effect(() => this.controller.setHighlight(this.highlight()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="code-block"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'code-block', controller: this.controller, agent: {'actions':{'toggleExpand':'Unfold a long block, or fold it again.','copy':'Copy the code to the clipboard.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
