// Generated from registry/api-key/api-key.spec.mjs: edit the spec, then run `pnpm generate`.
// An API key field: masked until revealed, copied with a tick, and rolled into a new key whose characters scramble into place.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createApiKey } from '@uispace/core/api-key'

@Component({
  selector: 'us-api-key',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="api-key" data-us [attr.data-rolling]="state().rolling ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="api-key-head">
        <b>{{ state().name }}</b>
        @if (state().created) {
          <small>{{ state().created }}</small>
        }
      </div>
      <div data-slot="api-key-field">
        <code data-slot="api-key-value" [attr.data-shown]="state().shown ? '' : undefined">{{ state().display }}</code>
        <button type="button" data-slot="api-key-reveal" [attr.aria-label]="state().toggle" [attr.aria-pressed]="state().shown ? 'true' : 'false'" (click)="controller.reveal()"></button>
        <button type="button" data-slot="api-key-copy" [attr.data-copied]="state().copied ? '' : undefined" (click)="controller.copy()"><span aria-live="polite">{{ state().copyLabel }}</span></button>
      </div>
      <button type="button" data-slot="api-key-rotate" data-agent-confirm="Replace the API key with a new one." (click)="controller.rotate()">Roll a new key</button>
    </div>
  `,
})
export class ApiKey {
  readonly value = input.required<string>()
  readonly name = input<string>()
  readonly created = input<string>()
  readonly keyPrefix = input<string>()
  readonly rotate = output<{ previous: string }>()
  readonly copy = output<{ value: string }>()
  /** The class on <us-api-key>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createApiKey({
    value: undefined as unknown as string,
    name: undefined,
    created: undefined,
    keyPrefix: undefined,
    onRotate: (event) => this.rotate.emit(event),
    onCopy: (event) => this.copy.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setCreated(this.created()))
    effect(() => this.controller.setKeyPrefix(this.keyPrefix()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="api-key"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'api-key', controller: this.controller, agent: {'actions':{'reveal':'Show or mask the key.','copy':'Copy the key to the clipboard.','rotate':'Replace the API key with a new one. The old key stops being shown.'},'confirm':{'rotate':'Replace the API key with a new one.'},'secret':['display']} })
      el.addEventListener('copy', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
