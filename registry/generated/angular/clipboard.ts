// Generated from registry/clipboard/clipboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A value (a command, a key, a link) with a copy button whose icon morphs into a check.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createClipboard } from '@uispace/core/clipboard'

@Component({
  selector: 'us-clipboard',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="clipboard" data-us [attr.data-copied]="state().copied ? '' : undefined" [attr.class]="hostClass()">
      <code data-slot="clipboard-value">{{ state().value }}</code>
      <button type="button" data-slot="clipboard-button" [attr.aria-label]="state().label" (click)="controller.copy()"><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
      <span data-slot="clipboard-status" aria-live="polite">{{ state().copied ? 'Copied' : '' }}</span>
    </div>
  `,
})
export class Clipboard {
  readonly value = input.required<string>()
  readonly copied = output<{ value: string }>()
  /** The class on <us-clipboard>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createClipboard({
    value: undefined as unknown as string,
    onCopy: (event) => this.copied.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="clipboard"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'clipboard', controller: this.controller, agent: {'actions':{'copy':'Copy the value to the clipboard.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
