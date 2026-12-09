// Generated from registry/api-key/api-key.spec.mjs: edit the spec, then run `pnpm generate`.
// An API key field: masked until revealed, copied with a tick, and rolled into a new key whose characters scramble into place.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createApiKey } from '@uiverse/core/api-key'

@Component({
  selector: 'uv-api-key',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="api-key" [attr.data-rolling]="state().rolling ? '' : undefined">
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
      <button type="button" data-slot="api-key-rotate" (click)="controller.rotate()">Roll a new key</button>
    </div>
  `,
})
export class ApiKey {
  readonly value = input.required<string>()
  readonly name = input<string>()
  readonly created = input<string>()
  readonly keyPrefix = input<string>()
  readonly rotate = output<{ value: string }>()
  readonly copy = output<{ value: string }>()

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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="api-key"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
